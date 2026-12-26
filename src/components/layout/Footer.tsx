import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profile, sections } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="page flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium">{profile.name}</p>
          <p className="text-sm text-muted">{profile.headline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="inline-block py-2 text-sm text-muted transition hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={`mailto:${profile.email}`} className="icon-btn" aria-label="Email">
            <Mail size={18} aria-hidden />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
            <Linkedin size={18} aria-hidden />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
            <Github size={18} aria-hidden />
          </a>
          <a href="#top" className="icon-btn" aria-label="Back to top">
            <ArrowUp size={18} aria-hidden />
          </a>
        </div>
      </div>
      <p className="page pb-8 text-sm text-muted">© {new Date().getFullYear()} {profile.name}</p>
    </footer>
  );
}
