"use client";

import { useState, type FormEvent } from "react";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa6";
import { mailtoLink, whatsappLink } from "@/constants/contact";

const fieldClass =
  "mt-2 w-full rounded-2xl border border-ink/20 bg-white px-4 py-3 text-base text-ink focus:border-ink";

/**
 * Monta a mensagem no aparelho do visitante e abre o WhatsApp ou o e-mail.
 * Nenhum dado é enviado ou guardado pelo site.
 */
export function BriefingForm() {
  const [opened, setOpened] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (name: string) => String(data.get(name) ?? "").trim();
    const company = read("company");
    const text = [
      `Olá! Meu nome é ${read("name")}${company ? `, da ${company}` : ""}.`,
      "",
      read("message"),
    ].join("\n");

    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    if (submitter?.getAttribute("value") === "email") {
      window.location.href = mailtoLink("Briefing pelo site da Zansk Tech", text);
      setOpened(null);
      return;
    }

    const link = whatsappLink(text);
    window.open(link, "_blank", "noopener,noreferrer");
    setOpened(link);
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-[2rem] p-5 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">Enviar briefing</h2>
      <p className="mt-2 text-sm text-ink-soft">
        A mensagem abre pronta no seu WhatsApp ou e-mail para você revisar e enviar. O site não
        guarda nada.
      </p>

      <label className="mt-6 block text-sm font-semibold">
        Nome
        <input name="name" required autoComplete="name" className={fieldClass} />
      </label>
      <label className="mt-4 block text-sm font-semibold">
        Empresa <span className="font-normal text-ink-soft">(opcional)</span>
        <input name="company" autoComplete="organization" className={fieldClass} />
      </label>
      <label className="mt-4 block text-sm font-semibold">
        Cenário, objetivo e prazo
        <textarea name="message" required rows={5} className={fieldClass} />
      </label>

      <div className="mt-6 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <button type="submit" value="whatsapp" className="btn btn-primary">
          <FaWhatsapp aria-hidden="true" className="size-5" />
          Abrir no WhatsApp
        </button>
        <button type="submit" value="email" className="btn btn-glass border-ink/15">
          <FaEnvelope aria-hidden="true" />
          Usar e-mail
        </button>
      </div>

      <p role="status" className="mt-4 text-sm">
        {opened ? (
          <>
            Falta enviar a mensagem no WhatsApp. Não abriu?{" "}
            <a
              href={opened}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-silver-deep underline"
            >
              Abrir a conversa
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
