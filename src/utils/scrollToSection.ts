import type { MouseEvent } from 'react';

export function navigateToSection(
  e: MouseEvent<HTMLAnchorElement>,
  href: string,
  onAfterNavigate?: () => void
) {
  if (!href.startsWith('#')) return;

  e.preventDefault();
  onAfterNavigate?.();

  if (href === '#top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const targetId = href.slice(1);
  const element = document.getElementById(targetId);
  if (!element) return;

  const isServices = targetId === 'services';
  const offset = isServices && window.innerWidth >= 1024 ? 0 : 84;
  const targetTop = element.getBoundingClientRect().top + window.scrollY - offset;

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: 'smooth',
  });
}
