'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const labels = { idle: 'Copy', copied: 'Copied', failed: 'Select it' } as const;

export function CopyCommand({ command, primary = false }: { command: string; primary?: boolean }) {
  const [status, setStatus] = useState<keyof typeof labels>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('failed'); // The browser blocked it. The command can still be selected by hand.
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 py-[7px]">
      <code className="min-w-0 font-mono text-base leading-[1.5] wrap-anywhere">{command}</code>
      <Button variant={primary ? 'default' : 'plain'} size="sm" onClick={copy} className="min-w-[84px]">
        <span aria-live="polite">{labels[status]}</span>
        <span className="sr-only"> {command}</span>
      </Button>
    </div>
  );
}
