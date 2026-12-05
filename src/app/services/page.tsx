import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ArrowIcon, WhatsAppLink } from "@/components/ui/Actions";
import { PageHeader } from "@/components/ui/PageHeader";
import { services } from "@/constants/content";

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

      <ul className="shell grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li key={service.title}>
            <Reveal className="glass flex h-full flex-col rounded-[1.75rem] p-6">
              <h2 className="text-2xl font-semibold tracking-tight">{service.title}</h2>
              <p className="mt-3 leading-relaxed text-ink-soft">{service.description}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {service.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-full bg-violet-mist px-3 py-1.5 text-sm font-medium text-violet-deep"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>

      <ClosingCta
        title="Vamos planejar o seu projeto juntos?"
        text="Conte sobre o seu produto e montamos um plano para ele."
        message={planMessage}
      />
    </>
  );
}
