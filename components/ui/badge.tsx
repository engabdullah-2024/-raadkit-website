import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva('inline-block rounded-full px-[11px] py-0.5 text-[15px] font-semibold', {
  variants: {
    variant: {
      pass: 'bg-lime text-ink',
      fail: 'bg-paper text-ink',
      dark: 'bg-ink text-paper',
      outline: 'bg-white text-ink inset-ring inset-ring-gray',
    },
  },
  defaultVariants: { variant: 'outline' },
});

export function Badge({ className, variant, ...props }: ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}
