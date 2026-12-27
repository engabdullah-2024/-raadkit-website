import { markdownResponse } from '@/lib/markdown';

export const dynamic = 'force-static';
export const revalidate = 3600;

export const GET = () => markdownResponse('home');
