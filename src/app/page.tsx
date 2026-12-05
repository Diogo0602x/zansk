import Link from "next/link";
import type { Metadata } from "next";
import { CaseScene } from "@/components/cases/CaseScene";
import { Testimonials } from "@/components/cases/Testimonials";
import { CaseStage } from "@/components/home/CaseStage";
import { Reveal } from "@/components/motion";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ArrowIcon, WhatsAppLink } from "@/components/ui/Actions";
import { cases } from "@/constants/cases";
import { services } from "@/constants/content";
import { site } from "@/constants/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const [headlineStart] = site.headline.split(site.headlineAccent);

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="titulo" className="pb-20 pt-24 md:pb-24 md:pt-[6.25rem]">
        <div className="shell md:text-center">
          <h1 id="titulo" className="display-hero mx-auto max-w-[58rem]">
            {headlineStart}
            <em className="not-italic text-violet">{site.headlineAccent}</em>
          </h1>
          <p className="lead mt-3 md:mx-auto md:max-w-3xl">{site.description}</p>
          <div className="mt-5 hidden justify-center gap-3 md:flex">
            <WhatsAppLink />
            <a href="#cases" className="btn btn-glass">
              Ver cases
            </a>
          </div>
        </div>
        <CaseStage items={cases} />
      </section>

      <section id="cases" aria-labelledby="titulo-cases" className="shell py-12 md:py-20">
        <div className="mb-10 md:text-center">
          <h2 id="titulo-cases" className="headline">
            Três projetos reais
          </h2>
          <p className="lead mt-3 md:mx-auto md:max-w-xl">
            Cada um com o seu público, a sua atmosfera e o que precisava resolver.
          </p>
        </div>
        <div className="scene-stack grid gap-6">
          {cases.map((item, index) => (
            <CaseScene key={item.slug} item={item} position={index + 1} />
          ))}
        </div>
      </section>

      <section aria-labelledby="titulo-processo" className="shell py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="titulo-processo" className="headline">
              Processo claro e entrega consistente
            </h2>
            <p className="lead mt-3 max-w-xl">Do diagnóstico à evolução, em sete etapas.</p>
          </div>
          <Link href="/processes" className="btn btn-glass">
            Conhecer o processo
            <ArrowIcon />
          </Link>
        </div>
        <ProcessSteps />
      </section>

      <section aria-labelledby="titulo-servicos" className="shell py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="titulo-servicos" className="headline">
              Do design à entrega
            </h2>
            <p className="lead mt-3">Do lançamento à evolução do produto.</p>
            <Link href="/services" className="btn btn-glass mt-6">
              Ver serviços
              <ArrowIcon />
            </Link>
          </div>
          <Reveal>
            <ul className="glass divide-y divide-ink/10 rounded-[1.75rem] px-6">
              {services.map((service) => (
                <li key={service.title} className="py-4">
                  <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{service.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="titulo-depoimentos" className="shell py-16 md:py-20">
        <h2 id="titulo-depoimentos" className="headline mb-8 md:text-center">
          Quem confiou na Zansk
        </h2>
        <Testimonials />
      </section>

      <ClosingCta />
    </>
  );
}
