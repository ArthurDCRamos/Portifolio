import {
  CICLO_DISSOLUCAO_GLSL,
  ESCALA_TEMPO_MOVIMENTO_NOS,
  LIMITE_AFASTAMENTO_NOS,
} from "./configuracao";

// Uniforms, atributos e variaveis varying sao contratos GLSL; seus nomes ficam intactos.

/* =========================================================
   SHADERS — CORE
========================================================= */

export const SOMBRA_VERTICE_NUCLEO = /* glsl */ `
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPosition;

  void main() {
    vec3 p = position;

    float waveA = sin(position.x * 8.0 + uTime * 0.80)
                * sin(position.y * 7.0 - uTime * 0.63);
    float waveB = sin(position.z * 12.0 + position.y * 4.0 + uTime * 0.38);
    float waveC = sin(position.x * 17.0 - position.z * 11.0 + uTime * 0.57);

    float displacement = waveA * 0.024
                       + waveB * 0.016
                       + waveC * 0.008;

    p += normal * displacement;

    vec4 viewPosition = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -viewPosition.xyz;
    vLocalPosition = p;

    gl_Position = projectionMatrix * viewPosition;
  }
`;

export const SOMBRA_FRAGMENTO_NUCLEO = /* glsl */ `
  uniform float uTime;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDirection = normalize(vViewPosition);

    float fresnel = pow(1.0 - abs(dot(normal, viewDirection)), 1.7);

    float bands = 0.5 + 0.5 * sin(
      vLocalPosition.y * 15.0 + uTime * 1.55
      + sin(vLocalPosition.x * 7.0 + uTime * 0.3)
    );

    vec3 deepRed = vec3(0.72, 0.075, 0.025);
    vec3 warmAmber = vec3(1.45, 0.58, 0.13);
    vec3 energy = mix(deepRed, warmAmber, smoothstep(0.16, 0.88, bands));

    float alpha = 0.13 + fresnel * 0.46 + bands * 0.12;
    vec3 color = energy * (0.48 + fresnel * 1.45);

    gl_FragColor = vec4(color, alpha);
  }
`;

/* =========================================================
   SHADERS — BACKGROUND AURA
========================================================= */

export const SOMBRA_VERTICE_AURA = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const SOMBRA_FRAGMENTO_AURA = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);

    float wideHalo = exp(-d * d * 2.15);
    float innerHalo = exp(-d * d * 8.2);
    float pulse = 0.94 + 0.06 * sin(uTime * 0.72);

    vec3 red = vec3(0.19, 0.018, 0.008);
    vec3 amber = vec3(0.34, 0.13, 0.025);
    vec3 color = mix(red, amber, smoothstep(0.0, 0.85, 1.0 - d));

    float alpha = (wideHalo * 0.34 + innerHalo * 0.22) * pulse;
    gl_FragColor = vec4(color, alpha);
  }
