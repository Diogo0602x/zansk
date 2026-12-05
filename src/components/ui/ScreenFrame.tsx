import Image from "next/image";
import type { Shot } from "@/constants/cases";
import { cn } from "@/lib/utils";

interface ScreenFrameProps {
  readonly shot: Shot;
  readonly caption?: string;
  readonly sizes: string;
  readonly priority?: boolean;
  readonly className?: string;
}

/** Captura real em moldura de vidro, na proporção original. */
export function ScreenFrame({ shot, caption, sizes, priority, className }: ScreenFrameProps) {
  return (
    <figure className={cn("glass frame", className)}>
      <div className="frame-screen">
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          priority={priority}
          quality={85}
          className="h-auto w-full"
        />
      </div>
      {caption ? (
        <figcaption className="px-2 pb-1 pt-3 text-sm font-medium text-ink-soft">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
