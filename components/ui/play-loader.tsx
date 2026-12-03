"use client";

import { useId } from "react";

/** Caminho da jogada: sai do jogador (O) e termina no X. */
const PLAY = "M34,46 C52,64 70,8 86,25";
const DUR = "1.8s";

/**
 * Prancheta tática animada: o jogador (O) pulsa, a seta tracejada é riscada no
 * campo levando a bola dourada até o X, o X acende e a jogada recomeça.
 *
 * A animação é SMIL dentro do próprio SVG. Com prefers-reduced-motion, o CSS
 * esconde a versão animada e mostra a jogada já desenhada e parada
 * (classes play-loader__anim e play-loader__still em globals.css).
 *
 * `width` é a largura em px; a altura é 60% dela (campo 120×72).
 */
export function PlayLoader({ width = 56, className = "" }: { width?: number; className?: string }) {
  const maskId = `play-${useId().replace(/:/g, "")}`;
  const height = Math.round(width * 0.6);
  // Traço mais grosso em tamanhos pequenos para a jogada não sumir.
  const stroke = width < 96 ? 4 : 2.6;

  return (
    <span aria-hidden="true" className={`play-loader inline-block shrink-0 ${className}`} style={{ width, height }}>
      <svg className="play-loader__anim" width={width} height={height} viewBox="0 0 120 72">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="72">
            <path d={PLAY} pathLength={100} fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="100" strokeDashoffset="100">
              <animate attributeName="stroke-dashoffset" values="100;0;0;0" keyTimes="0;0.55;0.9;1" dur={DUR} repeatCount="indefinite" />
            </path>
          </mask>
        </defs>
        <Field />
        <g>
          <animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.78;0.92;1" dur={DUR} repeatCount="indefinite" />
          <path
            d={PLAY}
            fill="none"
            mask={`url(#${maskId})`}
            className="stroke-flood-300"
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray="5 4"
          />
          <circle r="4.2" className="fill-gold-400">
            <animateMotion path={PLAY} keyPoints="0;1;1" keyTimes="0;0.55;1" calcMode="linear" dur={DUR} repeatCount="indefinite" />
          </circle>
        </g>
        <circle cx="34" cy="46" r="6" fill="none" className="stroke-mist-50" strokeWidth={stroke}>
          <animate attributeName="r" values="6;7.5;6;6" keyTimes="0;0.08;0.18;1" dur={DUR} repeatCount="indefinite" />
        </circle>
        <path d="M83,18 L95,30 M95,18 L83,30" fill="none" stroke="#f3f6fc" strokeWidth={stroke} strokeLinecap="round">
          <animate
            attributeName="stroke"
            values="#f3f6fc;#f3f6fc;#fbbf24;#fbbf24;#f3f6fc"
            keyTimes="0;0.5;0.56;0.85;1"
            dur={DUR}
            repeatCount="indefinite"
          />
        </path>
      </svg>

      <svg className="play-loader__still" width={width} height={height} viewBox="0 0 120 72">
        <Field />
        <path d={PLAY} fill="none" className="stroke-flood-300" strokeWidth={stroke} strokeLinecap="round" strokeDasharray="5 4" />
        <circle cx="34" cy="46" r="6" fill="none" className="stroke-mist-50" strokeWidth={stroke} />
        <path d="M83,18 L95,30 M95,18 L83,30" fill="none" className="stroke-gold-400" strokeWidth={stroke} strokeLinecap="round" />
        <circle cx="86" cy="25" r="4.2" className="fill-gold-400" />
      </svg>
    </span>
  );
}

/** Campo da prancheta: contorno, meio-campo, círculo central e as duas áreas. */
function Field() {
  return (
    <g fill="none" className="stroke-ink-700" strokeWidth={1.4}>
      <rect x="4" y="4" width="112" height="64" rx="4" />
      <path d="M60,4 V68" />
      <circle cx="60" cy="36" r="11" />
      <path d="M4,22 H17 V50 H4" />
      <path d="M116,22 H103 V50 H116" />
    </g>
  );
}
