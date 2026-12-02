"use client";

import { useEffect } from "react";

import { markExplainerRead } from "@/lib/progress";

/** Marca o explicador como lido quando o leitor chega ao fim do texto. */
export function MarkRead({ slug }: { slug: string }) {
  useEffect(() => {
    const target = document.getElementById("teste-rapido");
    if (!target || !("IntersectionObserver" in window)) {
      markExplainerRead(slug);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        markExplainerRead(slug);
        observer.disconnect();
      }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [slug]);
  return null;
}
