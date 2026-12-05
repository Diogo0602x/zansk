import Link from "next/link";
import { ZField } from "@/components/sections/ZField";
import { ArrowIcon, WhatsAppLink } from "@/components/ui/Actions";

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
      <div className="relative overflow-hidden rounded-[2.25rem] bg-ink text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_100%,rgb(82_56_214/0.6),transparent_70%),radial-gradient(45%_60%_at_5%_0%,rgb(255_170_130/0.24),transparent_70%)]"
        />
        <ZField />
        <div className="pointer-events-none relative flex min-h-[28rem] flex-col justify-center px-6 py-16 text-center lg:min-h-[32rem] lg:px-16 lg:text-left">
          <h2 className="headline mx-auto max-w-2xl [text-shadow:0_2px_24px_rgb(20_21_26/0.9)] lg:mx-0">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85 [text-shadow:0_1px_12px_rgb(20_21_26/0.95)] lg:mx-0">
            {text}
          </p>
          <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <WhatsAppLink message={message} className="btn border-white bg-white text-ink" />
            <Link href="/contact" className="btn btn-on-dark backdrop-blur-md">
              Escrever um briefing
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
