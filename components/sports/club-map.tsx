"use client";

import { Building2, CalendarDays, MapPin, Shield, Trophy, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { site } from "@/lib/site";
import type { Club } from "@/lib/types";

function ClubLogo({ club }: { club: Club }) {
  const [failed, setFailed] = useState(false);
  const src = club.logo?.local ? `${site.basePath}${club.logo.local}` : club.logo?.url;
  if (!src || failed) return <Shield className="size-7 text-ink-700" aria-label="Escudo não disponível" />;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={`Escudo do ${club.name}`} loading="lazy" decoding="async" onError={() => setFailed(true)} className="max-h-full max-w-full object-contain" />
  );
}

type Location = { id: string; name: string; path: string };

/**
 * Mapa interativo dos clubes por estado. O SVG e a lista vêm prontos do
 * servidor (página estática); aqui só se controla qual estado está aberto.
 *
 * - Toque ou clique num estado (ou num botão da lista de estados) abre o painel.
 * - Teclado: Tab chega a cada estado; Enter ou espaço abre; Esc fecha.
 * - O endereço ganha #uf (ex.: #sp), então dá para compartilhar o estado aberto.
 */
export function ClubMap({
  viewBox,
  locations,
  clubs,
  stateNames,
}: {
  viewBox: string;
  locations: Location[];
  clubs: Club[];
  stateNames: Record<string, string>;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const byUf = useMemo(() => {
    const map = new Map<string, Club[]>();
    for (const club of clubs) map.set(club.uf, [...(map.get(club.uf) ?? []), club]);
    for (const list of map.values()) list.sort((a, b) => (a.founded ?? 9999) - (b.founded ?? 9999));
    return map;
  }, [clubs]);
  const max = Math.max(1, ...[...byUf.values()].map((list) => list.length));

  // Abre o estado do endereço (#sp) ao carregar e quando o hash muda.
  useEffect(() => {
    const fromHash = () => {
      const uf = window.location.hash.replace("#", "").toLowerCase();
      if (stateNames[uf]) setSelected(uf);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [stateNames]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [selected]);

  const open = (uf: string) => {
    setSelected(uf);
    window.history.replaceState(null, "", `#${uf}`);
    // No celular o painel fica abaixo do mapa: rola até ele.
    requestAnimationFrame(() => {
      if (window.matchMedia("(max-width: 63.99rem)").matches) panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const label = hovered ?? selected;
  const list = selected ? (byUf.get(selected) ?? []) : [];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
      <div>
        <figure className="relative">
          <svg viewBox={viewBox} className="h-auto w-full" role="group" aria-label="Mapa do Brasil: escolha um estado">
            {locations.map((loc) => {
              const count = byUf.get(loc.id)?.length ?? 0;
              const isSelected = selected === loc.id;
              const opacity = 0.3 + (0.7 * count) / max;
              return (
                <path
                  key={loc.id}
                  d={loc.path}
                  role="button"
                  tabIndex={0}
                  aria-label={`${loc.name}: ${count} ${count === 1 ? "clube" : "clubes"}`}
                  aria-pressed={isSelected}
                  onClick={() => open(loc.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      open(loc.id);
                    }
                  }}
                  onMouseEnter={() => setHovered(loc.id)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(loc.id)}
                  onBlur={() => setHovered(null)}
                  fill={isSelected ? "var(--color-gold-400)" : `rgb(37 99 235 / ${opacity.toFixed(2)})`}
                  stroke={isSelected ? "var(--color-mist-50)" : "var(--color-ink-950)"}
                  strokeWidth={isSelected ? 2 : 1}
                  className="cursor-pointer outline-none transition-[fill] duration-150 hover:brightness-125 focus-visible:brightness-125"
                />
              );
            })}
          </svg>
          <figcaption className="pointer-events-none absolute left-0 top-0 rounded-[6px] bg-ink-900/90 px-3 py-2 text-sm text-mist-100 ring-1 ring-line" aria-live="polite">
            {label ? (
              <>
                <strong className="font-display text-base">{stateNames[label]}</strong>
                <span className="ml-2 text-mist-400">
                  {byUf.get(label)?.length ?? 0} {(byUf.get(label)?.length ?? 0) === 1 ? "clube" : "clubes"}
                </span>
              </>
            ) : (
              "Toque num estado"
            )}
          </figcaption>
        </figure>

        <nav aria-label="Estados" className="mt-6">
          <ul className="flex flex-wrap gap-1.5">
            {Object.entries(stateNames)
              .sort((a, b) => a[1].localeCompare(b[1], "pt-BR"))
              .map(([uf, name]) => (
                <li key={uf}>
                  <button
                    type="button"
                    onClick={() => open(uf)}
                    aria-pressed={selected === uf}
                    title={name}
                    className={`score min-h-10 min-w-11 rounded-[6px] border px-2 text-sm uppercase transition-colors ${
                      selected === uf ? "border-gold-400 bg-gold-400/15 text-gold-300" : "border-line text-mist-300 hover:border-flood-500/60 hover:text-flood-300"
                    }`}
                  >
                    {uf}
                  </button>
                </li>
              ))}
          </ul>
        </nav>
      </div>

      <div ref={panelRef} className="scroll-mt-24" aria-live="polite">
        {selected ? (
          <section aria-labelledby="estado-aberto" className="surface p-5 sm:p-6 lg:sticky lg:top-24">
            <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
              <div>
                <h2 id="estado-aberto" className="font-display text-3xl font-extrabold text-mist-50">
                  {stateNames[selected]}
                </h2>
                <p className="text-sm text-mist-400">
                  {list.length} {list.length === 1 ? "clube" : "clubes"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  window.history.replaceState(null, "", window.location.pathname + window.location.search);
                }}
                className="grid size-10 place-items-center rounded-[6px] border border-line text-mist-300 hover:bg-ink-800"
                aria-label="Fechar"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <ul className="mt-4 grid max-h-none gap-4 lg:max-h-[calc(100dvh-14rem)] lg:overflow-y-auto lg:pr-1">
              {list.map((club) => (
                <li key={club.id} className="rounded-[8px] bg-ink-900 p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-14 shrink-0 place-items-center rounded-[8px] bg-white/95 p-1.5">
                      <ClubLogo club={club} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold leading-tight text-mist-50">{club.name}</h3>
                      {club.fullName && club.fullName !== club.name ? <p className="truncate text-xs text-mist-500">{club.fullName}</p> : null}
                    </div>
                  </div>
                  <dl className="mt-3 grid gap-1.5 text-sm text-mist-300">
                    {club.city ? (
                      <div className="flex items-center gap-2">
                        <MapPin className="size-4 shrink-0 text-mist-500" aria-hidden="true" />
                        <dt className="sr-only">Cidade</dt>
                        <dd>{club.city}</dd>
                      </div>
                    ) : null}
                    {club.founded ? (
                      <div className="flex items-center gap-2">
                        <CalendarDays className="size-4 shrink-0 text-mist-500" aria-hidden="true" />
                        <dt className="sr-only">Fundação</dt>
                        <dd>Fundado em {club.founded}</dd>
                      </div>
                    ) : null}
                    {club.stadium ? (
                      <div className="flex items-center gap-2">
                        <Building2 className="size-4 shrink-0 text-mist-500" aria-hidden="true" />
                        <dt className="sr-only">Estádio</dt>
                        <dd>{club.stadium}</dd>
                      </div>
                    ) : null}
                  </dl>
                  {club.history ? <p className="mt-3 text-sm leading-relaxed text-mist-400">{club.history}</p> : null}
                  {club.highlights && club.highlights.length > 0 ? (
                    <ul className="mt-3 grid gap-1">
                      {club.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gold-300">
                          <Trophy className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <div className="rounded-card border border-dashed border-line p-6 text-mist-400 lg:sticky lg:top-24">
            <p className="font-display text-xl font-bold text-mist-100">Escolha um estado</p>
            <p className="mt-2 text-sm leading-relaxed">
              Toque no mapa ou numa sigla para ver os principais clubes, com escudo, cidade, ano de fundação, estádio e um
              pouco da história de cada um.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
