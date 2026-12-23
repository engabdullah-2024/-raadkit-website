import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';
import { site } from '@/lib/site';

const files = ['abdalla.webp', 'abdalla.jpg', 'abdalla.png'];

/** Add a square photo to public/ under one of the names above. Without one, nothing is shown. */
export function FounderPhoto() {
  const file = files.find((name) => existsSync(join(process.cwd(), 'public', name)));
  if (!file) return null;
  return (
    <div className="max-w-[440px] min-w-0 flex-[1_1_320px]">
      <div className="relative aspect-square overflow-hidden rounded-[18px] bg-surface">
        <Image src={`/${file}`} alt={`Portrait of ${site.author.name}`} fill sizes="(max-width: 520px) 100vw, 440px" className="object-cover object-top" />
      </div>
    </div>
  );
}