`;

/* =========================================================
   SHADERS — GRAPH LINES
========================================================= */

export const SOMBRA_VERTICE_LINHAS_REDE = /* glsl */ `
  uniform float uTime;
  uniform float uDissolving;
  uniform vec3 uCoreTarget;
  uniform float uCorePullStrength;
  uniform float uCorePullSpeed;

  uniform float uLineWidth;
  uniform vec2 uResolution;

  attribute vec3 aPositionStart;
  attribute vec3 aPositionEnd;

  attribute vec4 aMotionStart;
  attribute vec4 aMotionEnd;

  attribute vec4 aMetaStart;
  attribute vec4 aMetaEnd;

  attribute float aLineAlong;
  attribute float aLineSide;

  varying float vAlpha;

  /* =======================================================
     ANIMATE ENDPOINT

     Calcula a movimentacao individual de cada no.
     Mantem a mesma logica usada pelo shader dos nos.
  ======================================================= */

  vec3 animateEndpoint(
    vec3 basePosition,
    vec4 motion,
    vec4 meta,
    out float alpha
  ) {
    float motionSpeed = motion.x;
    float motionPhase = motion.y;
    float motionAmplitude = motion.z;
    float corePull = motion.w;

    float extraGroup = meta.x;
    float seed = meta.y;
    float offset = meta.z;
    float affected = meta.w;

    float len = length(basePosition);

    vec3 radial = len > 0.0001
      ? basePosition / len
      : vec3(0.0, 1.0, 0.0);

    vec3 upRef = abs(radial.y) < 0.99
      ? vec3(0.0, 1.0, 0.0)
      : vec3(1.0, 0.0, 0.0);

    vec3 tangent = normalize(cross(radial, upRef));

    float motionTime =
      uTime * ${ESCALA_TEMPO_MOVIMENTO_NOS.toFixed(2)};

    float radialWave = (
      sin(motionTime * motionSpeed + motionPhase)
      + 0.35 * sin(
        motionTime * motionSpeed * 0.47
        + motionPhase * 1.7
      )
    ) * motionAmplitude;

    float relWave = sin(
      motionTime * (
        motionSpeed * 0.85
        + uCorePullSpeed * 0.25
      )
      + motionPhase * 1.3
    );

    float relScale = corePull * uCorePullStrength;

    vec3 relativeOffset =
      radial * (radialWave * (1.0 + relScale * 0.5))
      + tangent * (
        relWave * motionAmplitude * 0.35 * relScale
      );

    float slowSpeed = uCorePullSpeed * 0.20;

    float altCycle =
      sin(motionTime * slowSpeed + motionPhase)
      + 0.4 * cos(
        motionTime * (slowSpeed * 0.65)
        + motionPhase * 1.7
      );

    vec3 altOffset =
      (tangent * altCycle + radial * (altCycle * 0.45))
      * (motionAmplitude * 0.65)
      * extraGroup;

    // Limita o deslocamento sem alterar a animacao original.
    vec3 displacement = relativeOffset + altOffset;

    float displacementLength = length(displacement);

    float maxDisplacement =
      ${LIMITE_AFASTAMENTO_NOS.toFixed(3)};

    if (displacementLength > maxDisplacement) {
      displacement *= maxDisplacement / displacementLength;
    }

    vec3 p = basePosition + displacement;

    // Ciclo de dissolucao.
    float phase = fract(
      uTime / ${CICLO_DISSOLUCAO_GLSL} + offset
    );

    float fadeOut = 1.0 - smoothstep(0.45, 0.72, phase);
    float fadeIn = smoothstep(0.78, 0.96, phase);

    float dissolveVisibility = clamp(
      fadeOut + fadeIn,
      0.0,
      1.0
    );

    float pullIn =
      smoothstep(0.20, 0.56, phase)
      * (1.0 - smoothstep(0.68, 0.94, phase));

    float dissolveAmount =
      pow(pullIn, 1.35) * affected * uDissolving;

    p = mix(
      p,
      uCoreTarget,
      clamp(dissolveAmount * 0.92, 0.0, 0.96)
    );

    // Proximidade do nucleo.
    float distToCore = distance(p, uCoreTarget);

    float nearFactor =
      1.0 - smoothstep(0.55, 2.25, distToCore);

    float proximityAlpha = mix(
      1.0,
      nearFactor,
      extraGroup
    );

    float activeDissolve = uDissolving * affected;

    float visibility = mix(
      1.0,
      dissolveVisibility,
      activeDissolve
    );

    alpha = visibility
      * proximityAlpha
      * (0.80 + seed * 0.20);

    return p;
  }

  /* =======================================================
     MAIN

     Calcula os dois nos e expande a conexao em tela.
     Cada conexao utiliza dois triangulos.
  ======================================================= */

  void main() {
    float alphaStart;
    float alphaEnd;

    vec3 startPosition = animateEndpoint(
      aPositionStart,
      aMotionStart,
      aMetaStart,
      alphaStart
    );

    vec3 endPosition = animateEndpoint(
      aPositionEnd,
      aMotionEnd,
      aMetaEnd,
      alphaEnd
    );

    // Interpola a posicao ao longo da conexao.
    vec3 centerPosition = mix(
      startPosition,
      endPosition,
      aLineAlong
    );

    // Coordenadas dos extremos em clip space.
    vec4 clipStart = projectionMatrix
      * modelViewMatrix
      * vec4(startPosition, 1.0);

    vec4 clipEnd = projectionMatrix
      * modelViewMatrix
      * vec4(endPosition, 1.0);

    vec4 clipPosition = projectionMatrix
      * modelViewMatrix
      * vec4(centerPosition, 1.0);

    float safeStartW = max(clipStart.w, 0.0001);
    float safeEndW = max(clipEnd.w, 0.0001);

    vec2 ndcStart = clipStart.xy / safeStartW;
    vec2 ndcEnd = clipEnd.xy / safeEndW;

    // Direcao em coordenadas de tela.
    vec2 screenDirection =
      (ndcEnd - ndcStart) * uResolution;

    float lineLength = length(screenDirection);

    vec2 perpendicular = lineLength > 0.0001
      ? normalize(vec2(-screenDirection.y, screenDirection.x))
      : vec2(0.0, 1.0);

    // Expansao lateral da faixa em pixels.
    clipPosition.xy +=
      perpendicular
      * aLineSide
      * (uLineWidth / uResolution)
      * clipPosition.w;

    gl_Position = clipPosition;

    // Interpola a transparencia dos dois extremos.
    vAlpha = mix(
      alphaStart,
      alphaEnd,
      aLineAlong
    );
  }
