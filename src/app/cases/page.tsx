import type { Metadata } from "next";
import { CaseScene } from "@/components/cases/CaseScene";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { cases } from "@/constants/cases";

export const metadata: Metadata = {
  title: "Cases",
  description: "Villa Paraíso, O Cinzento e Emmanuel Nascimento: projetos reais da Zansk Tech.",
  alternates: { canonical: "/cases" },
};

export default function CasesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Cases"
        title="Projetos reais, vistos de perto"
        text="Cada projeto é construído com contexto, estratégia e foco em impacto."
      />
      <div className="shell grid gap-6">
        {cases.map((item, index) => (
          <CaseScene key={item.slug} item={item} position={index + 1} headingLevel="h2" />
        ))}
      </div>
      <ClosingCta />
    </>
  );
}
