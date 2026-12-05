import type { Metadata } from "next";
import { FaEnvelope, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { BriefingForm } from "@/components/contact/BriefingForm";
import { ArrowIcon } from "@/components/ui/Actions";
import { PageHeader } from "@/components/ui/PageHeader";
import { contactInfo, mailtoLink, whatsappLink } from "@/constants/contact";

export const metadata: Metadata = {
  title: "Contato",
  description: "Conte o seu cenário, objetivo e prazo para a Zansk Tech.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "WhatsApp", detail: "Conversa direta", href: whatsappLink(), icon: FaWhatsapp },
  {
    label: "E-mail",
    detail: contactInfo.email,
    href: mailtoLink("Projeto com a Zansk Tech"),
    icon: FaEnvelope,
  },
  {
    label: "LinkedIn",
    detail: "Falar no LinkedIn",
    href: contactInfo.linkedin,
    icon: FaLinkedinIn,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar sobre o seu produto?"
        text="Conte seu cenário, objetivo e prazo. Retornamos com direcionamento claro."
      />

      <div className="shell grid max-w-5xl gap-5 pb-20 md:pb-28 lg:grid-cols-[1.3fr_1fr]">
        <BriefingForm />
        <ul className="rise-list grid content-start gap-4">
          {channels.map(({ label, detail, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="glass flex items-center gap-4 rounded-[1.75rem] p-5 hover:bg-white"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-white">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{label}</span>
                  <span className="block break-words text-sm text-ink-soft">{detail}</span>
                </span>
                <ArrowIcon className="text-silver-deep" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
