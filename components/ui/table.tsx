import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Table({ className, ...props }: ComponentProps<'table'>) {
  return (
    <div data-slot="table-container" className="relative overflow-x-auto">
      <table data-slot="table" className={cn('w-full border-collapse text-left', className)} {...props} />
    </div>
  );
}

export function TableHeader(props: ComponentProps<'thead'>) {
  return <thead data-slot="table-header" {...props} />;
}

export function TableBody({ className, ...props }: ComponentProps<'tbody'>) {
  return <tbody data-slot="table-body" className={cn('[&_tr:last-child>*]:border-0', className)} {...props} />;
}

export function TableRow(props: ComponentProps<'tr'>) {
  return <tr data-slot="table-row" {...props} />;
}

export function TableHead({ className, scope = 'col', ...props }: ComponentProps<'th'>) {
  return <th data-slot="table-head" scope={scope} className={cn('border-b border-line pr-4 pb-3 text-[15px] font-normal text-muted', className)} {...props} />;
}

export function TableRowHead({ className, ...props }: ComponentProps<'th'>) {
  return <th data-slot="table-row-head" scope="row" className={cn('border-b border-line py-[17px] pr-4 font-medium', className)} {...props} />;
}

export function TableCell({ className, ...props }: ComponentProps<'td'>) {
  return <td data-slot="table-cell" className={cn('border-b border-line py-[17px] pr-4', className)} {...props} />;
}
