import { Clock } from "lucide-react";

import Link from "@/components/ui/link";
import type { Explainer } from "@/lib/explainers";
import { getSport } from "@/lib/sports";

export function ExplainerCard({ explainer }: { explainer: Explainer }) {
  const sport = getSport(explainer.sport);
  return (
    <Link
      href={`/explica/${explainer.slug}`}
      className="surface card-lift group flex h-full flex-col p-5 sm:p-6"
    >
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-semibold text-flood-300">
        <span>{sport?.name ?? explainer.sport}</span>
        <span className="text-mist-600" aria-hidden="true">
          ·
        </span>
        <span>{explainer.topic}</span>
      </p>
      <h3 className="mt-2 font-display text-xl font-bold leading-tight text-mist-50 group-hover:text-flood-300">
        {explainer.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mist-400">{explainer.description}</p>
      <p className="mt-4 flex items-center gap-3 text-xs text-mist-500">
        <span className="rounded-[3px] bg-ink-800 px-1.5 py-0.5 font-semibold text-mist-300">{explainer.level}</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-3.5" aria-hidden="true" />
          {explainer.readingMinutes} min
        </span>
      </p>
    </Link>
  );
}
