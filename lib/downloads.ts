import { dotNumber } from './dot-number';

/** Real numbers from npm. The site asks npm again every hour, so nobody has to edit them. */
type Day = { day: string; downloads: number };

const FIRST_DAY = '2026-12-23';

/** Read from npm on 27 December 2026. Shown only when npm cannot be reached. */
const snapshot: Day[] = [
  { day: '2026-12-23', downloads: 314 },
  { day: '2026-12-24', downloads: 39 },
  { day: '2026-12-25', downloads: 206 },
  { day: '2026-12-26', downloads: 25 },
];

const sum = (days: Day[]) => days.reduce((total, { downloads }) => total + downloads, 0);

async function fromNpm(): Promise<Day[]> {
  try {
    // npm returns at most 18 months, so this needs a second request from the middle of 2028.
    const today = new Date().toISOString().slice(0, 10);
    const res = await fetch(`https://api.npmjs.org/downloads/range/${FIRST_DAY}:${today}/raadkit`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return snapshot;
    const { downloads: days } = (await res.json()) as { downloads: Day[] };
    // npm shows 0 for days it has not counted yet.
    while (days.at(-1)?.downloads === 0) days.pop();
    return sum(days) >= sum(snapshot) ? days : snapshot;
  } catch {
    return snapshot;
  }
}

const inWords = (day: string) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

export async function getDownloads() {
  const days = await fromNpm();
  const total = sum(days);
  const last = days.at(-1)!;
  const { perDot } = dotNumber(total);
  return {
    total,
    /** Downloads on the newest day that npm has counted. */
    latest: last.downloads,
    legend: `Every dot is ${perDot === 1 ? 'one download' : `${formatCount(perDot)} downloads`}. The green ones are from ${inWords(last.day)}, the newest day npm has counted.`,
    note: 'npm also counts scanners and mirrors, so this is downloads, not people.',
  };
}

export const formatCount = (n: number) => n.toLocaleString('en-US');
