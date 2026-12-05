import { Reveal } from "@/components/motion";
import { processSteps } from "@/constants/content";

export function ProcessSteps() {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, index) => (
        <li key={step.title}>
          <Reveal className="glass h-full rounded-[1.5rem] p-5">
            <span className="flex size-10 items-center justify-center rounded-full bg-violet font-semibold text-white">
              {index + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
