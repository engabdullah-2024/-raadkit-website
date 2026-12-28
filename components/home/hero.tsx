import Image from 'next/image';
import { CopyCommand } from '@/components/home/copy-command';
import dark from '@/components/home/images/orders-dark.jpg';
import light from '@/components/home/images/orders-light.jpg';
import { setupCommand } from '@/lib/site';

const alt = 'Rows of black balls, one for each order. In one place there are two green balls instead of one.';
const photo = 'h-full w-full object-cover object-[72%_45%]';

/** One ball for each order. The green pair is the double order from the headline. */
export function Hero() {
  return (
    <section>
      <div className="wrap relative z-10 pt-[clamp(22px,min(4.4vw,5svh),64px)]">
        <h1 className="hero-title">
          <span className="lg:block">Find the double order</span> <span className="lg:block">before your customer does.</span>
        </h1>
        <div className="mt-[clamp(20px,min(2.8vw,3.6svh),40px)] flex flex-wrap items-start justify-between gap-x-12 gap-y-8">
          <p className="lead max-w-[31em]">
            RaadKit is a free plugin for Claude Code. It cuts the connection right after your app saves an order, tries again the way a
            customer would, and counts what got saved.
          </p>
          <div className="w-full max-w-[446px]">
            <div className="rounded-[16px] bg-surface py-0.5 pr-2 pl-5">
              <CopyCommand command={setupCommand} primary />
            </div>
            <p className="mt-3 text-[15px] text-pretty text-muted">Open source. Runs on your own computer, never on a live site.</p>
          </div>
        </div>
      </div>
      <div className="hero-photo mt-1 h-[clamp(300px,min(40vw,62svh),640px)]">
        {/* Lazy, so the browser only loads the picture of the theme in use. */}
        <Image src={light} alt={alt} sizes="100vw" fetchPriority="high" className={`${photo} dark:hidden`} />
        <Image src={dark} alt={alt} sizes="100vw" fetchPriority="high" className={`${photo} hidden dark:block`} />
      </div>
    </section>
  );
}
