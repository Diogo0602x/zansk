import type { Metadata } from "next";
import { Testimonials } from "@/components/cases/Testimonials";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Avaliações",
  description: "O que clientes da Zansk Tech dizem sobre os projetos.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Avaliações"
        title="Confiança construída com entrega"
        text="Parcerias baseadas em clareza e comunicação."
      />
      <div className="shell max-w-5xl">
        <Testimonials />
      </div>
      <ClosingCta />
    </>
  );
}
