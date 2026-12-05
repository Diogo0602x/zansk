import type { Metadata } from "next";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { PageHeader } from "@/components/ui/PageHeader";
import { processBenefits } from "@/constants/content";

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

      <section aria-labelledby="titulo-etapas">
        <ProcessJourney
          heading={
            <h2 id="titulo-etapas" className="headline">
              Do diagnóstico à evolução
            </h2>
          }
        />
      </section>

      <section aria-labelledby="titulo-porque" className="shell pt-20 md:pt-28">
        <h2 id="titulo-porque" className="headline mb-8 md:text-center">
          Por que esse processo funciona
        </h2>
        <ul className="rise-list grid gap-4 md:grid-cols-3">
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
