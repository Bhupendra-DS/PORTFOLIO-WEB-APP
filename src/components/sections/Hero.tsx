import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import type { PointerEvent } from 'react';
import Magnetic from '@/components/shared/Magnetic';
import Particles from '@/components/shared/Particles';
import { heroMetrics, profile } from '@/data/profile';
import { cn } from '@/lib/utils';

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
});

// The name and portrait slide without fading, so the largest content paints straight away.
const slide = (delay: number) => ({ ...enter(delay), initial: { y: 24 }, animate: { y: 0 } });

const badges = [
  { label: 'LangGraph', note: 'orchestration', className: '-left-4 -top-[7%] sm:-left-14 sm:top-[14%]', depth: 26, delay: '0s' },
  { label: 'Amazon Bedrock', note: 'LLaMA and Nova', className: '-right-4 -bottom-[14%] sm:bottom-auto sm:-right-16 lg:-right-8 xl:-right-16 sm:top-[33%]', depth: 40, delay: '-2.2s' },
  { label: 'RabbitMQ', note: 'streaming', className: '-right-4 -top-[7%] sm:right-auto sm:-left-20 sm:top-[56%]', depth: 34, delay: '-4.1s' },
];

function Badge({ badge, px, py }: { badge: (typeof badges)[number]; px: MotionValue<number>; py: MotionValue<number> }) {
  const x = useTransform(px, (v) => v * badge.depth);
  const y = useTransform(py, (v) => v * badge.depth);
  return (
    <motion.div style={{ x, y }} className={cn('absolute z-10', badge.className)}>
      <div className="float" style={{ animationDelay: badge.delay }}>
        <div className="glass glass-blur !rounded-2xl px-4 py-2.5">
          <p className="text-sm font-medium leading-tight">{badge.label}</p>
          <p className="text-xs text-soft">{badge.note}</p>
        </div>
      </div>
    </motion.div>
  );
}

function Portrait() {
  const reduced = useReducedMotion();
  const px = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const py = useSpring(useMotionValue(0), { stiffness: 90, damping: 18 });
  const rotateY = useTransform(px, (v) => v * 9);
  const rotateX = useTransform(py, (v) => v * -9);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div {...slide(0.1)} className="mx-auto w-full max-w-[17rem] sm:max-w-[21rem] lg:mr-8">
      <div
        onPointerMove={onMove}
        onPointerLeave={() => {
          px.set(0);
          py.set(0);
        }}
        className="relative"
      >
        <svg viewBox="0 0 600 600" aria-hidden className="absolute left-1/2 top-1/2 -z-10 w-[165%] max-w-none -translate-x-1/2 -translate-y-1/2">
          <ellipse cx="300" cy="300" rx="292" ry="205" fill="none" stroke="rgb(150 180 255 / .16)" transform="rotate(-18 300 300)" />
          <ellipse cx="300" cy="300" rx="262" ry="255" fill="none" stroke="rgb(150 180 255 / .5)" className="dash-flow" />
        </svg>
        <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }} className="glass p-2.5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.1rem]">
            <img
              src="/portrait.webp"
              srcSet="/portrait-400.webp 400w, /portrait.webp 680w"
              sizes="(min-width: 640px) 316px, 252px"
              width={680}
              height={850}
              alt="Portrait of Bhupendra Singh, smiling"
              className="h-full w-full object-cover [filter:saturate(.75)_contrast(1.04)]"
              {...{ fetchpriority: 'high' }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_52%_42%,transparent_45%,hsl(224_45%_9%/.72)_100%)]" />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[hsl(224_45%_7%)] to-transparent" />
            <div className="absolute inset-x-5 bottom-4">
              <p className="font-medium">{profile.role}</p>
              <p className="flex items-center gap-1.5 text-sm text-soft">
                {profile.company}
                <MapPin size={14} aria-hidden className="ml-1.5" /> {profile.location}
              </p>
            </div>
          </div>
        </motion.div>
        {badges.map((b) => (
          <Badge key={b.label} badge={b} px={px} py={py} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="relative overflow-x-clip pb-12 pt-28 sm:pt-36">
      <Particles />
      <div className="page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <motion.h1
              id="hero-name"
              {...slide(0)}
              className="text-[clamp(2.9rem,8.2vw,6rem)] font-medium leading-[0.95] tracking-[-0.045em]"
            >
              Bhupendra <span className="block">Singh</span>
            </motion.h1>
            <motion.p {...enter(0.08)} className="mt-6 text-2xl font-medium tracking-[-0.02em] text-accent sm:text-[1.75rem]">
              {profile.headline}
            </motion.p>
            <motion.p {...enter(0.16)} className="mt-4 max-w-xl text-lg leading-relaxed text-soft">
              I built and own a production LLM pipeline for healthcare contact centers at Sagility. My work spans agentic AI,
              RAG and NLP, from the first prompt to the deployment on a client’s servers.
            </motion.p>

            <motion.div {...enter(0.24)} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic className="w-full sm:w-auto">
                <a href="#work" className="btn-primary w-full px-6">
                  View projects <ArrowDown size={17} aria-hidden />
                </a>
              </Magnetic>
              <a href={profile.resumePdf} download={profile.resumeFileName} className="btn-glass flex-1 sm:flex-none">
                <Download size={17} aria-hidden /> Download resume
              </a>
              <a href="#contact" className="btn-glass flex-1 sm:flex-none">
                Contact
              </a>
            </motion.div>

            <motion.div {...enter(0.32)} className="mt-8 flex items-center gap-4">
              <div className="flex gap-2">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                  <Linkedin size={18} aria-hidden />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                  <Github size={18} aria-hidden />
                </a>
                <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
                  <Mail size={18} aria-hidden />
                </a>
              </div>
              <p className="text-sm leading-snug text-muted">
                Open to on-site, hybrid and remote roles across India. Notice period 15 days or less.
              </p>
            </motion.div>
          </div>
          <Portrait />
        </div>

        <motion.dl {...enter(0.4)} className="glass mt-16 grid grid-cols-2 lg:grid-cols-4">
          {heroMetrics.map((m, i) => (
            <div
              key={m.label}
              className={cn(
                'flex flex-col-reverse justify-end px-5 py-5 sm:px-7 sm:py-6',
                i % 2 === 1 && 'border-l',
                i > 1 && 'border-t lg:border-t-0',
                i === 2 && 'lg:border-l',
              )}
            >
              <dt className="mt-1 text-sm leading-snug text-soft">
                {m.label}
                <span className="block text-muted">{m.context}</span>
              </dt>
              <dd className="whitespace-nowrap text-[1.7rem] font-medium tracking-[-0.03em] sm:text-4xl">{m.value}</dd>
            </div>
          ))}
        </motion.dl>
        <p className="mt-3 px-1 text-sm text-muted">Results from the transcript pipeline at Sagility.</p>
      </div>
    </section>
  );
}
