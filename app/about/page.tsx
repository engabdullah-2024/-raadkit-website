import type { Metadata } from 'next';
import Link from 'next/link';
import { FounderPhoto } from '@/components/founder-photo';
import { Logo } from '@/components/logo';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Raad is Somali for footprint. Why RaadKit exists, who makes it, and what it promises.',
  alternates: { canonical: '/about' },
};

const promises = [
  { title: "It says when it doesn't know", text: "A test that couldn't finish is reported as unfinished. It never counts as a pass." },
  { title: 'It stays on your computer', text: 'No account, no tracking, no RaadKit server. What Claude reads still goes to your AI provider.' },
  { title: "It won't touch a live site", text: 'It opens only apps running on your own machine, and there is no switch to change that.' },
  { title: 'It is free and open', text: 'Read the code, change it, or use it at work, under the Apache-2.0 license.' },
];

export default function AboutPage() {
  return (
    <main>
      <section className="wrap hero-top gap-section text-center">
        <Logo size={108} className="inline align-baseline" />
        <h1 className="heading-1 mx-auto mt-[34px] max-w-[11em]">Raad is Somali for footprint.</h1>
        <p className="lead mx-auto mt-[26px] max-w-[33em]">
          Every request your app sends leaves one. RaadKit follows it to the end, counts what was stored, and reports only what it saw.
        </p>
      </section>

      <section className="wrap gap-section flex flex-wrap items-center gap-x-[clamp(40px,7vw,96px)] gap-y-10">
        <FounderPhoto />
        <div className="min-w-0 flex-[1.3_1_420px]">
          <h2 className="heading-2">{site.author.name}</h2>
          <p className="lead mt-[18px] max-w-[32em]">
            I&apos;m a software engineer in Mogadishu, Somalia. I&apos;m co-founder and CTO of TTMCHANGE, and I study software engineering
            at Hormuud University.
          </p>
          <p className="lead mt-4 max-w-[32em]">
            RaadKit is my open-source project, and I test it on my own apps first. The first real bug it caught was in{' '}
            <Link href="/results" className="link text-ink">
              a form of mine
            </Link>
            .
          </p>
          <p className="lead mt-4 max-w-[32em]">Where connections are unreliable, a lost reply isn&apos;t a rare case. It&apos;s an ordinary day.</p>
          <p className="mt-5">
            <a href={site.author.url} className="link font-medium">
              See my other work
            </a>
          </p>
        </div>
      </section>

      <section className="wrap gap-section flex flex-wrap gap-x-[clamp(40px,7vw,96px)] gap-y-8">
        <h2 className="heading-2 flex-[1_1_280px]">What it promises</h2>
        <div className="grid min-w-0 flex-[2_1_460px] grid-cols-[repeat(auto-fit,minmax(min(100%,290px),1fr))] gap-x-12 gap-y-[34px]">
          {promises.map(({ title, text }) => (
            <div key={title}>
              <h3 className="mb-1 text-xl leading-[1.55] font-semibold tracking-[-0.025em]">{title}</h3>
              <p className="max-w-[32em] text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap flex flex-wrap gap-x-[clamp(40px,7vw,96px)] gap-y-8 pb-[clamp(40px,5vw,72px)]">
        <h2 className="heading-2 flex-[1_1_280px]">What comes next</h2>
        <div className="min-w-0 flex-[2_1_460px]">
          <p className="lead max-w-[34em]">
            Slow connections, being fully offline, and logins that expire in the middle of an order. Then a fair measurement of Claude with
            and without RaadKit, published whatever it says.
          </p>
          <p className="mt-5 text-muted">
            Tried it on a real app?{' '}
            <a href={site.issues} className="link font-medium text-ink">
              Tell us what got in your way
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
