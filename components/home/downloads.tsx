import { dotNumber } from '@/lib/dot-number';
import { formatCount, getDownloads } from '@/lib/downloads';
import { site } from '@/lib/site';
import { DotField } from './dot-field';

/** On the rest of the site a dot is one saved order. Here it is one download, and together they write the total. */
export async function Downloads() {
  const { total, latest, legend, note } = await getDownloads();
  const { perDot, ...number } = dotNumber(total);

  return (
    <section id="downloads" className="mb-[clamp(88px,10vw,144px)] overflow-hidden bg-stage text-paper [&_:focus-visible]:outline-paper">
      <div className="wrap py-[clamp(56px,7vw,104px)]">
        <DotField {...number} newest={Math.max(1, Math.round(latest / perDot))} />
        <div className="mt-[clamp(28px,4vw,56px)] flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
          <h2 className="text-[clamp(44px,5.4vw,84px)] leading-[0.92] font-semibold tracking-[-0.055em]">
            <span className="sr-only">{formatCount(total)} </span>downloads <span className="whitespace-nowrap">on npm.</span>
          </h2>
          <div className="max-w-[430px] text-pretty">
            <p className="text-[18px] leading-normal">{legend}</p>
            <p className="mt-3 text-[15px] text-gray">
              {note}{' '}
              <a href={site.npm} className="text-paper underline decoration-rail underline-offset-4 hover:decoration-paper">
                See it on npm
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
