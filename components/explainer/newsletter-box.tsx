import { Newspaper } from "lucide-react";

import { site } from "@/lib/site";

/** Chamada para a King's Newsletter: as notícias ficam lá, a explicação fica aqui. */
export function NewsletterBox({
  title = "Veja isso acontecendo nas notícias",
  text = "A King's Newsletter conta o que aconteceu no esporte todo dia. Aqui você entende o que aquilo significa.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <aside className="flex flex-col gap-4 rounded-card border border-flood-500/30 bg-flood-500/[0.08] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div className="max-w-xl">
        <h2 className="font-display text-2xl font-bold text-mist-50">{title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist-300">{text}</p>
      </div>
      <a
        href={site.newsletterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[6px] bg-flood-500 px-5 font-semibold text-white transition-colors hover:bg-flood-600"
      >
        <Newspaper className="size-5" aria-hidden="true" />
        Ler a King&apos;s Newsletter
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    </aside>
  );
}