`;

export const SOMBRA_FRAGMENTO_LINHAS_REDE = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vAlpha;

  void main() {
    gl_FragColor = vec4(
      uColor,
      vAlpha * uOpacity
    );
  }
`;

/* =========================================================
   SHADERS — GRAPH NODES
========================================================= */

export const SOMBRA_VERTICE_NOS_REDE = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uOpacity;
  uniform float uDissolving;
  uniform vec3 uCoreTarget;
  uniform float uCorePullStrength;
  uniform float uCorePullSpeed;

  attribute vec3 color;
  attribute float aOffset;
  attribute float aSeed;
  attribute float aCorePull;
  attribute float aExtraGroup;
  attribute float aMotionSpeed;
  attribute float aMotionPhase;
  attribute float aMotionAmplitude;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float len = length(position);

    vec3 radial = len > 0.0001
      ? position / len
      : vec3(0.0, 1.0, 0.0);

    vec3 upRef = abs(radial.y) < 0.99
      ? vec3(0.0, 1.0, 0.0)
      : vec3(1.0, 0.0, 0.0);

    vec3 tangent = normalize(cross(radial, upRef));

    float motionTime =
      uTime * ${ESCALA_TEMPO_MOVIMENTO_NOS.toFixed(2)};

    float radialWave = (
      sin(motionTime * aMotionSpeed + aMotionPhase)
      + 0.35 * sin(
        motionTime * aMotionSpeed * 0.47
        + aMotionPhase * 1.7
      )
    ) * aMotionAmplitude;

    float relWave = sin(
      motionTime * (aMotionSpeed * 0.85 + uCorePullSpeed * 0.25)
      + aMotionPhase * 1.3
    );

    float relScale = aCorePull * uCorePullStrength;

    vec3 relativeOffset =
      radial * (radialWave * (1.0 + relScale * 0.5))
      + tangent * (
        relWave * aMotionAmplitude * 0.35 * relScale
      );

    float slowSpeed = uCorePullSpeed * 0.20;

    float altCycle =
      sin(motionTime * slowSpeed + aMotionPhase)
      + 0.4 * cos(
        motionTime * (slowSpeed * 0.65)
        + aMotionPhase * 1.7
      );

    vec3 altOffset =
      (tangent * altCycle + radial * (altCycle * 0.45))
      * (aMotionAmplitude * 0.65)
      * aExtraGroup;

    vec3 displacement = relativeOffset + altOffset;

    float displacementLength = length(displacement);

    float maxDisplacement =
      ${LIMITE_AFASTAMENTO_NOS.toFixed(3)};

    if (displacementLength > maxDisplacement) {
      displacement *= maxDisplacement / displacementLength;
    }

    vec3 p = position + displacement;

    float phase = fract(
      uTime / ${CICLO_DISSOLUCAO_GLSL} + aOffset
    );

    float pullIn =
      smoothstep(0.20, 0.56, phase)
      * (1.0 - smoothstep(0.68, 0.94, phase));

    float dissolveAmount =
      pow(pullIn, 1.35) * uDissolving;

    p = mix(
      p,
      uCoreTarget,
      clamp(dissolveAmount * 0.92, 0.0, 0.96)
    );

    float distToCore = distance(p, uCoreTarget);

    float normalizedDistance =
      distToCore / max(len, 0.0001);

    float nearFactor =
      1.0 - smoothstep(0.60, 0.75, normalizedDistance);

    float coreOpacity = mix(
      0.24,
      1.0,
      nearFactor
    );

    float visibility = mix(
      1.0,
      coreOpacity,
      uDissolving
    );

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

    float motionHighlight = clamp(
      length(relativeOffset + altOffset) * 0.5
      + dissolveAmount * 0.75,
      0.0,
      1.2
    );

    vColor = color * (1.0 + motionHighlight * 0.5);

    vAlpha =
      visibility * uOpacity * (0.80 + aSeed * 0.20);

    float dynamicSize =
      uSize * (1.0 + motionHighlight * 0.45);

    gl_PointSize =
      dynamicSize * (11.0 / max(1.0, -mvPosition.z));

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const SOMBRA_FRAGMENTO_NOS_REDE = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceToCenter =
      length(gl_PointCoord - vec2(0.5));

    float edge =
      1.0 - smoothstep(0.18, 0.5, distanceToCenter);

    float center =
      1.0 - smoothstep(0.0, 0.20, distanceToCenter);

    vec3 color = vColor * (0.90 + center * 0.45);

    gl_FragColor = vec4(color, edge * vAlpha);
  }
