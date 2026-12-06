import type { Metadata } from "@/lib/metadata";

import { NewsletterBox } from "@/components/explainer/newsletter-box";
import { Container } from "@/components/ui/icons";
import Link from "@/components/ui/link";
import { PageHeader } from "@/components/ui/page-header";
import { curiosities, type Curiosity } from "@/lib/curiosities";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Curiosidades do esporte",
  description: "Por que o gol tem 7,32 m, quando surgiram os cartões e outras histórias do futebol, da F1, da NBA e da NFL.",
  path: "/curiosidades",
});

export const dynamic = "force-static";

const THEMES: Curiosity["theme"][] = ["Regras", "História", "Recordes", "Fórmula 1", "Basquete e NFL"];
const anchor = (theme: string) => theme.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "-");

export default function CuriositiesPage() {
  return (
    <>
      <PageHeader title="Curiosidades" section="/curiosidades" description="Histórias curtas, com a fonte de cada uma.">
        <nav aria-label="Temas">
          <ul className="flex flex-wrap gap-2">
            {THEMES.map((theme) => (
              <li key={theme}>
                <a
                  href={`#${anchor(theme)}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm text-mist-300 hover:border-flood-500/60 hover:text-flood-300"
                >
                  {theme}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <Container className="grid gap-12 py-10 sm:py-14">
        {THEMES.map((theme) => (
          <section key={theme} id={anchor(theme)} aria-labelledby={`${anchor(theme)}-titulo`} className="scroll-mt-28">
            <h2 id={`${anchor(theme)}-titulo`} className="mb-5 border-b border-line pb-3 font-display text-[1.75rem] font-extrabold text-mist-50">
              {theme}
            </h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {curiosities
                .filter((item) => item.theme === theme)
                .map((item) => (
                  <li key={item.id} id={item.id} className="surface flex scroll-mt-28 flex-col p-5">
                    <h3 className="font-display text-xl font-bold leading-tight text-mist-50">{item.title}</h3>
                    <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-mist-300">{item.text}</p>
                    <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-mist-500">
                      <a href={item.source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-flood-300">
                        Fonte: {item.source.label}
                        <span className="sr-only"> (abre em nova aba)</span>
                      </a>
                      {item.explainer ? (
                        <Link href={`/explica/${item.explainer}`} className="font-semibold text-flood-300 underline decoration-flood-500/40 underline-offset-4">
                          Entenda melhor
                        </Link>
                      ) : null}
                    </p>
                  </li>
                ))}
            </ul>
          </section>
        ))}
        <NewsletterBox />
      </Container>
    </>
  );
}
