import type { ReactNode } from "react";

interface PageHeaderProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly text?: string;
  readonly children?: ReactNode;
}

export function PageHeader({ eyebrow, title, text, children }: PageHeaderProps) {
  return (
    <header className="shell pb-10 pt-32 text-center md:pb-14 md:pt-40">
      <p className="glass mx-auto mb-5 w-fit rounded-full px-4 py-2 text-sm font-semibold text-silver-deep">
        {eyebrow}
      </p>
      <h1 className="display mx-auto max-w-4xl">{title}</h1>
      {text ? <p className="lead mx-auto mt-5 max-w-2xl">{text}</p> : null}
      {children ? (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">{children}</div>
      ) : null}
    </header>
  );
}
