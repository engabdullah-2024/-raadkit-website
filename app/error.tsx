'use client';

import { Button } from '@/components/ui/button';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap pt-[clamp(64px,8vw,112px)] pb-[clamp(56px,7vw,96px)] text-center">
      <h1 className="heading-1">This page didn&apos;t load.</h1>
      <p className="lead mx-auto mt-[22px] max-w-[30em]">Load it again. If it still fails, check your connection.</p>
      <Button onClick={reset} className="mt-8">
        Load again
      </Button>
    </main>
  );
}
