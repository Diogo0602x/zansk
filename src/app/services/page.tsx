import type { Metadata } from "next";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { ArrowIcon, WhatsAppLink } from "@/components/ui/Actions";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Serviços",
  description: "Do design à entrega, do lançamento à evolução do seu produto digital.",
  alternates: { canonical: "/services" },
};

const planMessage =
  "Olá! Quero montar um plano para o meu produto. Posso contar o cenário por aqui?";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Serviços"
        title="Do design à entrega. Do lançamento à evolução"
        text="Transformamos desafios em soluções digitais eficientes e escaláveis."
      >
        <WhatsAppLink message={planMessage}>Montar um plano para meu produto</WhatsAppLink>
        <Link href="/cases" className="btn btn-glass">
          Ver na prática
          <ArrowIcon />
        </Link>
      </PageHeader>

      <section aria-label="Serviços" className="shell">
        <ServiceExplorer />
      </section>

      <ClosingCta
        title="Vamos planejar o seu projeto juntos?"
        text="Conte sobre o seu produto e montamos um plano para ele."
        message={planMessage}
      />
    </>
  );
}
