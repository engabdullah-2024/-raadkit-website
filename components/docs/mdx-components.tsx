import Link from 'next/link';
import type { MDXComponents } from 'mdx/types';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader } from '@/components/ui/table';

const cell = 'align-top pr-5 max-sm:pr-3 max-sm:text-[15px]';

/** How Markdown in content/docs is drawn. */
export const mdxComponents: MDXComponents = {
  Badge,
  a: ({ href = '', ...props }) => <Link href={href} {...props} className="link font-medium text-foreground" />,
  ul: (props) => <ul {...props} className="my-4 max-w-[38em] list-disc space-y-1.5 pl-5 text-soft marker:text-foreground" />,
  table: (props) => <Table {...props} />,
  thead: (props) => <TableHeader {...props} />,
  tbody: (props) => <TableBody {...props} />,
  th: (props) => <TableHead {...props} className={cell} />,
  td: (props) => <TableCell {...props} className={`${cell} text-soft first:w-[27%] first:font-medium first:text-foreground`} />,
};
