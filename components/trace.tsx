import type { CSSProperties, ReactNode } from 'react';

/** The parts of a request trace: browser on the left, server on the right. */

export function Lanes({ left = 'Browser', right }: { left?: string; right?: string }) {
  return (
    <div className="mb-2.5 flex justify-between text-[15px] text-gray">
      <span>{left}</span>
      {right && <span>{right}</span>}
    </div>
  );
}

export function TraceFrame({ children }: { children: ReactNode }) {
  return <div className="mx-1.5 border-x-[1.5px] border-rail py-2.5 text-[15px]">{children}</div>;
}

const lineProps = { stroke: 'currentColor', strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke' } as const;

export function Arrow({ to, children }: { to: 'server' | 'browser'; children: ReactNode }) {
  const right = to === 'server';
  return (
    <div className="relative h-[50px]">
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
        <line x1={right ? 0 : 100} y1="5" x2={right ? 100 : 0} y2="45" {...lineProps} />
      </svg>
      <span className="absolute top-1/2 left-1/2 -translate-1/2 bg-stage px-3 py-0.5 whitespace-nowrap">{children}</span>
      <i
        aria-hidden="true"
        className={`absolute bottom-px size-2 border-t-[1.5px] border-r-[1.5px] border-paper ${right ? 'right-0.5 rotate-48' : 'left-0.5 -rotate-132'}`}
      />
    </div>
  );
}

export function LostReply() {
  return (
    <div className="relative h-[50px]">
      <svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
        <line x1="100" y1="5" x2="45.5" y2="24" strokeDasharray="5 5" {...lineProps} />
      </svg>
      <span className="absolute top-1/2 right-[calc(56%+16px)] -translate-y-1/2 whitespace-nowrap text-mist">Reply lost</span>
      <svg viewBox="0 0 14 14" aria-hidden="true" className="absolute top-1/2 left-[44%] size-3.5 -translate-1/2">
        <path d="M2 2 12 12M12 2 2 12" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    </div>
  );
}

const dot: CSSProperties = { marginTop: -6.5 };

export function ServerEvent({ children, saved = true }: { children: ReactNode; saved?: boolean }) {
  return (
    <div className="relative flex h-[42px] items-center justify-end pr-5 text-right font-medium">
      <span aria-hidden="true" style={dot} className={`absolute top-1/2 right-[-7.5px] size-[13px] rounded-full border-2 border-paper ${saved ? 'bg-paper' : 'bg-stage'}`} />
      {children}
    </div>
  );
}

export function BrowserEvent({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex h-[42px] items-center pl-5 text-mist">
      <span aria-hidden="true" style={dot} className="absolute top-1/2 left-[-7.5px] size-[13px] rounded-full border-2 border-gray bg-stage" />
      {children}
    </div>
  );
}
