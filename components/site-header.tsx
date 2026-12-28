import Link from 'next/link';
import { FaGithub } from 'react-icons/fa6';
import { Logo } from '@/components/logo';
import { MainNav, MobileNav } from '@/components/site-nav';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="header-line sticky top-0 z-20 border-b border-transparent bg-background/90 backdrop-blur-md">
      <div className="wrap relative flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-9">
          <Link href="/" className="flex min-h-11 items-center gap-[9px] text-[19px] font-semibold tracking-[-0.03em]">
            <Logo />
            RaadKit
          </Link>
          <MainNav />
        </div>
        <div className="flex items-center gap-1.5">
          <a href={site.repo} aria-label="RaadKit on GitHub" className="hidden size-11 items-center justify-center rounded-[10px] text-soft hover:bg-surface hover:text-foreground md:flex">
            <FaGithub aria-hidden="true" size={21} />
          </a>
          <ThemeToggle />
          <Button asChild variant="secondary" size="sm">
            <Link href="/#install">Install</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
