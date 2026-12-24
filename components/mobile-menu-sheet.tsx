'use client';

import { clsx } from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaGithub } from 'react-icons/fa6';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle } from '@/components/ui/sheet';
import { isCurrentPage, mainNav } from '@/lib/navigation';
import { site } from '@/lib/site';

type Props = { open: boolean; onOpenChange: (open: boolean) => void; onClosed: () => void };

const links = [{ href: '/', label: 'Home' }, ...mainNav];

export default function MobileMenuSheet({ open, onOpenChange, onClosed }: Props) {
  const pathname = usePathname();
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onClosed();
        }}
      >
        <div className="-mt-1.5 -mr-1.5 flex items-center justify-between">
          <SheetTitle className="flex items-center gap-[9px] text-[19px] tracking-[-0.03em]">
            <Logo />
            RaadKit
          </SheetTitle>
          <SheetClose aria-label="Close menu" className="flex size-11 items-center justify-center rounded-[10px] bg-surface">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M3.5 3.5l11 11M14.5 3.5l-11 11" />
            </svg>
          </SheetClose>
        </div>

        <nav aria-label="Main" className="my-auto flex flex-col py-8">
          {links.map(({ href, label }) => {
            const current = isCurrentPage(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={current ? 'page' : undefined}
                className={clsx(
                  'flex min-h-16 items-center justify-between text-[38px] leading-none font-semibold tracking-[-0.045em]',
                  current ? 'text-foreground' : 'text-muted',
                )}
              >
                {label}
                {current && <span aria-hidden="true" className="size-3 rounded-full bg-foreground" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-2.5">
          <Button asChild>
            <Link href="/#install" onClick={close}>
              Install RaadKit
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <a href={site.repo}>
              <FaGithub aria-hidden="true" size={19} className="mr-2.5" />
              Source code
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
