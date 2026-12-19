import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 3;
const STEP = 1.4;
const DRAG_THRESHOLD = 5;
const KEY_PAN = 70;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

/** Tamanho da arte encaixada inteira no visor, como object-fit: contain. */
function fitRect(box, ratio) {
  if (!box.width || !box.height) return { width: 0, height: 0 };
  if (box.width / box.height > ratio) return { width: box.height * ratio, height: box.height };
  return { width: box.width, height: box.width / ratio };
}

/**
 * Câmera do mapa: zoom e deslocamento com arraste (mouse, caneta e toque),
 * pinça com dois dedos, Ctrl + rolagem, teclado e "voar até" um ponto.
 * O palco fica centrado no visor; `pos` é o deslocamento do centro dele.
 */
export function useMapCamera(ratio, inset = 0) {
  const viewportRef = useRef(null);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [cam, setCam] = useState({ zoom: 1, x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const camRef = useRef(cam);
  useLayoutEffect(() => {
    camRef.current = cam;
  }, [cam]);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const moved = useRef(false);

  // Área livre do visor: tira a faixa da direita coberta pelo guia (`inset`).
  const area = { width: Math.max(0, box.width - inset), height: box.height };
  const base = fitRect(area, ratio);

  const clampCam = useCallback(
    (c) => {
      const zoom = clamp(c.zoom, MIN_ZOOM, MAX_ZOOM);
      const maxX = Math.max(0, (base.width * zoom - area.width) / 2);
      const maxY = Math.max(0, (base.height * zoom - area.height) / 2);
      return { zoom, x: clamp(c.x, -maxX, maxX), y: clamp(c.y, -maxY, maxY) };
    },
    [base.width, base.height, area.width, area.height],
  );

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ width, height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /** Zoom em volta de um ponto do visor (px a partir do canto superior esquerdo). */
  const zoomAt = useCallback(
    (factor, px = area.width / 2, py = area.height / 2) => {
      setCam((c) => {
        const zoom = clamp(c.zoom * factor, MIN_ZOOM, MAX_ZOOM);
        const k = zoom / c.zoom;
        const cx = px - area.width / 2;
        const cy = py - area.height / 2;
        return clampCam({ zoom, x: cx - (cx - c.x) * k, y: cy - (cy - c.y) * k });
      });
    },
    [area.width, area.height, clampCam],
  );

  const zoomIn = useCallback(() => zoomAt(STEP), [zoomAt]);
  const zoomOut = useCallback(() => zoomAt(1 / STEP), [zoomAt]);
  const reset = useCallback(() => setCam({ zoom: 1, x: 0, y: 0 }), []);

  /** Centraliza um ponto da arte (em % da imagem) com pelo menos `minZoom`. */
  const flyTo = useCallback(
    (xPct, yPct, minZoom = 1.8) => {
      setCam((c) => {
        const zoom = Math.max(c.zoom, minZoom);
        const ux = (xPct / 100 - 0.5) * base.width;
        const uy = (yPct / 100 - 0.5) * base.height;
        return clampCam({ zoom, x: -ux * zoom, y: -uy * zoom });
      });
    },
    [base.width, base.height, clampCam],
  );

  const localPoint = (e) => {
    const r = viewportRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onPointerDown = useCallback((e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved.current = false;
    if (pointers.current.size === 1) {
      gesture.current = { type: 'drag', sx: e.clientX, sy: e.clientY, cam: camRef.current, id: e.pointerId };
    } else if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current = { type: 'pinch', dist: Math.hypot(a.x - b.x, a.y - b.y), zoom: camRef.current.zoom };
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }
  }, []);

  const onPointerMove = useCallback(
    (e) => {
      if (!pointers.current.has(e.pointerId)) return;
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const g = gesture.current;
      if (!g) return;
      if (g.type === 'drag') {
        const dx = e.clientX - g.sx;
        const dy = e.clientY - g.sy;
        if (!moved.current && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
        if (!moved.current) {
          moved.current = true;
          setDragging(true);
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }
        setCam(clampCam({ zoom: g.cam.zoom, x: g.cam.x + dx, y: g.cam.y + dy }));
      } else if (g.type === 'pinch' && pointers.current.size === 2) {
        moved.current = true;
        const [a, b] = [...pointers.current.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const target = clamp((g.zoom * dist) / g.dist, MIN_ZOOM, MAX_ZOOM);
        const mid = localPoint({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
        zoomAt(target / camRef.current.zoom, mid.x, mid.y);
      }
    },
    [clampCam, zoomAt],
  );

  const endPointer = useCallback((e) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 0) {
      gesture.current = null;
      setDragging(false);
    } else if (pointers.current.size === 1) {
      const [[id, p]] = [...pointers.current.entries()];
      gesture.current = { type: 'drag', sx: p.x, sy: p.y, cam: camRef.current, id };
    }
  }, []);

  // Rolagem só dá zoom com Ctrl/⌘ (é assim que o trackpad manda a pinça) ou
  // em tela cheia; fora disso a página rola normalmente por cima do mapa.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (!(e.ctrlKey || e.metaKey || document.fullscreenElement)) return;
      e.preventDefault();
      const p = localPoint(e);
      zoomAt(Math.exp(-e.deltaY * 0.0025), p.x, p.y);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [zoomAt]);

  const onKeyDown = useCallback(
    (e) => {
      if (e.target !== e.currentTarget) return;
      const pan = { ArrowLeft: [KEY_PAN, 0], ArrowRight: [-KEY_PAN, 0], ArrowUp: [0, KEY_PAN], ArrowDown: [0, -KEY_PAN] }[e.key];
      if (pan) {
        e.preventDefault();
        setCam((c) => clampCam({ ...c, x: c.x + pan[0], y: c.y + pan[1] }));
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        reset();
      }
    },
    [clampCam, zoomIn, zoomOut, reset],
  );

  /** Toque duplo ou clique duplo: aproxima no ponto tocado (ou volta ao mapa inteiro no zoom máximo). */
  const onDoubleClick = useCallback(
    (e) => {
      if (e.target.closest?.('[data-pin]')) return;
      const p = localPoint(e);
      if (camRef.current.zoom >= MAX_ZOOM - 0.01) setCam({ zoom: 1, x: 0, y: 0 });
      else zoomAt(1.8, p.x, p.y);
    },
    [zoomAt],
  );

  return {
    viewportRef,
    centerX: area.width / 2,
    base,
    // Ao redimensionar, a câmera mostrada fica sempre dentro dos limites novos.
    cam: clampCam(cam),
    dragging,
    /** true logo depois de um arraste: o clique que encerra o arraste não abre pino. */
    wasDragged: () => moved.current,
    zoomIn,
    zoomOut,
    reset,
    flyTo,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endPointer,
      onPointerCancel: endPointer,
      onKeyDown,
      onDoubleClick,
    },
  };
}
