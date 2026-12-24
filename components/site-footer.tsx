import Link from 'next/link';
import { Logo } from '@/components/logo';
import { footerNav } from '@/lib/navigation';
import { site } from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="wrap pt-10 pb-11">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-12 border-t border-line pt-14">
        <div className="max-w-[300px]">
          <Link href="/" className="inline-flex min-h-11 items-center gap-[9px] text-[19px] font-semibold tracking-[-0.03em]">
            <Logo />
            RaadKit
          </Link>
          <p className="mt-2 text-muted">
            <span className="block">Trace the cause.</span> <span className="block">Test the consequences.</span>
          </p>
        </div>
        <div className="grid grow basis-full grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:max-w-[620px] md:basis-0">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="font-medium">{group.title}</p>
              <ul className="mt-2">
                {group.links.map(({ href, label }) => {
                  const className = 'inline-flex min-h-9 items-center text-base text-muted hover:text-foreground';
                  return (
                    <li key={href}>
                      {href.startsWith('/') ? (
                        <Link href={href} className={className}>
                          {label}
                        </Link>
                      ) : (
                        <a href={href} className={className}>
                          {label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="mt-14 flex flex-wrap justify-between gap-x-10 gap-y-2 text-[15px] text-muted">
        <p>
          Made in Mogadishu by{' '}
          <a href={site.author.url} className="link text-foreground">
            {site.author.name}
          </a>
        </p>
        <p>Not connected to Cisco RADKit or other projects with similar names.</p>
      </div>
    </footer>
  );
}
