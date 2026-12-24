import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-foreground text-background hover:bg-soft',
        secondary: 'bg-surface text-foreground hover:bg-line',
        plain: 'bg-background text-foreground hover:bg-line',
      },
      size: { sm: 'min-h-11 px-[18px] text-base', lg: 'min-h-[50px] px-6 text-[17px]' },
    },
    defaultVariants: { variant: 'default', size: 'lg' },
  },
);

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
