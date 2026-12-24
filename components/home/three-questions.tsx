'use client';

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type Verdict = 'Pass' | 'Fail' | 'Unverified';
type Question = { title: string; text: string; prompt: string; answer: string; facts: [name: string, verdict: Verdict][] };

const questions: [Question, ...Question[]] = [
  {
    title: 'What happens?',
    text: 'Breaks the connection on purpose and counts what was saved.',
    prompt: '/raadkit:simulate Could my checkout save an order twice?',
    answer: 'Yes. When the reply is lost, a second try saves the order again.',
    facts: [
      ['Reply lost', 'Fail'],
      ['Request lost', 'Pass'],
      ['Double click', 'Fail'],
      ['Reload, then retry', 'Fail'],
    ],
  },
  {
    title: 'Why?',
    text: 'Changes one thing at a time until the cause is clear.',
    prompt: '/raadkit:why Find the cause and fix it with the smallest change.',
    answer: 'The server cannot tell a second try from a new order. Give each order a key, and refuse a key it has already saved.',
    facts: [
      ['Before, reply lost', 'Fail'],
      ['After, reply lost', 'Pass'],
    ],
  },
  {
    title: 'Can you prove it?',
    text: 'Answers each requirement with evidence, or says nobody tested it.',
    prompt: '/raadkit:prove Is this checkout ready to merge?',
    answer: 'Not yet. Two requirements are proven and one was never tested.',
    facts: [
      ['One order per checkout', 'Pass'],
      ['The project builds', 'Pass'],
      ['Old orders still open', 'Unverified'],
    ],
  },
];

export function ThreeQuestions() {
  const [active, setActive] = useState(0);
  const { prompt, answer, facts } = questions[active] ?? questions[0];

  return (
    <div className="mt-10 flex flex-wrap items-stretch gap-x-[clamp(36px,5vw,72px)] gap-y-7">
      <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-1.5">
        {questions.map(({ title, text }, i) => (
          <button
            key={title}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
            className={cn('rounded-[14px] px-5 py-[18px] text-left leading-[1.5]', i === active ? 'bg-surface' : 'hover:bg-surface/50')}
          >
            <strong className="block text-[22px] font-semibold tracking-[-0.03em]">{title}</strong>
            <span className="text-muted">{text}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="min-h-[400px] min-w-0 flex-[1.5_1_420px] rounded-[18px] bg-surface p-[clamp(22px,2.8vw,36px)]">
        <p className="mb-2 text-[15px] text-muted">You type</p>
        <p className="font-mono text-base leading-[1.6] wrap-anywhere">{prompt}</p>
        <p className="mt-[30px] mb-2 text-[15px] text-muted">Example answer</p>
        <p className="mb-[18px] text-[21px] leading-[1.35] font-medium tracking-[-0.02em] text-pretty">{answer}</p>
        <ul>
          {facts.map(([name, verdict]) => (
            <li key={name} className="flex items-center justify-between gap-4 py-[9px]">
              <span>{name}</span>
              <Badge variant={verdict === 'Pass' ? 'pass' : 'outline'}>{verdict}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
