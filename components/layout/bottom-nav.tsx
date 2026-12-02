"use client";

import { GraduationCap, Grid2x2, Home, ListOrdered, Trophy, X, type LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import Link from "@/components/ui/link";
import { NavIcon } from "@/components/ui/nav-icon";
import { allNav } from "@/lib/site";

const TABS: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/", label: "Início", icon: Home },
  { href: "/explica", label: "Explica", icon: GraduationCap },
  { href: "/resultados", label: "Jogos", icon: ListOrdered },
  { href: "/classificacoes", label: "Tabelas", icon: Trophy },
];

const IN_TABS = new Set(TABS.map((tab) => tab.href));

export function isActive(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  if (pathname.startsWith("/times/selecoes/") || pathname.startsWith("/atletas/selecoes/")) return href === "/selecoes";
  if (pathname.startsWith("/atletas/")) return href === "/jogadores";
  if (pathname.startsWith("/partidas/")) return href === "/resultados";
  if (pathname.startsWith("/construtores/")) return href === "/pilotos";
  if (pathname.startsWith("/simulador/")) return href === "/simulador/pontos";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Barra de navegação inferior de celulares e tablets (onde o menu do topo some),
 * no mesmo padrão do King's Economy.
 *
 * - Lei de Hick: cinco alvos na barra. As outras seções ficam no "Mais", que
 *   abre um painel colado à própria barra, sem sair da zona do polegar.
 * - Lei de Fitts: alvos grandes (a largura dividida em cinco, 64 px de altura)
 *   na base da tela, e o painel em grade de três colunas com blocos de 76 px.
 */
export function BottomNav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const more = allNav.filter((item) => !IN_TABS.has(item.href));
  const moreActive = more.some((item) => isActive(item.href, pathname));

  // Fecha ao trocar de página.
  useEffect(() => setOpen(false), [pathname]);

  // Fecha com Esc, com toque fora da barra e se a tela crescer.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        moreRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 80rem)");
    const close = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", close);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <div className={`bottom-scrim xl:hidden${open ? " is-open" : ""}`} aria-hidden="true" />
      <nav ref={navRef} className={`bottom-nav xl:hidden${open ? " is-open" : ""}`} aria-label="Navegação principal">
        <div id="bottom-more" className="bottom-more" hidden={!open}>
          <p className="bottom-more-title">Mais seções</p>
          <ul>
            {more.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href, pathname) ? "page" : undefined} onClick={() => setOpen(false)}>
                  <NavIcon href={item.href} className="size-[22px]" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ul className="bottom-tabs">
          {TABS.map(({ href, label, icon: Icon }) => {
            const active = !open && isActive(href, pathname);
            return (
              <li key={href}>
                <Link href={href} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
                  <Icon aria-hidden="true" size={22} strokeWidth={active ? 2.3 : 1.8} />
                  <span>{label}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              ref={moreRef}
              type="button"
              aria-expanded={open}
              aria-controls="bottom-more"
              data-section-active={!open && moreActive ? "true" : undefined}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X aria-hidden="true" size={22} strokeWidth={2.3} />
              ) : (
                <Grid2x2 aria-hidden="true" size={22} strokeWidth={moreActive ? 2.3 : 1.8} />
              )}
              <span>{open ? "Fechar" : "Mais"}</span>
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
