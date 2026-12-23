import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';

const FILE = 'abdalla.jpg';

/** Add a square photo as public/abdalla.jpg and it appears on the next build. */
export function FounderPhoto() {
  const hasPhoto = existsSync(join(process.cwd(), 'public', FILE));
  return (
    <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[18px] bg-surface text-base text-muted">
      {hasPhoto ? (
        <Image src={`/${FILE}`} alt="Eng Abdalla Ali" fill sizes="(max-width: 800px) 100vw, 440px" className="object-cover" />
      ) : (
        'Photo of Abdalla'
      )}
    </div>
  );
}
