export const site = {
  name: 'RaadKit',
  url: 'https://raadkit.engabdalla.dev',
  description:
    'RaadKit loses the reply, retries the order and counts what your app really saved. Free and open source, for Claude Code.',
  repo: 'https://github.com/engabdullah-2024/raadkit',
  issues: 'https://github.com/engabdullah-2024/raadkit/issues',
  npm: 'https://www.npmjs.com/package/raadkit',
  socket: 'https://socket.dev/npm/package/raadkit',
  security: 'https://github.com/engabdullah-2024/raadkit/blob/main/SECURITY.md',
  author: { name: 'Eng Abdalla Ali', url: 'https://engabdalla.dev' },
  version: '0.1.0',
} as const;

/** Both ways install the same plugin. */
export const setupCommand = 'npx raadkit setup';

export const pluginCommands = [
  '/plugin marketplace add engabdullah-2024/raadkit',
  '/plugin install raadkit@raadkit-marketplace',
] as const;
