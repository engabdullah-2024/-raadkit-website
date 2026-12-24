import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import portrait from './abdalla.webp';
import { Logo } from '@/components/logo';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description: 'Raad is Somali for footprint. Who makes RaadKit, what he promises, and what comes next.',
  alternates: { canonical: '/about' },
};

const promises = [
  { title: "It says when it doesn't know", text: "A test that couldn't finish is reported as unfinished. It never counts as a pass." },
  { title: 'It stays on your computer', text: 'No account, no tracking, no RaadKit server. What Claude reads still goes to your AI provider.' },
  { title: "It won't touch a live site", text: 'It opens only apps running on your own machine, and there is no switch to change that.' },
  { title: 'It is free and open', text: 'Read the code, change it, or use it at work, under the Apache-2.0 license.' },
];

/** The dots grow along the trail, as they do in the logo. A filled dot is done. */
const trail = [
  { size: 13, done: true, title: 'First release', text: 'Version 0.1.0, on npm since 24 December 2026.' },
  { size: 17, done: false, title: 'More careful results', text: 'Version 0.1.1 catches duplicates that 0.1.0 could miss. Built and tested, and out next.' },
  { size: 22, done: false, title: 'Slow connections', text: 'The reply arrives, but long after someone gave up waiting.' },
  { size: 27, done: false, title: 'Being fully offline', text: 'The connection goes away in the middle of an order and comes back later.' },
  { size: 33, done: false, title: 'Logins that expire', text: 'The session ends while the form is still open.' },
  { size: 40, done: false, title: 'A fair measurement', text: 'Claude with and without RaadKit, published whatever it says.' },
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

      <section className="wrap gap-section">
        <div className="flex flex-col gap-x-[clamp(32px,5vw,72px)] md:flex-row md:items-end md:justify-between">
          <div className="pb-10 md:max-w-[540px] md:flex-1 md:pb-[clamp(48px,7vw,96px)]">
            <h2 className="heading-2">{site.author.name}</h2>
            <p className="lead mt-[18px]">
              I&apos;m a software engineer in Mogadishu, Somalia. I&apos;m <span className="whitespace-nowrap">co-founder</span> and CTO of
              TTMCHANGE, and I study software engineering at Hormuud University.
            </p>
            <p className="lead mt-4">
              Where connections are unreliable, a lost reply isn&apos;t a rare case. It&apos;s an ordinary day. So I test RaadKit on my own
              apps first, and the first real bug it caught was in{' '}
              <Link href="/results" className="link whitespace-nowrap text-foreground">
                a form of mine
              </Link>
              .
            </p>
            <p className="mt-6">
              <a href={site.author.url} className="link font-medium">
                See my other work
              </a>
            </p>
          </div>

          {/* White background and black shirt: the portrait has no frame, and stands on the box below. */}
          <div className="relative mx-auto w-[calc(100%-48px)] max-w-[420px] md:mx-0 md:mr-6 md:w-[44%] md:max-w-[520px] md:shrink-0 lg:mr-10">
            <Image src={portrait} alt={`Portrait of ${site.author.name}`} sizes="(max-width: 767px) 420px, 520px" className="block h-auto w-full dark:rounded-t-[22px]" />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 -bottom-px h-[14%] bg-linear-to-b from-transparent to-stage [clip-path:polygon(3%_0,97%_0,100%_100%,0_100%)]"
            />
          </div>
        </div>

        <div className="stage flex flex-wrap gap-x-[clamp(40px,7vw,96px)] gap-y-9">
          <h2 className="heading-2 flex-[1_1_240px]">What I promise</h2>
          <div className="grid min-w-0 flex-[2_1_460px] gap-x-12 gap-y-9 sm:grid-cols-2 max-sm:basis-full">
            {promises.map(({ title, text }) => (
              <div key={title}>
                <h3 className="mb-1 text-xl leading-[1.4] font-semibold tracking-[-0.025em]">{title}</h3>
                <p className="text-mist">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap flex flex-wrap gap-x-[clamp(40px,7vw,96px)] gap-y-10 pb-[clamp(40px,5vw,72px)]">
        <div className="flex-[1_1_280px]">
          <h2 className="heading-2">What comes next</h2>
          <p className="mt-[18px] text-muted">
            Tried it on a real app?
            <br />
            <a href={site.issues} className="link font-medium text-foreground">
              Tell us what got in your way
            </a>
          </p>
        </div>
        <ol className="min-w-0 flex-[2_1_460px] max-sm:basis-full">
          {trail.map(({ size, done, title, text }) => (
            <li key={title} className="flex gap-6 pb-8 last:pb-0">
              <span aria-hidden="true" className="flex h-[31px] w-10 shrink-0 items-center justify-center">
                <span className={`shrink-0 rounded-full border-foreground ${done ? 'bg-foreground' : ''}`} style={{ width: size, height: size, borderWidth: Math.round(size / 6.5) }} />
              </span>
              <div>
                <h3 className="text-xl leading-[1.55] font-semibold tracking-[-0.025em]">
                  {title}
                  <span className="sr-only">{done ? ' (done)' : ' (planned)'}</span>
                </h3>
                <p className="max-w-[32em] text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
