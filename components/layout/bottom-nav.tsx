"use client";

import { Plus } from "lucide-react";

import { ExplorePanel } from "@/components/layout/explore-panel";
import { PANEL_ID, toggleExplore, useExplore } from "@/components/layout/explore-store";
import { BOTTOM_LEFT, BOTTOM_RIGHT, isActive, type NavLink } from "@/components/layout/nav-data";
import Link from "@/components/ui/link";

export { isActive };

/**
 * Barra de navegação inferior do celular (até 900 px), no padrão da família
 * Kings: dois atalhos, o botão redondo "Explorar" no meio e mais dois atalhos.
 * O botão abre o painel Explorar, que também mora nesta ilha porque o "Menu"
 * do computador abre o mesmo painel (o estado é compartilhado por
 * components/layout/explore-store).
 *
 * - Lei de Hick: cinco alvos na barra; as outras seções ficam no painel.
 * - Lei de Fitts: alvos com a largura da tela dividida em cinco, na zona do
 *   polegar, e o botão central maior que os demais.
 */
export function BottomNav({ pathname = "/" }: { pathname?: string }) {
  const { open } = useExplore();

  const tab = ({ href, label, icon: Icon }: NavLink) => {
    const active = !open && isActive(href, pathname);
    return (
      <li key={href}>
        <Link href={href} aria-current={active ? "page" : undefined}>
          <span className="bn-icon">
            <Icon aria-hidden="true" size={20} strokeWidth={active ? 2.3 : 1.9} />
          </span>
          <span className="bn-label">{label}</span>
        </Link>
      </li>
    );
  };

  return (
    <>
      <ExplorePanel pathname={pathname} />
      <nav className="bottom-nav" aria-label="Navegação inferior">
        <ul className="bottom-tabs">
          {BOTTOM_LEFT.map(tab)}
          <li>
            <button
              type="button"
              className="bn-explore"
              aria-expanded={open}
              aria-controls={PANEL_ID}
              aria-label={open ? "Fechar o painel Explorar" : "Explorar todas as seções"}
              onClick={(event) => toggleExplore(event.currentTarget)}
            >
              <span className="bn-circle" aria-hidden="true">
                <Plus size={26} strokeWidth={2.1} />
              </span>
              <span className="bn-label" aria-hidden="true">
                {open ? "Fechar" : "Explorar"}
              </span>
            </button>
          </li>
          {BOTTOM_RIGHT.map(tab)}
        </ul>
      </nav>
    </>
  );
}
