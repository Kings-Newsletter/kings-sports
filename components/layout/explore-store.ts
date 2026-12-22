"use client";

import { useSyncExternalStore } from "react";

/**
 * Estado do painel Explorar, compartilhado entre as duas ilhas que o abrem:
 * o cabeçalho (botões "Buscar" e "Menu" no computador) e a barra inferior
 * (botão "Explorar" no celular). As duas vêm do mesmo client.js, então este
 * módulo é um só na página. No servidor o painel nasce sempre fechado.
 */

export const PANEL_ID = "explorar-painel";
/** Mesmo corte do CSS: até 900 px vale a barra inferior; acima, a navbar. */
export const MOBILE_QUERY = "(max-width: 900px)";

type ExploreState = { open: boolean; search: boolean };

const CLOSED: ExploreState = { open: false, search: false };
let state = CLOSED;
let trigger: HTMLElement | null = null;
const listeners = new Set<() => void>();

function set(next: ExploreState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Abre o painel. `search` põe o foco no campo de busca, inclusive no celular. */
export function openExplore(from: HTMLElement | null, search = false) {
  trigger = from;
  set({ open: true, search });
}

/** Fecha o painel; com `returnFocus`, devolve o foco ao botão que o abriu (Esc). */
export function closeExplore(returnFocus = false) {
  if (!state.open) return;
  set(CLOSED);
  if (returnFocus) trigger?.focus({ preventScroll: true });
}

export function toggleExplore(from: HTMLElement | null) {
  if (state.open) closeExplore();
  else openExplore(from);
}

export function useExplore() {
  return useSyncExternalStore(subscribe, () => state, () => CLOSED);
}
