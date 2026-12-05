import Image from "next/image";
import Link from "next/link";
import { testimonials } from "@/constants/content";
import { ArrowIcon } from "@/components/ui/Actions";
import { cn } from "@/lib/utils";

export function Testimonials() {
  return (
    <ul className="rise-list grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((item) => (
        <li key={item.name} className="glass flex flex-col rounded-[1.75rem] p-6 sm:p-8">
          <blockquote className="text-lg leading-relaxed">
            <p>“{item.text}”</p>
          </blockquote>
          <div className="mt-6 flex items-center gap-4 md:mt-auto md:pt-6">
            <Image
              src={item.image}
              alt=""
              width={56}
              height={56}
              sizes="56px"
              className={cn("size-14 rounded-2xl object-cover", item.imageClass)}
            />
            <p>
              <span className="block font-semibold">{item.name}</span>
              <span className="block text-sm text-ink-soft">{item.role}</span>
            </p>
          </div>
          <Link
            href={`/cases/${item.caseSlug}`}
            className="mt-4 inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-silver-deep"
          >
            Ver o projeto
            <span className="sr-only"> de {item.name}</span>
            <ArrowIcon />
          </Link>
        </li>
      ))}
    </ul>
  );
}
