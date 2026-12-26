import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/shared/SectionHeading';
import { experience, type Role } from '@/data/profile';
import { useOverlay } from '@/hooks/useOverlay';
import { cn } from '@/lib/utils';

function Entry({ role }: { role: Role }) {
  const { openProject } = useOverlay();
  const multi = role.groups.length > 1;
  return (
    <li className="relative pl-8 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10 lg:pl-12">
      <span
        aria-hidden
        className={cn(
          'absolute left-0 top-2 h-[15px] w-[15px] rounded-full border-2',
          multi ? 'border-accent bg-primary shadow-[0_0_18px_2px_hsl(var(--primary)/.8)]' : 'border-white/40 bg-background',
        )}
      />
      <div className="mb-4 lg:mb-0">
        {role.period && <p className="font-medium">{role.period}</p>}
        <p className={role.period ? 'text-[0.9375rem] text-muted' : 'font-medium'}>{role.type}</p>
      </div>
      <Reveal>
        <h3 className="text-2xl font-medium leading-tight tracking-[-0.025em]">{role.title}</h3>
        <p className="mt-1 text-accent">
          {role.company}
          {role.location && `, ${role.location}`}
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{role.lead}</p>
        <div className={cn('mt-5', multi && 'glass grid gap-8 p-5 sm:p-7 md:grid-cols-3 md:gap-7')}>
          {role.groups.map((g, i) => (
            <div key={g.heading ?? i}>
              {g.heading && <h4 className="mb-3 font-medium">{g.heading}</h4>}
              <ul className={cn('text-muted', multi ? 'space-y-3 text-[0.9375rem] leading-relaxed' : 'max-w-3xl space-y-2 leading-relaxed')}>
                {g.points.map((p) => (
                  <li key={p} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:h-1 before:w-1 before:rounded-full before:bg-accent/70">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {role.caseStudy && (
          <button type="button" onClick={() => openProject(role.caseStudy!)} className="btn-glass mt-5">
            Pipeline case study <ArrowRight size={17} aria-hidden />
          </button>
        )}
      </Reveal>
    </li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 65%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="page">
        <SectionHeading
          id="experience-title"
          title="Experience"
          intro="A full-time GenAI role, preceded by 12 months of internships in agentic AI, computer vision and data engineering."
        />
        <ol ref={ref} className="relative space-y-14">
          <span aria-hidden className="absolute bottom-0 left-[7px] top-3 w-px bg-white/15" />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="absolute bottom-0 left-[7px] top-3 !mt-0 w-px origin-top bg-gradient-to-b from-accent to-violet"
          />
          {experience.map((r) => (
            <Entry key={r.id} role={r} />
          ))}
        </ol>
      </div>
    </section>
  );
}
