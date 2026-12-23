import type { MDXComponents } from 'mdx/types';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader } from '@/components/ui/table';

const cell = 'align-top pr-5 max-sm:pr-3 max-sm:text-[15px]';

/** How Markdown in content/docs is drawn. */
export const mdxComponents: MDXComponents = {
  Badge,
  table: (props) => <Table {...props} />,
  thead: (props) => <TableHeader {...props} />,
  tbody: (props) => <TableBody {...props} />,
  th: (props) => <TableHead {...props} className={cell} />,
  td: (props) => <TableCell {...props} className={`${cell} text-soft first:w-[27%] first:font-medium first:text-ink`} />,
};
