"use client";

import { useEffect } from "react";

/**
 * A página inicial é gerada no build com os jogos de vários dias, cada dia num
 * bloco `[data-dia="AAAA-MM-DD"]` escondido. Aqui, no navegador, mostra o bloco
 * de hoje (horário de Brasília). Sem o dia de hoje no snapshot, mostra o aviso.
 * Sem JavaScript, fica visível o dia do build, que o servidor já deixa aberto.
 */
export function TodayPicker({ containerId }: { containerId: string }) {
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
    const days = container.querySelectorAll<HTMLElement>("[data-dia]");
    let found = false;
    days.forEach((day) => {
      const isToday = day.dataset.dia === today;
      day.hidden = !isToday;
      if (isToday) found = true;
    });
    const fallback = container.querySelector<HTMLElement>("[data-sem-dia]");
    if (fallback) fallback.hidden = found;
  }, [containerId]);
  return null;
}
