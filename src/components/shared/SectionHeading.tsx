import Reveal from './Reveal';

export default function SectionHeading({ title, intro, id }: { title: string; intro?: string; id: string }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <h2 id={id} className="max-w-3xl text-[2rem] font-medium leading-[1.1] tracking-[-0.03em] sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
    </Reveal>
  );
}
