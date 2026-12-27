import { formatCount, getDownloads } from '@/lib/downloads';
import { site } from '@/lib/site';
import { CountUp } from './count-up';

/** The total since the first release. Each release is a dot on the line, and the ring is now, as in the logo. */
export async function Downloads() {
  const { total, totals, releases, note } = await getDownloads();
  const points = [0, ...totals];
  const x = (i: number) => (i / (points.length - 1)) * 100;
  const y = (n: number) => 100 - (n / total) * 100;
  const line = points.map((n, i) => `${i ? 'L' : 'M'}${x(i)} ${y(n)}`).join(' ');
  // A release counts from the start of its day. Labels that would touch the next one are left out.
  const dots = releases.map(({ version, index }, i) => ({
    version,
    left: x(index),
    top: y(points[index] ?? 0),
    size: 14 + i * 5,
    label: x(releases[i + 1]?.index ?? Infinity) - x(index) > 12,
  }));

  return (
    <section id="downloads" className="wrap gap-section">
      <h2 className="font-semibold tracking-[-0.06em]">
        <span className="block text-[clamp(112px,25vw,336px)] leading-[0.8] tabular-nums">
          <CountUp value={total} />
          <span className="sr-only">{formatCount(total)} </span>
        </span>
        <span className="mt-[clamp(18px,2.6vw,34px)] block text-[clamp(30px,3.7vw,48px)] leading-[1.06] tracking-[-0.042em]">
          downloads on npm.
        </span>
      </h2>

      <div className="downloads-line relative mt-[clamp(36px,5vw,64px)] mr-[22px] ml-2 h-[clamp(150px,22vw,280px)]" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <path d={`${line} L100 100 L0 100 Z`} fill="var(--color-lime)" />
          <path d={line} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {dots.map(({ version, left, top, size }) => (
          <span key={version} className="absolute size-0" style={{ left: `${left}%`, top: `${top}%` }}>
            <span className="absolute -translate-1/2 rounded-full bg-foreground" style={{ width: size, height: size }} />
          </span>
        ))}
        {dots.map(
          ({ version, left, label }) =>
            label && (
              <span key={version} className={`absolute top-[calc(100%+12px)] text-[15px] font-medium ${left ? '-translate-x-1/2' : '-ml-2'}`} style={{ left: `${left}%` }}>
                {version}
              </span>
            ),
        )}
        <span className="absolute top-0 left-full size-9 -translate-1/2 rounded-full border-[9px] border-foreground bg-background" />
      </div>

      <p className="mt-14 max-w-[40em] text-pretty text-muted">
        {note}{' '}
        <a href={site.npm} className="link font-medium text-foreground">
          See it on npm
        </a>
      </p>
    </section>
  );
}
