import Image from 'next/image';
import { CopyCommand } from '@/components/home/copy-command';
import dark from '@/components/home/images/orders-dark.jpg';
import light from '@/components/home/images/orders-light.jpg';
import { setupCommand } from '@/lib/site';

const alt = 'A long coil of black balls, one for each order. Two of them are green: the same order, saved twice.';
const photo = 'h-full w-full object-cover object-[92%_45%] lg:object-[73%_45%]';

/** One ball for each order, in one long coil. The green pair is the double order from the headline. */
export function Hero() {
  return (
    <section className="relative isolate -mt-[73px] overflow-hidden pt-[73px] lg:flex lg:min-h-[min(100svh,1080px)] lg:items-center">
      <div className="hero-photo absolute inset-x-0 bottom-0 -z-10 h-[min(106vw,540px)] lg:h-full">
        {/* Lazy, so the browser only loads the picture of the theme in use. */}
        <Image src={light} alt={alt} sizes="(min-width: 1024px) 100vw, 200vw" fetchPriority="high" className={`${photo} dark:hidden`} />
        <Image src={dark} alt={alt} sizes="(min-width: 1024px) 100vw, 200vw" fetchPriority="high" className={`${photo} hidden dark:block`} />
      </div>
      <div className="wrap w-full pt-[clamp(28px,6vw,56px)] pb-[min(100vw,500px)] lg:py-10">
        <div className="lg:max-w-[700px]">
          <h1 className="hero-title lg:max-w-[8.4em]">Find the double order before your customer does.</h1>
          <p className="lead mt-[clamp(18px,3.4svh,32px)] max-w-[27em] text-soft">
            RaadKit is a free plugin for Claude Code. It cuts the connection right after your app saves an order, tries again the way a
            customer would, and counts what got saved.
          </p>
          <div className="mt-[clamp(20px,3.8svh,36px)] max-w-[446px]">
            <div className="rounded-[16px] bg-background py-0.5 ring-1 ring-line dark:bg-surface pr-2 pl-5">
              <CopyCommand command={setupCommand} primary />
            </div>
            <p className="mt-3 text-[15px] text-pretty text-soft">Open source. Runs on your own computer, never on a live site.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
