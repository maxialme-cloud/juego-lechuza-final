/**
 * useOrientation — Sistema completo de detección y control de orientación
 *
 * Usa las 3 técnicas recomendadas:
 * 1. orientationchange event — detecta cuando el usuario físicamente gira el celular
 * 2. screen.orientation.lock() — fuerza el modo horizontal al entrar a un juego
 * 3. screen.orientation.type — fuente de verdad más confiable que window.innerWidth
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { Orientation } from '../types';

export interface OrientationControls {
  orientation: Orientation;         // orientación actual efectiva
  isLandscape: boolean;             // true si está en horizontal
  isLocked: boolean;                // true si está bloqueado en un modo
  lockToLandscape: () => Promise<void>; // bloquear en horizontal (fullscreen)
  lockToPortrait: () => Promise<void>;  // bloquear en vertical
  unlock: () => void;               // liberar el bloqueo
  requestFullscreen: () => Promise<void>; // pedir pantalla completa
  isFullscreen: boolean;            // si está en pantalla completa
  toggleOrientation: () => void;    // toggle manual (sin lock del sistema)
  manualOrientation: Orientation | null; // override manual del usuario
  setManualOrientation: (o: Orientation | null) => void;
}

function getSystemOrientation(): Orientation {
  // Fuente 1: screen.orientation.type (más confiable en móvil)
  if (typeof screen !== 'undefined' && screen.orientation?.type) {
    return screen.orientation.type.includes('landscape') ? 'horizontal' : 'vertical';
  }
  // Fuente 2: window.orientation legacy (iOS Safari)
  if (typeof window !== 'undefined' && typeof (window as any).orientation === 'number') {
    const angle = Math.abs((window as any).orientation);
    return angle === 90 ? 'horizontal' : 'vertical';
  }
  // Fuente 3: window dimensions fallback
  if (typeof window !== 'undefined') {
    return window.innerWidth > window.innerHeight ? 'horizontal' : 'vertical';
  }
  return 'vertical';
}

export function useOrientation(): OrientationControls {
  const [systemOrientation, setSystemOrientation] = useState<Orientation>(getSystemOrientation);
  const [manualOrientation, setManualOrientation] = useState<Orientation | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const updateTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Orientación efectiva: manual sobreescribe al sistema
  const orientation: Orientation = manualOrientation ?? systemOrientation;
  const isLandscape = orientation === 'horizontal';

  // Actualizar orientación del sistema con debounce para esperar que el navegador refresque
  const updateOrientation = useCallback(() => {
    if (updateTimerRef.current) clearTimeout(updateTimerRef.current);
    updateTimerRef.current = setTimeout(() => {
      setSystemOrientation(getSystemOrientation());
    }, 100);
  }, []);

  useEffect(() => {
    // Método 1: orientationchange (clásico, amplio soporte)
    window.addEventListener('orientationchange', updateOrientation);

    // Método 2: screen.orientation.addEventListener (moderno)
    if (screen.orientation) {
      screen.orientation.addEventListener('change', updateOrientation);
    }

    // Método 3: resize como fallback (cubre todos los casos)
    window.addEventListener('resize', updateOrientation);

    // Método 4: detectar cambio de fullscreen
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      updateOrientation();
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);

    return () => {
      window.removeEventListener('orientationchange', updateOrientation);
      window.removeEventListener('resize', updateOrientation);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', onFullscreenChange);
      if (screen.orientation) {
        screen.orientation.removeEventListener('change', updateOrientation);
      }
      if (updateTimerRef.current) clearTimeout(updateTimerRef.current);
    };
  }, [updateOrientation]);

  // ── requestFullscreen ─────────────────────────────────────────────────────
  const requestFullscreen = useCallback(async () => {
    try {
      const el = document.documentElement;
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if ((el as any).webkitRequestFullscreen) {
        await (el as any).webkitRequestFullscreen();
      }
    } catch (err) {
      console.log('Fullscreen not available:', err);
    }
  }, []);

  // ── lockToLandscape ───────────────────────────────────────────────────────
  const lockToLandscape = useCallback(async () => {
    try {
      // Requiere fullscreen primero (requerimiento de seguridad del navegador)
      await requestFullscreen();
      const so = screen.orientation as any;
      if (so?.lock) {
        await so.lock('landscape');
        setIsLocked(true);
        setSystemOrientation('horizontal');
        setManualOrientation('horizontal');
      } else {
        // Fallback: solo override manual
        setManualOrientation('horizontal');
      }
    } catch (err) {
      // En algunos navegadores/dispositivos no está disponible — usamos override manual
      console.log('Orientation lock not available, using manual override:', err);
      setManualOrientation('horizontal');
    }
  }, [requestFullscreen]);

  // ── lockToPortrait ────────────────────────────────────────────────────────
  const lockToPortrait = useCallback(async () => {
    try {
      await requestFullscreen();
      const so = screen.orientation as any;
      if (so?.lock) {
        await so.lock('portrait');
        setIsLocked(true);
        setSystemOrientation('vertical');
        setManualOrientation('vertical');
      } else {
        setManualOrientation('vertical');
      }
    } catch (err) {
      console.log('Orientation lock not available:', err);
      setManualOrientation('vertical');
    }
  }, [requestFullscreen]);

  // ── unlock ────────────────────────────────────────────────────────────────
  const unlock = useCallback(() => {
    try {
      const so = screen.orientation as any;
      if (so?.unlock) {
        so.unlock();
      }
      setIsLocked(false);
      setManualOrientation(null);
    } catch (err) {
      console.log('Unlock error:', err);
      setManualOrientation(null);
    }
  }, []);

  // ── toggleOrientation (manual, sin lock del sistema) ─────────────────────
  const toggleOrientation = useCallback(() => {
    setManualOrientation(prev => {
      const current = prev ?? systemOrientation;
      return current === 'horizontal' ? 'vertical' : 'horizontal';
    });
  }, [systemOrientation]);

  return {
    orientation,
    isLandscape,
    isLocked,
    isFullscreen,
    lockToLandscape,
    lockToPortrait,
    unlock,
    requestFullscreen,
    toggleOrientation,
    manualOrientation,
    setManualOrientation,
  };
}
