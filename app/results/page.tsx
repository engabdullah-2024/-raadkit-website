import Link from 'next/link';
import type { ReactNode } from 'react';
import { Dots } from '@/components/dots';
import { JsonLd } from '@/components/json-ld';
import { Arrow, BrowserEvent, Lanes, LostReply, ServerEvent, TraceFrame } from '@/components/trace';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHead } from '@/components/ui/table';
import { pageMetadata } from '@/lib/pages';

export const metadata = pageMetadata('results');

const tests: { name: string; before: 1 | 2 }[] = [
  { name: 'The reply was lost', before: 2 },
  { name: 'The request was lost', before: 1 },
  { name: 'Someone double-clicked', before: 1 },
  { name: 'They reloaded and tried again', before: 2 },
];

function Run({ title, fixed }: { title: string; fixed: boolean }) {
  return (
    <div className="min-w-0 flex-[1_1_380px]">
      <h2 className="mb-6 text-[26px] font-semibold tracking-[-0.03em]">{title}</h2>
      <Lanes right="Server" />
      <TraceFrame>
        <Arrow to="server">{fixed ? 'Save name, with a key' : 'Save name'}</Arrow>
        <ServerEvent>Name saved</ServerEvent>
        <LostReply />
        <BrowserEvent>Tries again</BrowserEvent>
        <Arrow to="server">{fixed ? 'Same key' : 'Save name'}</Arrow>
        <ServerEvent saved={!fixed}>{fixed ? 'Already saved' : 'Name saved again'}</ServerEvent>
        <Arrow to="browser">Saved</Arrow>
      </TraceFrame>
      <p className="mt-[26px] text-[19px]">
        <Badge variant={fixed ? 'pass' : 'fail'} className="mr-2.5">
          {fixed ? 'Pass' : 'Fail'}
        </Badge>
        {fixed ? 'One person, one record.' : 'One person, two records.'}
      </p>
    </div>
  );
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex-[1_1_380px] text-soft [&_p]:max-w-[34em] [&_p+p]:mt-3.5">
      <h2 className="mb-3 text-[26px] font-semibold tracking-[-0.03em] text-foreground">{title}</h2>
      {children}
    </div>
  );
}

export default function ResultsPage() {
  return (
    <main>
      <JsonLd page="results" />
      <section className="wrap hero-top pb-[clamp(40px,4.6vw,60px)] text-center">
        <h1 className="heading-1 mx-auto max-w-[11em]">The first bug was in a one-field form.</h1>
        <p className="lead mx-auto mt-[26px] max-w-[34em]">
          One box for a name and one Save button. On 23 December 2026, RaadKit&apos;s first full run on Windows found it saving the same
          name twice.
        </p>
      </section>

      <section className="wrap gap-section">
        <div className="stage flex flex-wrap gap-x-[clamp(44px,7vw,96px)] gap-y-[52px]">
          <Run title="Before the fix" fixed={false} />
          <Run title="After the fix" fixed />
        </div>
      </section>

      <section className="wrap gap-section">
        <h2 className="heading-2">Same four tests, before and after.</h2>
        <p className="lead mt-[18px] max-w-[36em]">
          Each dot is a saved name. Every test ran three times and gave the same answer each time.
        </p>
        <div className="mt-9">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[46%]">What went wrong</TableHead>
                <TableHead>Saved before</TableHead>
                <TableHead>Saved after</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tests.map(({ name, before }) => (
                <TableRow key={name}>
                  <TableRowHead>{name}</TableRowHead>
                  <TableCell>
                    <Dots count={before} />
                  </TableCell>
                  <TableCell>
                    <Dots count={1} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <section className="wrap flex flex-wrap gap-x-[clamp(40px,7vw,96px)] gap-y-11 pb-[clamp(40px,5vw,72px)]">
        <Note title="What this shows">
          <p>
            The form already turned its button off while saving. That stopped double clicks and nothing else. Without the lost-reply test,
            it would have looked finished.
          </p>
          <p>The fix was small: one key per save, kept in the browser until the save succeeds, and checked by the server.</p>
          <p>
            <Link href="/docs/duplicate-orders" className="link font-medium text-foreground">
              See how to build that fix
            </Link>
          </p>
        </Note>
        <Note title="What it doesn't show">
          <p>This is one small app. It says nothing about how often RaadKit finds bugs in larger ones.</p>
          <p>The new form still has a gap: close the tab after an error, save again in a new tab, and the name can be stored twice.</p>
        </Note>
      </section>
    </main>
  );
}
