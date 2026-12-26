import { ArrowRight, Check, Github } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Modal from '@/components/shared/Modal';
import { projects, type Comparison, type Project } from '@/data/profile';
import { useOverlay } from '@/hooks/useOverlay';
import { FlowRail } from './Flow';

function Bar({ caption, text, share, strong }: { caption: string; text: string; share: number; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[3.25rem_1fr] items-center gap-3">
      <span className="text-sm text-muted">{caption}</span>
      <div>
        <p className={strong ? 'font-medium' : 'text-soft'}>{text}</p>
        <div className="mt-1 h-2 rounded-full bg-white/[0.07]">
          <div
            className={`h-full rounded-full ${strong ? 'bg-gradient-to-r from-primary to-accent' : 'bg-white/30'}`}
            style={{ width: `${share * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function BeforeAfter({ c }: { c: Comparison }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <h4 className="font-medium">{c.label}</h4>
      <p className="mb-4 text-sm text-muted">{c.better === 'higher' ? 'Higher is better' : 'Lower is better'}</p>
      <div className="space-y-3">
        <Bar caption="Before" text={c.before.text} share={c.before.value / c.max} />
        <Bar caption="After" text={c.after.text} share={c.after.value / c.max} strong />
      </div>
    </div>
  );
}

const heading = 'mb-3 text-xl font-medium tracking-[-0.02em]';

function Body({ project }: { project: Project }) {
  const { openProject } = useOverlay();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article className="space-y-12 px-5 py-8 sm:px-10 sm:py-12">
      <div>
        <h2 className="max-w-2xl text-3xl font-medium leading-[1.1] tracking-[-0.03em] sm:text-[2.75rem]">{project.title}</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">{project.summary}</p>
        {project.repo && (
          <a href={project.repo.href} target="_blank" rel="noreferrer" className="btn-glass mt-6">
            <Github size={17} aria-hidden /> {project.repo.label}
          </a>
        )}
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <section>
          <h3 className={heading}>Problem</h3>
          <p className="leading-relaxed text-soft">{project.problem}</p>
        </section>
        <section>
          <h3 className={heading}>Solution</h3>
          <p className="leading-relaxed text-soft">{project.solution}</p>
        </section>
      </div>

      <section>
        <h3 className={heading}>Results</h3>
        {project.comparisons && (
          <div className="mb-5 grid gap-4 sm:grid-cols-2">
            {project.comparisons.map((c) => (
              <BeforeAfter key={c.label} c={c} />
            ))}
          </div>
        )}
        <ul className="space-y-2">
          {project.outcomes.map((o) => (
            <li key={o} className="flex gap-3 text-soft">
              <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden /> {o}
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-10 sm:grid-cols-[1fr_1.2fr]">
        <section>
          <h3 className={heading}>Architecture</h3>
          <p className="mb-5 text-sm text-muted">Simplified view of the main steps.</p>
          <FlowRail steps={project.flow} />
        </section>
        <section>
          <h3 className={heading}>Key features</h3>
          <dl className="divide-y divide-white/10">
            {project.features.map((f) => (
              <div key={f.title} className="py-4 first:pt-0">
                <dt className="font-medium">{f.title}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{f.body}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section>
        <h3 className={heading}>Technologies</h3>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
        </ul>
        {project.note && <p className="mt-5 max-w-xl text-[0.9375rem] text-muted">{project.note}</p>}
      </section>

      <button
        type="button"
        onClick={() => openProject(next.slug)}
        className="group flex w-full items-center justify-between gap-4 border-t pt-8 text-left"
      >
        <span>
          <span className="block text-sm text-muted">Next project</span>
          <span className="text-xl font-medium tracking-[-0.02em]">{next.title}</span>
        </span>
        <ArrowRight className="shrink-0 text-accent transition group-hover:translate-x-1" aria-hidden />
      </button>
    </article>
  );
}

export default function CaseStudy() {
  const { project: slug, close } = useOverlay();
  const project = projects.find((p) => p.slug === slug);
  // Keep the last project mounted so the panel does not go blank while it closes.
  const last = useRef(project);
  useEffect(() => {
    if (project) last.current = project;
  }, [project]);
  const shown = project ?? last.current;

  if (!shown) return null;
  return (
    <Modal open={!!project} onClose={close} title={shown.kind} description={shown.period}>
      <Body key={shown.slug} project={shown} />
    </Modal>
  );
}
