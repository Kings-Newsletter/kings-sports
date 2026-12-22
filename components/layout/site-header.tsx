"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "@/components/ui/link";

import { Container, KingsLogo } from "@/components/ui/icons";
import { LinkPending } from "@/components/ui/link-pending";
import { openExplore, PANEL_ID, toggleExplore, useExplore } from "@/components/layout/explore-store";
import { FamilySwitcher } from "@/components/layout/family-kings";
import { isActive, TOP_LINKS } from "@/components/layout/nav-data";
import { site } from "@/lib/site";

/**
 * Navbar do King's Sports, no padrão comum da família Kings.
 *
 * - Acima de 900 px: logo, seções principais (menos links nas larguras
 *   intermediárias), seletor "Família Kings", "Buscar" e "Menu", que abre o
 *   painel Explorar (components/layout/explore-panel) sob a navbar.
 * - Até 900 px: só a logo. A navegação fica na barra inferior
 *   (components/layout/bottom-nav), que abre o mesmo painel.
 */
export function SiteHeader({ pathname = "/" }: { pathname?: string }) {
  const { open } = useExplore();

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line-soft bg-ink-950/95 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center gap-4">
          <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2.5 leading-none" aria-label={`${site.name}, página inicial`}>
            <KingsLogo className="size-9 shrink-0" />
            <LinkPending />
            <span className="flex min-w-0 flex-col">
              <span className="truncate font-display text-[1.5rem] font-extrabold uppercase leading-none tracking-wide text-mist-50">
                King&apos;s Sports
              </span>
              <span className="site-tagline mt-1 truncate text-[0.75rem] text-mist-500">{site.tagline}</span>
            </span>
          </Link>

          <nav className="topnav" aria-label="Navegação principal">
            <ul>
              {TOP_LINKS.map(({ href, label, tier }) => (
                <li key={href} data-tier={tier}>
                  <Link href={href} aria-current={isActive(href, pathname) ? "page" : undefined}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="topnav-actions">
            <FamilySwitcher />
            <button type="button" className="nav-button" onClick={(event) => openExplore(event.currentTarget, true)}>
              <Search aria-hidden="true" size={16} />
              Buscar
            </button>
            <button
              type="button"
              className="nav-button nav-button-solid"
              aria-expanded={open}
              aria-controls={PANEL_ID}
              onClick={(event) => toggleExplore(event.currentTarget)}
            >
              {open ? <X aria-hidden="true" size={16} /> : <Menu aria-hidden="true" size={16} />}
              {open ? "Fechar" : "Menu"}
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
