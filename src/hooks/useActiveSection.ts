import { useEffect, useState } from 'react';

/** Returns the id of the section currently crossing the upper part of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join(',');

  useEffect(() => {
    const visible = new Set<string>();
    const list = key.split(',');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        setActive(list.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    list.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);

  return active;
}
