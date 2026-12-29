import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

import {
  INTERVALO_QUADRO_MS,
  TEMPO_INATIVIDADE_MS,
  TEMPO_RECUPERACAO_CONTEXTO_MS,
} from "../configuracao";

export function LimitadorQuadros() {
  const advanceFrame = useThree((state) => state.advance);
  const gl = useThree((state) => state.gl);
  

  useEffect(() => {
    let contextLost = false;
    let isIdle = false;
    let isRendering = false;
    let isHidden = document.hidden;
    let animationFrameId: number | null = null;
    let idleTimerId: number | null = null;
    let restoreTimerId: number | null = null;
    let lastFrameTime = 0;

    const clearIdleTimer = () => {
      if (idleTimerId !== null) {
        window.clearTimeout(idleTimerId);
        idleTimerId = null;
      }
    };

    const clearRestoreTimer = () => {
      if (restoreTimerId !== null) {
        window.clearTimeout(restoreTimerId);
        restoreTimerId = null;
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const startLoop = () => {
      if (
        animationFrameId === null &&
        !contextLost &&
        !isHidden &&
        !isIdle
      ) {
        lastFrameTime = performance.now();
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const tick = (timestamp: number) => {
      animationFrameId = null;

      if (contextLost || isHidden || isIdle || isRendering) return;

      const elapsed = timestamp - lastFrameTime;

      if (elapsed >= INTERVALO_QUADRO_MS) {
        lastFrameTime =
          elapsed > 1000 ? timestamp : timestamp - (elapsed % INTERVALO_QUADRO_MS);

        isRendering = true;
        try {
          advanceFrame(timestamp / 1000);
        } finally {
          isRendering = false;
        }
      }

      if (!contextLost && !isHidden && !isIdle) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const scheduleIdleTimer = () => {
      clearIdleTimer();
      idleTimerId = window.setTimeout(() => {
        isIdle = true;
        stopLoop();
      }, TEMPO_INATIVIDADE_MS);
    };

    const handleActivity = () => {
      const wasIdle = isIdle;
      isIdle = false;
      scheduleIdleTimer();

      if (wasIdle && !contextLost && !isHidden) {
        startLoop();
      }
    };

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      if (isHidden) {
        stopLoop();
      } else {
        scheduleIdleTimer();
        startLoop();
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      clearRestoreTimer();
      contextLost = true;
      stopLoop();
    };

    const handleContextRestored = () => {
      clearRestoreTimer();
      restoreTimerId = window.setTimeout(() => {
        contextLost = false;
        scheduleIdleTimer();
        startLoop();
      }, TEMPO_RECUPERACAO_CONTEXTO_MS);
    };

    const canvas = gl.domElement;
    document.addEventListener("visibilitychange", handleVisibilityChange);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    window.addEventListener("pointermove", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity);
    window.addEventListener("scroll", handleActivity, { passive: true });
    window.addEventListener("touchstart", handleActivity, { passive: true });

    scheduleIdleTimer();
    startLoop();

    return () => {
      stopLoop();
      clearIdleTimer();
      clearRestoreTimer();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      window.removeEventListener("pointermove", handleActivity);
      window.removeEventListener("keydown", handleActivity);
      window.removeEventListener("scroll", handleActivity);
      window.removeEventListener("touchstart", handleActivity);
    };
  }, [advanceFrame, gl]);

  return null;
}
