import Link from "next/link";
import { ArrowIcon, WhatsAppLink } from "@/components/ui/Actions";
import { BrandMark } from "@/components/ui/BrandMark";

interface ClosingCtaProps {
  readonly title?: string;
  readonly text?: string;
  readonly message?: string;
}

export function ClosingCta({
  title = "Pronto para transformar sua ideia em realidade?",
  text = "Vamos conversar sobre como podemos ajudar o seu produto a alcançar o próximo nível.",
  message,
}: ClosingCtaProps) {
  return (
    <section className="shell py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[2.25rem] bg-ink px-6 py-14 text-center text-white md:py-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_100%,rgb(82_56_214/0.7),transparent_70%),radial-gradient(45%_60%_at_5%_0%,rgb(255_170_130/0.28),transparent_70%)]"
        />
        <BrandMark className="absolute -right-10 -top-16 size-72 text-white/[0.06]" />
        <div className="relative">
          <h2 className="headline mx-auto max-w-2xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <WhatsAppLink message={message} className="btn border-white bg-white text-ink" />
            <Link href="/contact" className="btn btn-on-dark">
              Escrever um briefing
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
