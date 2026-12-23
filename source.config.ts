import { defineConfig } from 'fumadocs-mdx/config';

// Code samples are shown as plain text, so no syntax highlighter is loaded.
export default defineConfig({ mdxOptions: { rehypeCodeOptions: false } });
