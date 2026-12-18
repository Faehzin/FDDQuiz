import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

// Modo Chaos: segredo da landing. Tocar várias vezes no sol faz o Chaos
// tomar o lugar dele e deixa o site no modo noite; tocar no Chaos traz o sol
// de volta. A escolha fica salva no navegador.
const KEY = 'fdd-chaos';
const listeners = new Set();

function read() {
  try {
    return localStorage.getItem(KEY) === 'on';
  } catch {
    return false;
  }
}

let current = typeof window === 'undefined' ? false : read();

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function write(on) {
  current = on;
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {
    // navegador sem localStorage: vale só pra esta visita
  }
  listeners.forEach((fn) => fn());
}

/**
 * Liga ou desliga o modo Chaos. Com `origin` (um elemento), a troca se
 * espalha num círculo a partir dele, onde o navegador permitir.
 */
export function setChaos(on, origin) {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce || !origin) {
    write(on);
    return;
  }
  const r = origin.getBoundingClientRect();
  const root = document.documentElement;
  root.style.setProperty('--fv-vt-x', `${r.left + r.width / 2}px`);
  root.style.setProperty('--fv-vt-y', `${r.top + r.height / 2}px`);
  document.startViewTransition(() => flushSync(() => write(on)));
}

export function useChaos() {
  return useSyncExternalStore(subscribe, () => current, () => false);
}
