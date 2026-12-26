export const site = {
  name: 'RaadKit',
  url: 'https://raadkit.engabdalla.dev',
  repo: 'https://github.com/engabdullah-2024/raadkit',
  issues: 'https://github.com/engabdullah-2024/raadkit/issues',
  npm: 'https://www.npmjs.com/package/raadkit',
  socket: 'https://socket.dev/npm/package/raadkit',
  security: 'https://github.com/engabdullah-2024/raadkit/blob/main/SECURITY.md',
  listing: 'https://github.com/hashgraph-online/awesome-ai-plugins',
  approval: 'https://github.com/hashgraph-online/awesome-ai-plugins/pull/2211',
  author: { name: 'Eng Abdalla Ali', url: 'https://engabdalla.dev' },
  version: '0.1.1',
} as const;

/** Both ways install the same plugin. */
export const setupCommand = 'npx raadkit setup';

/** Shows the bug on a sample shop. Needs no plugin. */
export const demoCommand = 'npx raadkit demo';

export const pluginCommands = [
  '/plugin marketplace add engabdullah-2024/raadkit',
  '/plugin install raadkit@raadkit-marketplace',
] as const;
