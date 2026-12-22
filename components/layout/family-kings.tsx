"use client";

import { Check, ChevronDown, ChevronRight, Crown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { FAMILY } from "@/components/layout/nav-data";

/** Lista dos sites da família Kings, com o site atual marcado. */
export function FamilyList({ compact = false, onPick }: { compact?: boolean; onPick?: () => void }) {
  return (
    <ul className={compact ? "family-list family-list-compact" : "family-list"}>
      {FAMILY.map(({ name, desc, href, icon: Icon, current }) => (
        <li key={href}>
          <a href={href} aria-current={current ? "page" : undefined} onClick={onPick}>
            <span className="family-icon" aria-hidden="true">
              <Icon size={18} strokeWidth={1.9} />
            </span>
            <span className="family-text">
              <strong translate="no">{name}</strong>
              <span>{desc}</span>
            </span>
            {current ? (
              <span className="family-here">
                <Check aria-hidden="true" size={14} />
                Você está aqui
              </span>
            ) : (
              <ChevronRight aria-hidden="true" size={16} className="family-arrow" />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Seletor discreto da família Kings na navbar do computador. */
export function FamilySwitcher() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div className="family-switch" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="family-switch-button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        <Crown aria-hidden="true" size={15} strokeWidth={1.8} />
        <span>Família Kings</span>
        <ChevronDown aria-hidden="true" size={15} className="family-switch-chevron" />
      </button>
      <div id={listId} className="family-switch-pop" hidden={!open}>
        <FamilyList compact onPick={() => setOpen(false)} />
      </div>
    </div>
  );
}
