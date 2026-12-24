'use client';

import { LazyMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow, BrowserEvent, Lanes, LostReply, ServerEvent, TraceFrame } from '@/components/trace';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LAST_STEP, customerScreen, protections, savesTwice, secondRequest, stepTimes, type Protection } from '@/lib/checkout';
import { cn } from '@/lib/utils';

// The animation code arrives after the page is readable, so it never slows the first view.
const loadMotion = () => import('./motion-features').then((module) => module.default);

const SHOWN = 'inset(-4px -9px -4px -9px)';
const HIDDEN = { server: 'inset(-4px 100% -4px 0%)', browser: 'inset(-4px 0% -4px 100%)' } as const;

/** Draws a line of the trace in the direction it travels, once `on` is true. */
function Draw({ on, to, children }: { on: boolean; to: 'server' | 'browser'; children: ReactNode }) {
  return (
    <m.div initial={false} animate={{ clipPath: on ? SHOWN : HIDDEN[to] }} transition={{ duration: on ? 0.42 : 0, ease: 'linear' }}>
      {children}
    </m.div>
  );
}

function Appear({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <m.div initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: on ? 0.2 : 0 }}>
      {children}
    </m.div>
  );
}

export function CheckoutDemo() {
  const [protection, setProtection] = useState<Protection>(0);
  const [reload, setReload] = useState(false);
  const [step, setStep] = useState(LAST_STEP);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  const play = () => {
    stop();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(LAST_STEP);
      return;
    }
    setStep(0);
    timers.current = stepTimes.map((time, i) => setTimeout(() => setStep(i + 1), time));
  };

  const twice = savesTwice(protection, reload);
  const done = step === LAST_STEP;
  const screen = customerScreen(step);

  return (
    <LazyMotion features={loadMotion} strict>
      <div role="group" aria-label="How the shop protects itself" className="mb-[18px] flex flex-wrap justify-center gap-1">
        {protections.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === protection}
            onClick={() => {
              setProtection(i as Protection);
              play();
            }}
            className={cn(
              'min-h-11 rounded-[10px] px-[17px] text-base font-medium',
              i === protection ? 'bg-surface text-foreground' : 'text-muted hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="stage">
        <div className="flex flex-wrap items-stretch gap-x-[clamp(36px,5.5vw,76px)] gap-y-10">
          <div className="flex max-w-[400px] min-w-0 flex-[1_1_270px] flex-col">
            <Lanes left="What the customer sees" />
            <div className="flex min-h-[300px] flex-1 flex-col rounded-[14px] bg-background p-[26px] text-foreground [&_:focus-visible]:outline-foreground">
              <div className="flex justify-between gap-3 font-medium">
                <span>Coffee beans</span>
                <span>1 kg</span>
              </div>
              <p className="mt-0.5 text-[15px] text-muted">Delivered tomorrow</p>
              <p className="my-auto py-5 text-[26px] leading-[1.2] font-semibold tracking-[-0.03em]">{screen.message}</p>
              <Button onClick={play} disabled={!done} className="disabled:opacity-45">
                {screen.button}
              </Button>
            </div>
          </div>

          <div className="min-w-0 flex-[2_1_400px]">
            <Lanes right="Your server" />
            <TraceFrame>
              <Draw on={step >= 1} to="server">
                <Arrow to="server">Place order</Arrow>
              </Draw>
              <Appear on={step >= 2}>
                <ServerEvent>Order A-1041 saved</ServerEvent>
              </Appear>
              <Draw on={step >= 3} to="browser">
                <LostReply />
              </Draw>
              <Appear on={step >= 4}>
                <BrowserEvent>{reload ? 'Reloads, then orders again' : 'Sees an error, tries again'}</BrowserEvent>
              </Appear>
              <Draw on={step >= 5} to="server">
                <Arrow to="server">{secondRequest(protection, reload)}</Arrow>
              </Draw>
              <Appear on={step >= 6}>
                <ServerEvent saved={twice}>{twice ? 'Order A-1042 saved' : 'Already saved, nothing added'}</ServerEvent>
              </Appear>
              <Draw on={step >= LAST_STEP} to="browser">
                <Arrow to="browser">Order confirmed</Arrow>
              </Draw>
            </TraceFrame>
          </div>
        </div>

        <div className="mt-[clamp(24px,3vw,36px)] flex min-h-11 flex-wrap items-center justify-between gap-x-8 gap-y-3.5">
          <p role="status" className={cn('text-[19px]', !done && 'invisible')}>
            <Badge variant={twice ? 'fail' : 'pass'} className="mr-2.5">
              {twice ? 'Fail' : 'Pass'}
            </Badge>
            {twice ? 'One customer, two orders.' : 'One customer, one order.'}
          </p>
          <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-base text-mist">
            <input
              type="checkbox"
              checked={reload}
              onChange={(event) => {
                setReload(event.target.checked);
                play();
              }}
              className="size-[18px] accent-paper"
            />
            Reload the page before trying again
          </label>
        </div>
      </div>
    </LazyMotion>
  );
}
