import Image from "next/image";
import Link from "next/link";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import { toneClasses, type CaseStudy } from "@/constants/cases";
import { ArrowIcon } from "@/components/ui/Actions";
import { cn } from "@/lib/utils";

interface CaseSceneProps {
  readonly item: CaseStudy;
  readonly position: number;
  readonly headingLevel?: "h2" | "h3";
}

/** Cena de um case: texto em vidro de um lado, o trabalho real do outro. */
export function CaseScene({ item, position, headingLevel: Heading = "h3" }: CaseSceneProps) {
  const tone = toneClasses[item.tone];

  return (
    <article
      className={cn(
        "relative overflow-hidden rounded-[2rem] text-white shadow-[0_-18px_50px_-30px_rgb(20_21_26/0.6)]",
        tone.surface
      )}
    >
      <div className="grid gap-6 p-4 sm:p-6 lg:min-h-[34rem] lg:grid-cols-[0.85fr_1.15fr] lg:gap-8 lg:p-8">
        <div className="glass-dark flex flex-col rounded-[1.5rem] p-5 sm:p-7">
          <p className={cn("text-sm font-semibold", tone.accent)}>
            Case {String(position).padStart(2, "0")} · {item.kind}
          </p>
          <Heading className="headline mt-3">{item.name}</Heading>
          <p className="mt-1 text-sm text-white/70">{item.client}</p>
          <p className="mt-4 leading-relaxed text-white/90">{item.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.features.slice(0, 3).map((feature) => (
              <li
                key={feature.title}
                className="rounded-full border border-white/25 px-3 py-1.5 text-sm"
              >
                {feature.title}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <Link href={`/cases/${item.slug}`} className="btn border-white bg-white text-ink">
              Ver o case
              <span className="sr-only"> {item.name}</span>
              <ArrowIcon />
            </Link>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-on-dark"
            >
              Abrir o site
              <FaArrowUpRightFromSquare aria-hidden="true" className="size-[0.85em]" />
              <span className="sr-only"> de {item.name} (nova aba)</span>
            </a>
          </div>
          {item.newVersionOnline ? null : (
            <p className="mt-3 text-sm text-white/70">
              Nova versão em fase de publicação: o domínio ainda mostra a anterior.
            </p>
          )}
        </div>

        <div className="relative min-h-[15rem] sm:min-h-[20rem]">
          <div className="absolute inset-0 overflow-hidden rounded-[1.5rem] border border-white/20">
            <Image
              src={item.slug === "villa-paraiso" ? item.home.src : item.main.src}
              alt={item.slug === "villa-paraiso" ? item.home.alt : item.main.alt}
              fill
              quality={85}
              sizes="(min-width: 1024px) 740px, 100vw"
              className="object-cover object-left-top"
            />
          </div>
          <div className="absolute -bottom-1 right-3 w-[24%] max-w-[10rem] overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-ink shadow-2xl">
            <Image
              src={item.mobile.src}
              alt={item.mobile.alt}
              width={item.mobile.width}
              height={item.mobile.height}
              sizes="160px"
              className="h-auto w-full rounded-[1.1rem]"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
