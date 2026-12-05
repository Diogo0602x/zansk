import Link from "next/link";
import { CasesIcon, WhatsAppLink } from "@/components/ui/Actions";

/** Ação principal sempre à mão no celular. */
export function ActionBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="glass pointer-events-auto flex gap-2 rounded-full bg-white/80 p-1.5">
        <WhatsAppLink className="btn btn-primary flex-1" />
        <Link href="/cases" className="btn btn-glass px-5">
          <CasesIcon />
          Cases
        </Link>
      </div>
    </div>
  );
}
