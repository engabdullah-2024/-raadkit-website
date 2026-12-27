import Link from 'next/link';
import { Dots } from '@/components/dots';
import { CheckoutDemo } from '@/components/home/checkout-demo';
import { CopyCommand } from '@/components/home/copy-command';
import { Downloads } from '@/components/home/downloads';
import { Listed } from '@/components/home/listed';
import { SecurityReport } from '@/components/home/security-report';
import { ThreeQuestions } from '@/components/home/three-questions';
import { JsonLd } from '@/components/json-ld';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHead } from '@/components/ui/table';
import { newTests, questions } from '@/lib/facts';
import { pageMetadata } from '@/lib/pages';
import { demoCommand, pluginCommands, setupCommand } from '@/lib/site';

export const metadata = pageMetadata('home');
export const revalidate = 3600;

const columns = ['Reply lost', 'Request lost', 'Double click', 'Reload, retry'] as const;
const results: { name: string; saved: (1 | 2)[] }[] = [
  { name: 'No protection', saved: [2, 1, 2, 2] },
  { name: 'Turn off the button', saved: [2, 1, 1, 2] },
  { name: 'Key in memory', saved: [1, 1, 1, 2] },
  { name: 'Key that survives a reload', saved: [1, 1, 1, 1] },
];

export default function HomePage() {
  return (
    <main>
      <JsonLd page="home" />
      <section className="wrap hero-top pb-[clamp(30px,3.2vw,40px)] text-center">
        <p className="mb-6">
          <Link href="#new" className="group inline-flex min-h-11 items-center gap-2.5 text-base font-medium">
            <Badge variant="pass">New</Badge>
            <span className="link group-hover:decoration-foreground">Version 0.2.0, with six more tests</span>
          </Link>
        </p>
        <h1 className="heading-1">
          <span className="lg:block">Find the double order</span> <span className="lg:block">before your customer does.</span>
        </h1>
        <p className="lead mx-auto mt-[26px] max-w-[33em]">
          RaadKit is a free plugin for Claude Code. It cuts the connection right after your app saves an order, tries again the way a
          customer would, and counts what got saved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Button asChild>
            <Link href="#install">Install RaadKit</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
        <p className="mt-5 text-base text-muted">Open source. Runs on your own computer, never on a live site.</p>
      </section>

      <section id="demo" aria-label="Try the bug" className="wrap gap-section">
        <p className="mx-auto mb-7 max-w-[34em] text-center text-pretty text-soft">
          Here&apos;s the bug. The shop saved the order, but the reply got lost, so the customer tried again. Pick a protection and see if it
          helps.
        </p>
        <CheckoutDemo />
      </section>

      <Downloads />

      <Listed />

      <section className="wrap gap-section">
        <h2 className="heading-2 max-w-[15em]">Turning off the button won&apos;t save you.</h2>
        <p className="lead mt-[18px] max-w-[36em]">
          It stops a double click. It does nothing when the reply gets lost. We tested four versions of the same shop, and only one kept a
          single order every time. Each dot is an order saved from one checkout.
        </p>
        <p className="mt-[18px]">
          <Link href="/docs/duplicate-orders" className="link font-medium">
            How to stop duplicate orders, with code
          </Link>
        </p>
        <div className="mt-9">
          <Table className="min-w-[820px]">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[29%]">Protection</TableHead>
                {columns.map((column) => (
                  <TableHead key={column}>{column}</TableHead>
                ))}
                <TableHead>Result</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map(({ name, saved }) => {
                const pass = saved.every((count) => count === 1);
                return (
                  <TableRow key={name}>
                    <TableRowHead>{name}</TableRowHead>
                    {saved.map((count, i) => (
                      <TableCell key={columns[i]}>
                        <Dots count={count} />
                      </TableCell>
                    ))}
                    <TableCell>
                      <Badge variant={pass ? 'pass' : 'outline'}>{pass ? 'Pass' : 'Fail'}</Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </section>

      <section id="new" className="wrap gap-section flex flex-wrap gap-x-[clamp(36px,5vw,72px)] gap-y-10">
        <div className="flex-[1_1_380px]">
          <h2 className="heading-2 max-w-[9em]">Six more things that go wrong.</h2>
          <p className="lead mt-[18px] max-w-[27em]">
            Version 0.2.0 tests what happens on a bad day. It also checks the message on the screen. If the order was saved and the customer
            sees an error, that&apos;s a fail.
          </p>
          <p className="mt-6">
            <Link href="/docs#scenarios" className="link font-medium">
              See all the tests
            </Link>
          </p>
        </div>
        <dl className="min-w-0 flex-[1_1_440px]">
          {newTests.map(({ title, text }) => (
            <div key={title} className="border-b border-line py-[18px] first:pt-0">
              <dt className="text-[19px] font-medium tracking-[-0.02em]">{title}</dt>
              <dd className="mt-1 text-pretty text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap gap-section">
        <h2 className="heading-2">Just ask Claude Code.</h2>
        <p className="lead mt-[18px] max-w-[36em]">
          Type the question in your own words. RaadKit runs the test in a real browser, and Claude tells you what it found.
        </p>
        <ThreeQuestions />
      </section>

      <section className="wrap gap-section flex flex-wrap gap-x-[clamp(36px,5vw,72px)] gap-y-6">
        <h2 className="heading-2 flex-[1_1_380px]">Claude can&apos;t pass its own test.</h2>
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="lead max-w-[32em]">
            AI is quick to say &quot;done&quot;. So in RaadKit, Claude doesn&apos;t give the verdict. The code does. If Claude claims a pass
            with no real run behind it, the claim is refused, and it has to run the test or say it doesn&apos;t know.
          </p>
          <p className="mt-[18px]">
            <Link href="/results" className="link font-medium">
              See the first real bug it found
            </Link>
          </p>
        </div>
      </section>

      <SecurityReport />

      <section id="questions" className="wrap gap-section flex flex-wrap gap-x-[clamp(36px,5vw,72px)] gap-y-9">
        <h2 className="heading-2 flex-[1_1_380px]">Common questions</h2>
        <div className="min-w-0 flex-[1_1_440px] space-y-8">
          {questions.map(({ title, text }) => (
            <div key={title}>
              <h3 className="mb-1.5 text-xl leading-[1.4] font-semibold tracking-[-0.025em]">{title}</h3>
              <p className="max-w-[36em] text-pretty text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="install" className="wrap pb-[clamp(56px,7vw,96px)] text-center">
        <h2 className="heading-2">Install it with one command.</h2>
        <p className="lead mt-[18px]">Run this in your terminal. It adds RaadKit to Claude Code.</p>
        <div className="mx-auto mt-[34px] max-w-[756px] rounded-[18px] bg-surface py-2.5 pr-3 pl-6 text-left">
          <CopyCommand command={setupCommand} />
        </div>
        <p className="mt-9">Already inside Claude Code? Paste these two lines instead.</p>
        <div className="mx-auto mt-4 max-w-[756px] rounded-[18px] bg-surface py-2.5 pr-3 pl-6 text-left">
          {pluginCommands.map((command) => (
            <CopyCommand key={command} command={command} />
          ))}
        </div>
        <p className="mt-9">Only curious? This shows the bug on a sample shop, without installing the plugin.</p>
        <div className="mx-auto mt-4 max-w-[756px] rounded-[18px] bg-surface py-2.5 pr-3 pl-6 text-left">
          <CopyCommand command={demoCommand} />
        </div>
        <p className="mx-auto mt-[22px] max-w-[40em] text-pretty text-muted">
          The plugin needs Claude Code, Node.js 22.13 or later, and Chrome or Edge. It creates real records in your app, so use test data.
        </p>
      </section>
    </main>
  );
}
