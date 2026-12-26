import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import Magnetic from '@/components/shared/Magnetic';
import Reveal from '@/components/shared/Reveal';
import SpotlightCard from '@/components/shared/SpotlightCard';
import { profile } from '@/data/profile';
import { useOverlay } from '@/hooks/useOverlay';

const row = 'group flex w-full items-center gap-4 py-4 text-left transition hover:text-accent';

export default function Contact() {
  const { openResume } = useOverlay();
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');

  useEffect(() => {
    if (copy === 'idle') return;
    const t = setTimeout(() => setCopy('idle'), 2500);
    return () => clearTimeout(t);
  }, [copy]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="page">
        <Reveal>
          <SpotlightCard className="edge-flow grid gap-10 p-6 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:p-16">
            <div>
              <h2 id="contact-title" className="text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-6xl">
                Hiring for GenAI or LLM work?
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-soft">
                I’m based in Bangalore and open to on-site, hybrid and remote roles across India, with a notice period of 15
                days or less.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic className="w-full sm:w-auto">
                  <a href={`mailto:${profile.email}`} className="btn-primary w-full px-6">
                    <Mail size={17} aria-hidden /> Email me
                  </a>
                </Magnetic>
                <button type="button" onClick={copyEmail} className="btn-glass w-full sm:w-auto">
                  {copy === 'done' ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
                  <span aria-live="polite">
                    {copy === 'done' ? 'Email copied' : copy === 'failed' ? 'Couldn’t copy' : 'Copy email'}
                  </span>
                </button>
              </div>
              <p className="mt-4 break-all text-soft">{profile.email}</p>
            </div>

            <ul className="divide-y divide-white/10 self-end border-y">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className={row}>
                  <Linkedin size={20} aria-hidden className="text-accent" /> <span className="flex-1">LinkedIn</span>
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className={row}>
                  <Github size={20} aria-hidden className="text-accent" /> <span className="flex-1">GitHub</span>
                  <ArrowUpRight size={18} aria-hidden />
                </a>
              </li>
              <li>
                <button type="button" onClick={openResume} className={row}>
                  <FileText size={20} aria-hidden className="text-accent" /> <span className="flex-1">Resume</span>
                  <ArrowUpRight size={18} aria-hidden />
                </button>
              </li>
            </ul>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
