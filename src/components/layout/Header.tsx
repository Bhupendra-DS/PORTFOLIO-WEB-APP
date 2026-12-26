import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'framer-motion';
import { FileText, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile, sections } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useOverlay } from '@/hooks/useOverlay';
import { cn } from '@/lib/utils';

const ids = sections.map((s) => s.id);

export default function Header() {
  const active = useActiveSection(ids);
  const { openResume } = useOverlay();
  const [menuOpen, setMenuOpen] = useState(false);
  const target = useRef<string | null>(null);

  // The menu only exists below the md breakpoint, so close it if the window grows.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const close = () => mq.matches && setMenuOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, []);

  const pick = (id: string) => {
    target.current = id;
    setMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-5">
      <nav
        aria-label="Main"
        className="glass glass-blur mx-auto flex h-14 max-w-4xl items-center justify-between !rounded-full pl-2 pr-1.5"
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-full py-1 pr-3" aria-label={`${profile.name}, back to top`}>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-[#6d55e8] text-sm font-semibold text-white">
            {profile.initials}
          </span>
          <span className="hidden whitespace-nowrap text-[0.9375rem] font-medium min-[380px]:block md:hidden lg:block">{profile.name}</span>
        </a>

        <ul className="hidden items-center md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? 'location' : undefined}
                className={cn(
                  'relative block rounded-full px-3.5 py-2 text-sm transition-colors',
                  active === s.id ? 'text-white' : 'text-muted hover:text-white',
                )}
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button type="button" onClick={openResume} className="btn-primary px-4 text-sm">
            <FileText size={16} aria-hidden /> Resume
          </button>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger className="icon-btn md:hidden" aria-label="Open menu">
              <Menu size={18} aria-hidden />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="modal-overlay md:hidden" />
              <Dialog.Content
                aria-describedby={undefined}
                onCloseAutoFocus={(e) => {
                  if (!target.current) return;
                  // Scroll once the dialog has released its scroll lock.
                  e.preventDefault();
                  window.location.hash = target.current;
                  target.current = null;
                }}
                className="modal-panel glass glass-blur fixed inset-x-3 top-3 z-50 p-2 md:hidden"
              >
                <div className="flex items-center justify-between pl-4">
                  <Dialog.Title className="text-[0.9375rem] font-medium">Menu</Dialog.Title>
                  <Dialog.Close className="icon-btn" aria-label="Close menu">
                    <X size={18} aria-hidden />
                  </Dialog.Close>
                </div>
                <ul className="py-3">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          pick(s.id);
                        }}
                        className={cn(
                          'block rounded-2xl px-4 py-3 text-2xl font-medium tracking-tight',
                          active === s.id ? 'bg-white/10 text-white' : 'text-soft',
                        )}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2 border-t p-3">
                  <a href={`mailto:${profile.email}`} className="btn-glass flex-1">
                    <Mail size={17} aria-hidden /> Email
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-btn" aria-label="LinkedIn">
                    <Linkedin size={18} aria-hidden />
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="icon-btn" aria-label="GitHub">
                    <Github size={18} aria-hidden />
                  </a>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </header>
  );
}
