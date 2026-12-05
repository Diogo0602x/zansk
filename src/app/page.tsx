import Link from "next/link";
import type { Metadata } from "next";
import { CaseScene } from "@/components/cases/CaseScene";
import { ProjectStack } from "@/components/cases/ProjectStack";
import { Testimonials } from "@/components/cases/Testimonials";
import { CaseStage } from "@/components/home/CaseStage";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ProcessJourney } from "@/components/sections/ProcessJourney";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { ArrowIcon, CasesIcon, WhatsAppLink } from "@/components/ui/Actions";
import { cases } from "@/constants/cases";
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
            <em className="text-silver-shine not-italic">{site.headlineAccent}</em>
          </h1>
          <p className="lead mt-3 md:mx-auto md:max-w-3xl">{site.description}</p>
          <div className="mt-5 hidden justify-center gap-3 md:flex">
            <WhatsAppLink />
            <a href="#cases" className="btn btn-glass">
              <CasesIcon />
              Ver cases
            </a>
          </div>
        </div>
        <CaseStage items={cases} />
      </section>

      <section id="cases" aria-labelledby="titulo-cases" className="py-12 md:py-20">
        <ProjectStack
          items={cases}
          heading={
            <div>
              <h2 id="titulo-cases" className="headline">
                Três projetos reais
              </h2>
              <p className="lead mt-3 md:mx-auto md:max-w-xl">
                Cada um com o seu público, a sua atmosfera e o que precisava resolver.
              </p>
            </div>
          }
          fallback={
            <div className="scene-stack grid gap-6">
              {cases.map((item, index) => (
                <CaseScene key={item.slug} item={item} position={index + 1} />
              ))}
            </div>
          }
        />
      </section>

      <section id="processo" aria-labelledby="titulo-processo" className="py-16 md:py-24">
        <ProcessJourney
          heading={
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="titulo-processo" className="headline">
                  Processo claro e entrega consistente
                </h2>
                <p className="lead mt-3 max-w-xl">
                  Três fases, sete etapas: do diagnóstico à evolução.
                </p>
              </div>
              <Link href="/processes" className="btn btn-glass">
                Conhecer o processo
                <ArrowIcon />
              </Link>
            </div>
          }
        />
      </section>

      <section aria-labelledby="titulo-servicos" className="shell py-16 md:py-24">
        <div className="rise mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="titulo-servicos" className="headline">
              Do design à entrega
            </h2>
            <p className="lead mt-3 max-w-xl">Escolha um serviço e experimente a ideia dele.</p>
          </div>
          <Link href="/services" className="btn btn-glass">
            Ver serviços
            <ArrowIcon />
          </Link>
        </div>
        <ServiceExplorer />
      </section>

      <section aria-labelledby="titulo-depoimentos" className="shell py-16 md:py-20">
        <h2 id="titulo-depoimentos" className="rise headline mb-8 md:text-center">
          Quem confiou na Zansk
        </h2>
        <Testimonials />
      </section>

      <ClosingCta />
    </>
  );
}
