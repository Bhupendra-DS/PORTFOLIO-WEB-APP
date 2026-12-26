import { useEffect, useRef, useState } from 'react';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/shared/SectionHeading';
import { alsoFamiliar, skillGroups, workItems, type Skill, type WorkId } from '@/data/profile';
import { cn } from '@/lib/utils';

type Selection = { type: 'work'; id: WorkId } | { type: 'skill'; id: string };

const allSkills = skillGroups.flatMap((g) => g.skills);
const labelOf = (id: WorkId) => workItems.find((w) => w.id === id)!.label;

function connections(sel: Selection): [string, WorkId][] {
  if (sel.type === 'work') return allSkills.filter((k) => k.usedIn.includes(sel.id)).map((k) => [k.name, sel.id]);
  return (allSkills.find((k) => k.name === sel.id)?.usedIn ?? []).map((w) => [sel.id, w]);
}

export default function Skills() {
  const [pinned, setPinned] = useState<Selection>({ type: 'work', id: 'sagility' });
  const [hovered, setHovered] = useState<Selection | null>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const map = useRef<HTMLDivElement>(null);
  const active = hovered ?? pinned;
  const links = connections(active);
  const litSkills = new Set(links.map(([k]) => k));
  const litWork = new Set(links.map(([, w]) => w));

  // Draw a curve from each lit skill to the work it was used in (wide layout only).
  useEffect(() => {
    const root = map.current;
    if (!root) return;
    const measure = () => {
      if (!window.matchMedia('(min-width: 1024px)').matches) return setPaths([]);
      const base = root.getBoundingClientRect();
      setPaths(
        connections(active).flatMap(([skill, work]) => {
          const a = root.querySelector(`[data-skill="${CSS.escape(skill)}"]`)?.getBoundingClientRect();
          const b = root.querySelector(`[data-work="${work}"]`)?.getBoundingClientRect();
          if (!a || !b) return [];
          const x1 = a.right - base.left;
          const y1 = a.top + a.height / 2 - base.top;
          const x2 = b.left - base.left;
          const y2 = b.top + b.height / 2 - base.top;
          const bend = Math.max(60, (x2 - x1) * 0.55);
          return [`M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`];
        }),
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [active]);

  const bind = (sel: Selection) => ({
    onClick: () => {
      setPinned(sel);
      setHovered(null);
    },
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === 'mouse' && setHovered(sel),
    onPointerLeave: () => setHovered(null),
    'aria-pressed': pinned.type === sel.type && pinned.id === sel.id,
  });

  const chip = (skill: Skill) => {
    const lit = litSkills.has(skill.name);
    const base = 'rounded-full border px-3 text-[0.875rem] transition-colors duration-200';
    if (!skill.usedIn.length) {
      return (
        <span className={cn(base, 'relative z-[1] inline-flex min-h-[2.125rem] items-center border-transparent bg-[hsl(224_24%_10%)] text-muted')}>
          {skill.name}
        </span>
      );
    }
    return (
      <button
        type="button"
        data-skill={skill.name}
        {...bind({ type: 'skill', id: skill.name })}
        className={cn(
          base,
          'relative z-[1] min-h-[2.125rem]',
          lit
            ? 'border-accent/70 bg-[hsl(223_60%_24%)] text-white'
            : 'border-white/20 bg-[hsl(224_24%_13%)] text-soft hover:border-white/40 hover:text-white',
        )}
      >
        {skill.name}
      </button>
    );
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="page">
        <SectionHeading
          id="skills-title"
          title="Skills, and where I used them"
          intro="Choose a project or role to see what went into it, or an outlined skill to see where it was applied."
        />

        <Reveal>
          <div ref={map} className="relative lg:grid lg:grid-cols-[1fr_15.5rem] lg:gap-24">
            <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
              {paths.map((d) => (
                <path key={d} d={d} fill="none" stroke="hsl(219 100% 75%)" strokeOpacity="0.3" strokeWidth="1.25" />
              ))}
            </svg>

            <ul
              aria-label="Projects and roles"
              className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:order-2 lg:mx-0 lg:mb-0 lg:flex-col lg:justify-between lg:overflow-visible lg:p-0"
            >
              {workItems.map((w) => {
                const lit = litWork.has(w.id);
                return (
                  <li key={w.id} className="shrink-0">
                    <button
                      type="button"
                      data-work={w.id}
                      {...bind({ type: 'work', id: w.id })}
                      className={cn(
                        'relative z-[1] min-h-[2.75rem] w-full rounded-full border px-4 text-left transition-colors duration-200 lg:rounded-2xl lg:py-3',
                        lit ? 'border-accent/70 bg-[hsl(223_60%_24%)]' : 'border-white/15 bg-[hsl(224_24%_12%)] hover:border-white/35',
                      )}
                    >
                      <span className="block whitespace-nowrap text-[0.9375rem] font-medium">
                        <span className="lg:hidden">{w.short}</span>
                        <span className="hidden lg:inline">{w.label}</span>
                      </span>
                      <span className={cn('hidden text-sm lg:block', lit ? 'text-soft' : 'text-muted')}>{w.kind}</span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="gap-x-10 sm:columns-2">
              {skillGroups.map((g) => {
                const picked = pinned.type === 'skill' ? g.skills.find((k) => k.name === pinned.id) : undefined;
                return (
                  <div key={g.title} className="mb-9 break-inside-avoid">
                    <h3 className="relative z-[1] mb-3 font-medium">{g.title}</h3>
                    <ul className="flex flex-wrap gap-2">
                      {g.skills.map((k) => (
                        <li key={k.name}>{chip(k)}</li>
                      ))}
                    </ul>
                    {picked && (
                      <p role="status" className="mt-3 text-sm text-accent lg:sr-only">
                        {picked.name}: used in {picked.usedIn.map(labelOf).join(', ')}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-4 max-w-3xl border-t pt-6 leading-relaxed text-muted">
            <span className="text-foreground">Also familiar with</span> {alsoFamiliar.familiar}. Working knowledge of{' '}
            {alsoFamiliar.working}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
