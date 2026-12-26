import { site } from '@/lib/site';

/** Copied by hand from Socket's report. Update the version, date and scores together. */
const report = {
  version: '0.1.0',
  date: '24 December 2026',
  scores: [
    { name: 'Supply chain security', score: 100 },
    { name: 'Vulnerability', score: 100 },
    { name: 'Quality', score: 100 },
    { name: 'Maintenance', score: 100 },
    { name: 'License', score: 100 },
  ],
};

export function SecurityReport() {
  return (
    <section id="security" className="wrap gap-section flex flex-wrap gap-x-[clamp(36px,5vw,72px)] gap-y-10">
      <div className="flex-[1_1_380px]">
        <h2 className="heading-2">Security and transparency</h2>
        <p className="lead mt-[18px] max-w-[27em]">
          Independently scanned by Socket, a service that checks npm packages. RaadKit {report.version} scored 100 out of 100 in all five
          categories.
        </p>
        <p className="mt-6">
          <a href={site.socket} className="link font-medium">
            View the Socket report
          </a>
        </p>
        <p className="mt-2.5">
          <a href={site.security} className="link font-medium">
            Read what RaadKit can and can&apos;t protect
          </a>
        </p>
        <p className="mt-2.5">
          <a href={site.listing} className="link font-medium">
            Find RaadKit in the awesome-ai-plugins list
          </a>
        </p>
      </div>

      <div className="min-w-0 flex-[1_1_440px]">
        <dl>
          {report.scores.map(({ name, score }) => (
            <div key={name} className="flex items-baseline justify-between gap-6 border-b border-line py-[15px] first:pt-0">
              <dt className="text-[19px] font-medium tracking-[-0.02em]">{name}</dt>
              <dd className="text-[28px] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                {score}
                <span className="sr-only"> out of 100</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[15px] text-muted">
          Socket package scores for version {report.version}, seen on {report.date}. They can change, so the live report is the one to trust.
        </p>
      </div>
    </section>
  );
}
