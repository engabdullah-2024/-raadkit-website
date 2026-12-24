import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Page not found' };

const sizes = [26, 21, 17, 13, 10, 7, 5];

export default function NotFound() {
  return (
    <main className="wrap pt-[clamp(64px,8vw,112px)] pb-[clamp(56px,7vw,96px)] text-center">
      <div aria-hidden="true" className="flex h-[30px] items-center justify-center gap-4">
        {sizes.map((size, i) => (
          <span key={size} className="rounded-full bg-foreground" style={{ width: size, height: size, opacity: 1 - i * 0.12 }} />
        ))}
      </div>
      <h1 className="heading-1 mt-9">The trail stops here.</h1>
      <p className="lead mx-auto mt-[22px] max-w-[30em]">This page doesn&apos;t exist, or it has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <Button asChild>
          <Link href="/">Go to the home page</Link>
        </Button>
        <Button asChild variant="secondary">
          <Link href="/docs">Read the docs</Link>
        </Button>
      </div>
    </main>
  );
}