`;

/* =========================================================
   SHADERS — DISSOLUTION EMBERS
========================================================= */

export const SOMBRA_VERTICE_BRASAS = /* glsl */ `
  uniform float uTime;

  attribute vec3 color;
  attribute vec3 aVelocity;
  attribute float aOffset;
  attribute float aDelay;
  attribute float aSize;
  attribute float aSeed;
  attribute float aMotionSpeed;
  attribute float aMotionPhase;
  attribute float aMotionAmplitude;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float phase = fract(
      uTime / ${CICLO_DISSOLUCAO_GLSL} + aOffset
    );

    float start = 0.345 + aDelay * 0.18;
    float end = 0.69;

    float emberActive =
      step(start, phase) * (1.0 - step(end, phase));

    float age = clamp(
      (phase - start) / (end - start),
      0.0,
      1.0
    );

    vec3 p = position;
    vec3 radial = normalize(position);

    float radialMotion = (
      sin(uTime * aMotionSpeed + aMotionPhase)
      + 0.20 * sin(
        uTime * aMotionSpeed * 0.47
        + aMotionPhase * 1.7
      )
    ) * aMotionAmplitude;

    p += radial * radialMotion;

    float pullIn = smoothstep(0.20, 0.56, phase);

    p = mix(
      p,
      vec3(0.0),
      clamp(pow(pullIn, 1.35) * 0.92, 0.0, 0.96)
    );

    p += aVelocity * (age * 0.85);
    p.y += age * (0.55 + aSeed * 0.75);

    float turbulence = sin(uTime * 3.2 + aSeed * 28.0);

    p.x += turbulence * age * 0.09;
    p.z += cos(uTime * 2.7 + aSeed * 21.0) * age * 0.09;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

    float fadeIn = smoothstep(0.0, 0.06, age);
    float fadeOut = 1.0 - smoothstep(0.64, 1.0, age);

    float flicker =
      0.70 + 0.30 * sin(uTime * 8.0 + aSeed * 40.0);

    vColor = color;

    vAlpha =
      emberActive * fadeIn * fadeOut * flicker;

    gl_PointSize =
      aSize * (11.0 / max(1.0, -mvPosition.z));

    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const SOMBRA_FRAGMENTO_BRASAS = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceToCenter =
      length(gl_PointCoord - vec2(0.5));

    float softEdge =
      1.0 - smoothstep(0.12, 0.5, distanceToCenter);

    float hotCenter =
      1.0 - smoothstep(0.0, 0.22, distanceToCenter);

    vec3 color = vColor * (1.05 + hotCenter * 0.85);

    gl_FragColor = vec4(color, softEdge * vAlpha);
  }
`;