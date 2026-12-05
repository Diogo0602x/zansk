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
      <div className="glass relative overflow-hidden rounded-[2.25rem]">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_100%,rgb(130_135_148/0.3),transparent_70%),radial-gradient(50%_65%_at_0%_0%,rgb(255_255_255/0.95),transparent_70%),radial-gradient(45%_60%_at_45%_100%,rgb(179_179_179/0.3),transparent_70%)]"
        />
        <ZField />
        <div className="pointer-events-none relative flex flex-col justify-center px-6 pb-14 pt-60 text-center lg:min-h-[32rem] lg:px-16 lg:py-16 lg:text-left">
          <div className="lg:max-w-[58%]">
            <h2 className="headline mx-auto max-w-2xl lg:mx-0">{title}</h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft lg:mx-0">{text}</p>
            <div className="pointer-events-auto mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <WhatsAppLink message={message} className="btn btn-primary" />
              <Link href="/contact" className="btn btn-glass">
                Escrever um briefing
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
