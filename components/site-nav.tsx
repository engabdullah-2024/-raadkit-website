'use client';

import { clsx } from 'clsx';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { isCurrentPage, mainNav } from '@/lib/navigation';

export function MainNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden items-center gap-1 text-base md:flex">
      {mainNav.map(({ href, label }) => {
        const current = isCurrentPage(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? 'page' : undefined}
            className={clsx('flex min-h-10 items-center rounded-[10px] px-3.5 hover:text-foreground', current ? 'bg-surface font-medium text-foreground' : 'text-muted')}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

const loadSheet = () => import('@/components/mobile-menu-sheet');
const MobileMenuSheet = dynamic(loadSheet, { ssr: false });

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [wanted, setWanted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Only small screens download the menu. It is ready before the first tap.
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 767px)');
    const update = () => {
      if (phone.matches) loadSheet().catch(() => {});
      else setOpen(false);
    };
    update();
    phone.addEventListener('change', update);
    return () => phone.removeEventListener('change', update);
  }, []);

  return (
    <div className="md:hidden">
      <button
        ref={button}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label="Open menu"
        onClick={() => {
          setWanted(true);
          setOpen(true);
        }}
        className="flex size-11 items-center justify-center rounded-[10px] bg-surface"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M3 7h14M3 13h14" />
        </svg>
      </button>
      {wanted && (
        <MobileMenuSheet open={open} onOpenChange={setOpen} onClosed={() => button.current?.focus({ preventScroll: true })} />
      )}
    </div>
  );
}
