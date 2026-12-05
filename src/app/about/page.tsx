import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHeader } from "@/components/ui/PageHeader";
import { cases } from "@/constants/cases";
import { values } from "@/constants/content";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Uma parceira digital focada em clareza, qualidade e resultado.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sobre"
        title="Uma parceira digital focada em clareza, qualidade e resultado"
        text="A Zansk Tech nasceu para simplificar o digital. Atuamos de ponta a ponta, unindo UX, engenharia e estratégia para entregar soluções eficientes, escaláveis e bem construídas."
      />

      <ul className="rise-list shell grid gap-4 md:grid-cols-3">
        {cases.map((item) => (
          <li key={item.slug}>
            <Link href={`/cases/${item.slug}`} className="glass frame block">
              <span className="frame-screen block">
                <Image
                  src={item.home.src}
                  alt=""
                  width={item.home.width}
                  height={item.home.height}
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="h-auto w-full"
                />
              </span>
              <span className="block px-2 pb-1 pt-3 font-semibold">{item.name}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="titulo-valores" className="shell pt-20 md:pt-28">
        <h2 id="titulo-valores" className="headline mb-8 md:text-center">
          Nossos valores
        </h2>
        <ul className="rise-list grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <li key={value.title} className="glass rounded-[1.75rem] p-6">
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{value.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
