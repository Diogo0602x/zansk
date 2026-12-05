import type { ReactNode } from "react";
import { FaArrowRight, FaLayerGroup, FaWhatsapp } from "react-icons/fa6";
import { DEFAULT_MESSAGE, whatsappLink } from "@/constants/contact";
import { cn } from "@/lib/utils";

interface WhatsAppLinkProps {
  readonly children?: ReactNode;
  readonly message?: string;
  readonly className?: string;
}

export function WhatsAppLink({
  children = "Iniciar conversa",
  message = DEFAULT_MESSAGE,
  className = "btn btn-primary",
}: WhatsAppLinkProps) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={className}>
      <FaWhatsapp aria-hidden="true" className="size-[1.2em] shrink-0" />
      {children}
      <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
    </a>
  );
}

export function ArrowIcon({ className }: { readonly className?: string }) {
  return <FaArrowRight aria-hidden="true" className={cn("size-[0.85em] shrink-0", className)} />;
}

export function CasesIcon() {
  return <FaLayerGroup aria-hidden="true" className="size-[1.1em] shrink-0" />;
}
