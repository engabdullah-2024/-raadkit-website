import Link from 'next/link';
import { Dots } from '@/components/dots';
import { CheckoutDemo } from '@/components/home/checkout-demo';
import { CopyCommand } from '@/components/home/copy-command';
import { SecurityReport } from '@/components/home/security-report';
import { ThreeQuestions } from '@/components/home/three-questions';
import { JsonLd } from '@/components/json-ld';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableRowHead } from '@/components/ui/table';
import { questions } from '@/lib/facts';
import { pageMetadata } from '@/lib/pages';
import { pluginCommands, setupCommand } from '@/lib/site';

export const metadata = pageMetadata('home');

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
      <section className="wrap hero-top pb-[clamp(40px,4.6vw,60px)] text-center">
        <h1 className="heading-1">
          <span className="block">Order confirmed.</span> <span className="block">Twice.</span>
        </h1>
        <p className="lead mx-auto mt-[26px] max-w-[33em]">
          A reply gets lost, someone taps the button again, and your app saves the order two times. RaadKit makes that happen on your
          computer, before it happens to a customer.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Button asChild>
            <Link href="#install">Install RaadKit</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/docs">Read the docs</Link>
          </Button>
        </div>
      </section>

      <section id="demo" aria-label="Try the bug" className="wrap gap-section">
        <CheckoutDemo />
      </section>

      <section className="wrap gap-section">
        <h2 className="heading-2 max-w-[15em]">Turning off the button is not enough.</h2>
        <p className="lead mt-[18px] max-w-[36em]">
          We ran four versions of one shop through four kinds of trouble. Each dot is an order the server kept after a single checkout.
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

      <section className="wrap gap-section">
        <h2 className="heading-2">Ask Claude Code three things.</h2>
        <ThreeQuestions />
      </section>

      <section className="wrap gap-section flex flex-wrap gap-x-[clamp(36px,5vw,72px)] gap-y-6">
        <h2 className="heading-2 flex-[1_1_380px]">Claude can&apos;t pass its own test.</h2>
        <div className="min-w-0 flex-[1_1_440px]">
          <p className="lead max-w-[32em]">
            RaadKit&apos;s code decides, not the AI. If Claude claims a pass without a real run behind it, the claim is refused and it has
            to run the test or say it doesn&apos;t know.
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
        <p className="mx-auto mt-[22px] max-w-[40em] text-pretty text-muted">
          Needs Claude Code, Node.js 22.13 or later, and Chrome or Edge. It creates real records in your app, so use test data.
        </p>
      </section>
    </main>
  );
}
