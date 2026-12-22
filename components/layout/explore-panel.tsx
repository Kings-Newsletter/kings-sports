"use client";

import { Search } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";

import { closeExplore, MOBILE_QUERY, PANEL_ID, useExplore } from "@/components/layout/explore-store";
import { FamilyList } from "@/components/layout/family-kings";
import { CHIPS, GROUPS, isActive, type NavLink } from "@/components/layout/nav-data";
import Link from "@/components/ui/link";
import { site } from "@/lib/site";

const ALL_LINKS: NavLink[] = GROUPS.flatMap((group) => group.links);

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/**
 * Painel Explorar: no celular abre pelo botão central da barra inferior e
 * ocupa a tela; no computador cai sob a navbar pelo botão "Menu" (ou
 * "Buscar", com o foco já no campo). Mesmo conteúdo nos dois: busca nas
 * seções, atalhos, todas as seções em blocos e a família Kings.
 *
 * A página /explorar continua existindo: é a versão completa, com uma
 * descrição de cada ferramenta, e o painel aponta para ela.
 */
export function ExplorePanel({ pathname = "/" }: { pathname?: string }) {
  const { open, search } = useExplore();
  const [closing, setClosing] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      setClosing(false);
      const mobile = window.matchMedia(MOBILE_QUERY);
      // No celular a página por trás não rola; o painel tem a própria rolagem.
      if (mobile.matches) document.documentElement.classList.add("explore-open");
      // No celular o teclado cobriria o painel: só foca o campo se veio de "Buscar".
      if (!mobile.matches || search) requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") closeExplore(true);
      };
      // Ao cruzar os 900 px (girar o tablet, redimensionar a janela) o painel fecha.
      // O "resize" cobre navegadores que não avisam a troca pelo matchMedia.
      const startedMobile = mobile.matches;
      const onChange = () => {
        if (window.matchMedia(MOBILE_QUERY).matches !== startedMobile) closeExplore();
      };
      document.addEventListener("keydown", onKey);
      mobile.addEventListener("change", onChange);
      window.addEventListener("resize", onChange);
      return () => {
        document.removeEventListener("keydown", onKey);
        mobile.removeEventListener("change", onChange);
        window.removeEventListener("resize", onChange);
        document.documentElement.classList.remove("explore-open");
      };
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    setClosing(true);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setClosing(false);
      setQuery("");
    }, reduced ? 0 : 180);
    return () => window.clearTimeout(timer);
  }, [open, search]);

  // Qualquer link do painel fecha o painel.
  const onPanelClick = (event: MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("a")) closeExplore();
  };

  const q = normalize(query.trim());
  const results = q
    ? ALL_LINKS.filter((link, index, list) => list.findIndex((other) => other.href === link.href) === index).filter((link) =>
        normalize(`${link.label} ${link.keywords ?? ""}`).includes(q),
      )
    : [];

  const onSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const first = results[0];
    if (!first) return;
    closeExplore();
    const base = site.basePath.replace(/\/$/, "");
    window.location.assign(`${base}${first.href === "/" ? "/" : first.href}`);
  };

  const linkItem = ({ href, label, icon: Icon }: NavLink) => (
    <li key={href}>
      <Link href={href} aria-current={isActive(href, pathname) ? "page" : undefined}>
        <Icon aria-hidden="true" size={18} strokeWidth={1.9} />
        <span>{label}</span>
      </Link>
    </li>
  );

  return (
    <>
      <div className={`explore-scrim${open ? " is-open" : ""}`} aria-hidden="true" onClick={() => closeExplore()} />
      <div
        id={PANEL_ID}
        className={`explore-panel${closing ? " is-closing" : ""}`}
        hidden={!(open || closing)}
        onClick={onPanelClick}
      >
        <div className="explore-inner">
          <p className="explore-title">Explorar</p>

          <form className="explore-search" role="search" onSubmit={onSearch}>
            <label className="sr-only" htmlFor="explore-q">
              Buscar seções do King&apos;s Sports
            </label>
            <Search aria-hidden="true" size={18} />
            <input
              ref={inputRef}
              id="explore-q"
              type="search"
              placeholder="Seção ou assunto"
              autoComplete="off"
              enterKeyHint="go"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" className="explore-search-submit">
              Buscar
            </button>
          </form>
          <p className="explore-hint">Ex.: impedimento · F1 · tabela · pênaltis</p>

          {q ? (
            <section className="explore-card" aria-labelledby="explore-results">
              <h2 className="explore-kicker" id="explore-results" aria-live="polite">
                {results.length ? `${results.length} ${results.length === 1 ? "resultado" : "resultados"}` : "Nada encontrado"}
              </h2>
              {results.length ? (
                <ul className="explore-list">{results.map(linkItem)}</ul>
              ) : (
                <p className="explore-empty">Tente outra palavra, como &ldquo;regras&rdquo; ou &ldquo;Fórmula 1&rdquo;.</p>
              )}
            </section>
          ) : (
            <>
              <section className="explore-chips-block" aria-labelledby="explore-chips">
                <h2 className="explore-kicker" id="explore-chips">
                  Atalhos
                </h2>
                <ul className="explore-chips">
                  {CHIPS.map(({ href, label, icon: Icon }) => (
                    <li key={label}>
                      <Link href={href}>
                        <Icon aria-hidden="true" size={16} />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>

              <div className="explore-grid">
                {GROUPS.map((group) => (
                  <nav key={group.id} className="explore-card" aria-labelledby={`explore-${group.id}`}>
                    <h2 className="explore-kicker" id={`explore-${group.id}`}>
                      {group.title}
                    </h2>
                    <ul className="explore-list">{group.links.map(linkItem)}</ul>
                  </nav>
                ))}
                <nav className="explore-card explore-family" aria-labelledby="explore-family">
                  <h2 className="explore-kicker" id="explore-family">
                    Família Kings
                  </h2>
                  <FamilyList />
                </nav>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
