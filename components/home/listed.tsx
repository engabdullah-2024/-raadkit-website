import { site } from '@/lib/site';

/** The logo's trail, drawn large on the green that means PASS everywhere else on the site. */
export function Listed() {
  return (
    <section id="listed" className="wrap gap-section">
      <div className="relative isolate overflow-hidden rounded-[22px] bg-lime text-black [&_:focus-visible]:outline-black">
        <svg
          fill="currentColor"
          viewBox="180 150 1720 1720"
          aria-hidden="true"
          className="listed-trail pointer-events-none mt-8 ml-auto block w-[72%] max-w-[300px] translate-x-[12%] md:absolute md:-top-[7%] md:-right-[17%] lg:-right-[3%] md:-z-10 md:m-0 md:h-[114%] md:w-auto md:max-w-none md:translate-x-0"
        >
          <circle cx="420" cy="1628" r="190" />
          <circle cx="850" cy="1198" r="250" />
          <circle cx="1400" cy="648" r="365" fill="none" stroke="currentColor" strokeWidth="170" />
        </svg>
        <div className="p-[clamp(24px,4.6vw,64px)] md:max-w-[56%] md:py-[clamp(56px,7vw,92px)]">
          <h2 className="text-[clamp(44px,6.4vw,84px)] leading-[0.96] font-semibold tracking-[-0.05em]">RaadKit made the list.</h2>
          <p className="mt-6 max-w-[25em] text-[clamp(18px,1.6vw,21px)] leading-normal text-pretty">
            awesome-ai-plugins collects plugins for AI coding tools. RaadKit was reviewed, approved and added on 26&nbsp;December&nbsp;2026.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={site.listing}
              className="inline-flex min-h-[50px] items-center rounded-[10px] bg-black px-6 font-medium text-paper transition-colors hover:bg-rail"
            >
              See the list
            </a>
            <a href={site.approval} className="font-medium underline decoration-black/40 underline-offset-4 hover:decoration-black">
              Read the approval
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
