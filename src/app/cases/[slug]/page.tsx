import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { CaseVideo } from "@/components/cases/CaseVideo";
import { Reveal } from "@/components/motion";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ArrowIcon, WhatsAppLink } from "@/components/ui/Actions";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScreenFrame } from "@/components/ui/ScreenFrame";
import { cases, getCase, toneClasses } from "@/constants/cases";
import { site } from "@/constants/site";
import { cn } from "@/lib/utils";

interface CasePageProps {
  readonly params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const item = getCase((await params).slug);
  if (!item) return {};
  return {
    title: `${item.name}: ${item.kind}`,
    description: item.summary,
    alternates: { canonical: `/cases/${item.slug}` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: site.name,
      url: `/cases/${item.slug}`,
      images: [{ url: item.og, width: 1200, height: 630, alt: `${item.name}: ${item.kind}` }],
    },
    twitter: { card: "summary_large_image", images: [item.og] },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const item = getCase((await params).slug);
  if (!item) notFound();

  const next = cases[(cases.indexOf(item) + 1) % cases.length];
  const tone = toneClasses[item.tone];
  const message = `Olá! Vi o case ${item.name} no site da Zansk Tech e quero conversar sobre um projeto.`;

  return (
    <>
      <PageHeader eyebrow={`${item.kind} · ${item.client}`} title={item.name} text={item.summary}>
        <WhatsAppLink message={message}>Quero algo assim</WhatsAppLink>
        <a href={item.url} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
          {item.newVersionOnline ? "Abrir o site" : "Abrir o site no ar"}
          <FaArrowUpRightFromSquare aria-hidden="true" className="size-[0.85em]" />
          <span className="sr-only"> (nova aba)</span>
        </a>
      </PageHeader>

      {item.newVersionOnline ? null : (
        <p className="shell -mt-4 mb-8 text-center text-sm text-ink-soft">
          As telas desta página são da nova versão, ainda em fase de publicação. O domínio mostra a
          anterior.
        </p>
      )}

      <div className="shell">
        {item.main.video ? (
          <CaseVideo screen={item.main} title={`${item.main.label} · ${item.name}`} />
        ) : (
          <ScreenFrame
            shot={item.main}
            sizes="(min-width: 1360px) 1260px, 100vw"
            priority
            className="mx-auto max-w-6xl"
          />
        )}
      </div>

      <section aria-labelledby="titulo-recursos" className="shell py-16 md:py-24">
        <h2 id="titulo-recursos" className="headline mb-8">
          O que dá para ver no projeto
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {item.features.map((feature) => (
            <li key={feature.title}>
              <Reveal className="glass h-full rounded-[1.5rem] p-5">
                <h3 className="text-lg font-semibold leading-snug">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{feature.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="titulo-telas"
        className={cn("py-16 text-white md:py-24", tone.surface)}
      >
        <div className="shell">
          <h2 id="titulo-telas" className="headline mb-2">
            Telas do projeto
          </h2>
          <p className={cn("mb-10 text-sm font-semibold", tone.accent)}>
            Capturas reais, feitas em {item.captured}.
          </p>
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_17rem]">
            <ul className="grid gap-6">
              {item.gallery.map((shot) => (
                <li key={shot.src}>
                  <Reveal>
                    <ScreenFrame
                      shot={shot}
                      caption={shot.caption}
                      sizes="(min-width: 1024px) 940px, 100vw"
                      className="text-ink"
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
            <ScreenFrame
              shot={item.mobile}
              caption="No celular."
              sizes="272px"
              className="mx-auto w-full max-w-[17rem] text-ink lg:sticky lg:top-28"
            />
          </div>
        </div>
      </section>

      {item.before ? (
        <section aria-labelledby="titulo-antes" className="shell py-16 md:py-24">
          <h2 id="titulo-antes" className="headline mb-8">
            Antes e depois
          </h2>
          <div className="grid items-start gap-6 md:grid-cols-2">
            <ScreenFrame
              shot={item.before}
              caption={
                item.newVersionOnline ? "Versão anterior." : "Versão anterior (ainda no ar)."
              }
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <ScreenFrame
              shot={item.home}
              caption="Nova versão."
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </section>
      ) : null}

      <section aria-labelledby="titulo-tecnologia" className="shell pt-16 md:pt-20">
        <h2 id="titulo-tecnologia" className="text-xl font-semibold">
          Tecnologias
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {item.stack.map((tag) => (
            <li key={tag} className="glass rounded-full px-4 py-2 text-sm font-medium">
              {tag}
            </li>
          ))}
        </ul>
        <Link
          href={`/cases/${next.slug}`}
          className="glass mt-12 flex items-center justify-between gap-4 rounded-[1.75rem] p-6 hover:bg-white"
        >
          <span>
            <span className="block text-sm text-ink-soft">Próximo case</span>
            <span className="headline block">{next.name}</span>
          </span>
          <ArrowIcon className="size-6 text-silver-deep" />
        </Link>
      </section>

      <ClosingCta message={message} />
    </>
  );
}
