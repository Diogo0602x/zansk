"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaLinkedinIn, FaWhatsapp, FaXmark } from "react-icons/fa6";
import { contactInfo, mailtoLink, whatsappLink } from "@/constants/contact";
import { navigation, site } from "@/constants/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha o menu também no "voltar" do navegador.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const close = () => dialogRef.current?.close();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="shell pt-3 md:pt-4">
        <div
          className={cn(
            "flex min-h-[3.75rem] items-center justify-between rounded-full border px-2 transition-colors duration-300 md:px-3",
            scrolled ? "glass bg-white/80" : "border-transparent"
          )}
        >
          <Link
            href="/"
            className="flex min-h-11 items-center gap-2.5 rounded-full pl-2 pr-3 text-lg font-semibold tracking-tight"
          >
            <BrandMark className="size-8" />
            {site.name}
          </Link>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "btn btn-primary hidden min-h-11 px-5 text-sm md:inline-flex",
                !scrolled && "md:hidden"
              )}
            >
              <FaWhatsapp aria-hidden="true" className="size-4" />
              Conversar
              <span className="sr-only"> no WhatsApp (abre em nova aba)</span>
            </a>
            <button
              type="button"
              className="btn btn-glass min-h-11 gap-3 px-5 text-sm shadow-sm"
              aria-haspopup="dialog"
              onClick={() => dialogRef.current?.showModal()}
            >
              Menu
              <span aria-hidden="true" className="block h-2 w-[1.1rem] border-y-2 border-current" />
            </button>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="menu-dialog glass p-0 text-ink"
        aria-label="Menu do site"
        onClick={(event) => {
          // Clique no fundo escurecido: o alvo é o próprio <dialog>.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="p-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-semibold">
              <BrandMark className="size-6" />
              {site.name}
            </span>
            <button
              type="button"
              onClick={close}
              className="flex size-11 items-center justify-center rounded-full bg-white"
              aria-label="Fechar menu"
              autoFocus
            >
              <FaXmark aria-hidden="true" className="size-5" />
            </button>
          </div>

          <nav aria-label="Páginas" className="mt-4">
            <ul>
              {navigation.map((item) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-12 items-center justify-between rounded-2xl px-4 text-xl font-semibold tracking-tight hover:bg-white",
                        active && "bg-violet text-white hover:bg-violet"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-4 grid gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
              onClick={close}
            >
              <FaWhatsapp aria-hidden="true" className="size-5" />
              Iniciar conversa
            </a>
            <div className="grid grid-cols-2 gap-2">
              <a href={mailtoLink("Projeto com a Zansk Tech")} className="btn btn-glass text-sm">
                <FaEnvelope aria-hidden="true" />
                E-mail
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-glass text-sm"
              >
                <FaLinkedinIn aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
