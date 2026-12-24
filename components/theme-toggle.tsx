'use client';

import { useTheme } from 'next-themes';
import { LuMoon, LuSun } from 'react-icons/lu';

/** CSS picks the icon, so it is right on the first paint, before any script runs. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="flex size-11 items-center justify-center rounded-[10px] text-soft hover:bg-surface hover:text-foreground max-[359px]:hidden"
    >
      <LuMoon aria-hidden="true" size={20} className="dark:hidden" />
      <LuSun aria-hidden="true" size={20} className="hidden dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only not-dark:hidden">Switch to light theme</span>
    </button>
  );
}
