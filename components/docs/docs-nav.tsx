'use client';

import { clsx } from 'clsx';
import { AnchorProvider, useActiveAnchor, type TOCItemType } from 'fumadocs-core/toc';

function Links({ items }: { items: TOCItemType[] }) {
  const active = useActiveAnchor() ?? items[0]?.url.slice(1);
  return (
    <nav aria-label="On this page" className="-ml-3.5 max-w-[250px] flex-[1_1_210px] text-base md:sticky md:top-[100px]">
      {items.map(({ url, title }) => {
        const current = url === `#${active}`;
        return (
          <a
            key={url}
            href={url}
            aria-current={current ? 'location' : undefined}
            className={clsx('flex min-h-10 items-center rounded-[10px] px-3.5', current ? 'bg-surface font-medium' : 'text-muted hover:text-foreground')}
          >
            {title}
          </a>
        );
      })}
    </nav>
  );
}

export function DocsNav({ items }: { items: TOCItemType[] }) {
  return (
    <AnchorProvider toc={items} single>
      <Links items={items} />
    </AnchorProvider>
  );
}
