import type { FlowStep } from '@/data/profile';

/** A pipeline drawn left to right on wide screens and top to bottom on narrow ones. */
export function FlowRow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {steps.map((step, i) => (
        <li key={step.label} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
          <div className="flex-1 rounded-2xl border border-white/10 bg-[hsl(224_40%_8%/0.65)] px-4 py-3 lg:flex lg:min-h-[6.75rem] lg:flex-col lg:justify-center lg:px-3.5">
            <p className="text-[0.9375rem] font-medium leading-tight">{step.label}</p>
            <p className="mt-1 text-[0.8125rem] leading-snug text-muted">{step.note}</p>
          </div>
          {i < steps.length - 1 && (
            <span aria-hidden className="relative ml-7 h-4 w-px bg-accent/40 lg:ml-0 lg:h-px lg:w-5 lg:shrink-0">
              <span
                className="packet absolute -top-[3px] hidden h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_10px_2px_hsl(var(--accent)/.7)] lg:block"
                style={{ animationDelay: `${i * 0.42}s` }}
              />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

/** The same steps as a numbered rail, used inside case studies. */
export function FlowRail({ steps }: { steps: FlowStep[] }) {
  return (
    <ol>
      {steps.map((step, i) => (
        <li key={step.label} className="relative flex gap-4 pb-5 last:pb-0">
          {i < steps.length - 1 && <span aria-hidden className="absolute bottom-0 left-[1.0625rem] top-9 w-px bg-accent/35" />}
          <span className="grid h-[2.125rem] w-[2.125rem] shrink-0 place-items-center rounded-full border border-accent/40 bg-primary/15 text-sm tabular-nums text-accent">
            {i + 1}
          </span>
          <div className="pt-1">
            <p className="font-medium leading-snug">{step.label}</p>
            <p className="text-[0.9375rem] text-muted">{step.note}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
