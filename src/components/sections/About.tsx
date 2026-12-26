import Reveal from '@/components/shared/Reveal';
import { principles } from '@/data/profile';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="page">
        <Reveal>
          <h2 id="about-title" className="mb-6 text-lg text-accent">
            About me
          </h2>
          <p className="max-w-5xl text-[1.75rem] font-medium leading-[1.22] tracking-[-0.025em] sm:text-[2.75rem] sm:leading-[1.15]">
            I turn slow, manual review into AI systems that people can check and trust.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <Reveal className="space-y-5 text-lg leading-relaxed text-soft">
            <p>
              I studied computer science in Jaipur, then moved into data science and applied AI in Bangalore. Along the way I
              interned in data engineering, computer vision and agentic AI.
            </p>
            <p>
              Those strands meet in my current work at Sagility, where I look after an LLM pipeline end to end: prompts and
              orchestration, message queues, containers and the reports that operations teams read.
            </p>
            <p>I’m looking for generative AI and LLM engineering roles, especially work on agents, retrieval and evaluation.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="mb-5 text-xl font-medium tracking-[-0.02em]">How I work</h3>
            <dl className="glass grid sm:grid-cols-2">
              {principles.map((p, i) => (
                <div
                  key={p.title}
                  className={['p-6', i > 0 && 'border-t', i === 1 && 'sm:border-t-0', i % 2 === 1 && 'sm:border-l'].filter(Boolean).join(' ')}
                >
                  <dt className="text-lg font-medium">{p.title}</dt>
                  <dd className="mt-2 leading-relaxed text-muted">{p.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
