import Link from "next/link";
import { FaEnvelope, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { contactInfo, mailtoLink, whatsappLink } from "@/constants/contact";
import { cases } from "@/constants/cases";
import { navigation, site } from "@/constants/site";
import { BrandMark } from "@/components/ui/BrandMark";

const linkClass = "inline-flex min-h-11 items-center gap-2 text-ink-soft hover:text-ink";

export function Footer() {
  return (
    <footer className="site-footer glass mt-auto rounded-t-[2.25rem]">
      <div className="rise-list shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-3 text-xl font-semibold">
            <BrandMark className="size-12 text-silver" />
            {site.name}
          </p>
          <p className="mt-4 max-w-xs text-ink-soft">{site.headline}.</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="mb-2 text-sm font-semibold">Páginas</h2>
          <ul className="grid grid-cols-2 gap-x-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-2 text-sm font-semibold">Cases</h2>
          <ul>
            {cases.map((item) => (
              <li key={item.slug}>
                <Link href={`/cases/${item.slug}`} className={linkClass}>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-2 text-sm font-semibold">Contato</h2>
          <ul>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <FaWhatsapp aria-hidden="true" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={mailtoLink("Projeto com a Zansk Tech")} className={linkClass}>
                <FaEnvelope aria-hidden="true" />
                {contactInfo.email}
              </a>
            </li>
            <li>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <FaLinkedinIn aria-hidden="true" />
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="shell border-t border-ink/10 py-6 text-sm text-ink-soft">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </p>
    </footer>
  );
}
