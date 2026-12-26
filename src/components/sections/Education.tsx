import Reveal from '@/components/shared/Reveal';
import SectionHeading from '@/components/shared/SectionHeading';
import { certifications, education } from '@/data/profile';

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="page">
        <SectionHeading id="education-title" title="Education and certifications" />
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.1} className="h-full">
              <div className="glass flex h-full flex-col p-6 sm:p-8">
                <p className="text-accent">{e.period}</p>
                <h3 className="mb-6 mt-3 text-2xl font-medium leading-tight tracking-[-0.025em]">{e.title}</h3>
                <p className="mt-auto text-soft">{e.place}</p>
                {e.detail && <p className="text-muted">{e.detail}</p>}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12">
          <h3 className="mb-4 text-xl font-medium tracking-[-0.02em]">Certifications</h3>
          <ul className="divide-y divide-white/10 border-y">
            {certifications.map((c) => (
              <li key={c.title} className="grid gap-x-8 py-4 md:grid-cols-[1fr_16rem_12rem]">
                <span className="font-medium">{c.title}</span>
                <span className="text-soft">{c.issuer}</span>
                <span className="text-muted md:text-right">{c.period}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
