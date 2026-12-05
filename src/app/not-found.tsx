import type { Metadata } from "next";
import Link from "next/link";
import { CasesIcon } from "@/components/ui/Actions";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <div className="pb-24">
      <PageHeader
        eyebrow="Erro 404"
        title="Página não encontrada"
        text="A página que você está procurando não existe ou foi movida."
      >
        <Link href="/" className="btn btn-primary">
          Voltar ao início
        </Link>
        <Link href="/cases" className="btn btn-glass">
          <CasesIcon />
          Ver cases
        </Link>
      </PageHeader>
    </div>
  );
}
