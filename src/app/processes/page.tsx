import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { processBenefits, processSteps } from "@/constants/content";

export const metadata: Metadata = {
  title: "Processos",
  description: "Sete etapas, do diagnóstico à evolução do produto.",
  alternates: { canonical: "/processes" },
};

export default function ProcessesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Processos"
        title="Processo simples, previsível e transparente"
        text="Sete etapas, do diagnóstico à evolução."
      />

      <ol className="shell max-w-3xl">
        {processSteps.map((step, index) => (
          <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0 sm:gap-6">
            {index < processSteps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[calc(1rem+1.375rem)] top-14 w-0.5 bg-violet/30 sm:left-[calc(2rem+1.375rem)]"
              />
            ) : null}
            <span className="mt-3 flex size-11 shrink-0 items-center justify-center rounded-full bg-violet font-semibold text-white">
              {index + 1}
            </span>
            <Reveal className="glass flex-1 rounded-[1.5rem] p-5">
              <h2 className="text-xl font-semibold tracking-tight">{step.title}</h2>
              <p className="mt-1.5 text-ink-soft">{step.description}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <section aria-labelledby="titulo-porque" className="shell pt-20 md:pt-28">
        <h2 id="titulo-porque" className="headline mb-8 md:text-center">
          Por que esse processo funciona
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {processBenefits.map((benefit) => (
            <li key={benefit.title} className="glass rounded-[1.75rem] p-6">
              <h3 className="text-xl font-semibold">{benefit.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{benefit.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
