import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import type { ReactNode } from 'react';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/shared/SectionHeading';
import SpotlightCard from '@/components/shared/SpotlightCard';
import { FlowRow } from '@/components/work/Flow';
import { AgentGraph, RagLoop } from '@/components/work/Previews';
import { projects, repositories, type Project } from '@/data/profile';
import { useOverlay } from '@/hooks/useOverlay';

const [flagship, ...others] = projects;
const previews: Record<string, ReactNode> = {
  'talent-intelligence': <AgentGraph />,
  'job-prep': <RagLoop />,
};

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="tag">{t}</li>
      ))}
    </ul>
  );
}

function OpenButton({ project, primary }: { project: Project; primary?: boolean }) {
  const { openProject } = useOverlay();
  return (
    <button
      type="button"
      onClick={() => openProject(project.slug)}
      className={primary ? 'btn-primary' : 'btn-glass'}
      aria-label={`Read case study: ${project.title}`}
    >
      Read case study <ArrowRight size={17} aria-hidden />
    </button>
  );
}

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="page">
        <SectionHeading
          id="work-title"
          title="Selected work"
          intro="One system in production today and two agentic applications. Each case study covers the problem, the design and the outcome."
        />

        <Reveal>
          <SpotlightCard className="edge-flow p-5 sm:p-10">
            <p className="text-[0.9375rem] text-accent">{flagship.kind}</p>
            <div className="mt-3 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              <h3 className="text-3xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-[2.75rem]">{flagship.title}</h3>
              <p className="text-lg leading-relaxed text-soft">{flagship.summary}</p>
            </div>
            <div className="my-8 sm:my-10">
              <FlowRow steps={flagship.flow} />
            </div>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <Tags items={flagship.stack} />
              <div className="shrink-0">
                <OpenButton project={flagship} primary />
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {others.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1} className="h-full">
              <SpotlightCard tilt={4} className="flex h-full flex-col p-5 sm:p-8">
                <div className="mb-7 rounded-2xl border border-white/10 bg-[hsl(224_40%_7%/0.6)] p-3 sm:p-5">{previews[p.slug]}</div>
                <p className="text-[0.9375rem] text-accent">{p.kind}</p>
                <h3 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.025em]">{p.title}</h3>
                <p className="mb-6 mt-3 leading-relaxed text-soft">{p.summary}</p>
                <div className="mt-auto space-y-6">
                  <Tags items={p.stack} />
                  <div className="flex flex-wrap gap-2">
                    <OpenButton project={p} />
                    {p.repo && (
                      <a href={p.repo.href} target="_blank" rel="noreferrer" className="icon-btn" aria-label={p.repo.label}>
                        <Github size={18} aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <h3 className="mb-4 text-xl font-medium tracking-[-0.02em]">More on GitHub</h3>
          <ul className="divide-y divide-white/10 border-y">
            {repositories.map((r) => (
              <li key={r.name}>
                <a href={r.href} target="_blank" rel="noreferrer" className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[17rem_1fr_auto]">
                  <span className="font-medium transition group-hover:text-accent">{r.name}</span>
                  <span className="text-muted">
                    {r.description}
                    <span className="mt-1 block text-sm text-soft">{r.stack}</span>
                  </span>
                  <ArrowUpRight size={20} aria-hidden className="hidden text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:block" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
