# RaadKit website

The website for [RaadKit](https://github.com/engabdullah-2024/raadkit), at [raadkit.engabdalla.dev](https://raadkit.engabdalla.dev).

Built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Fumadocs and Motion. Every page is static, and the fonts are part of the project, so building it needs no outside service and no environment variables.

## Run it

You need Node.js 22.15 or later.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

Before you push, run:

```sh
npm run lint
npm run typecheck
npm run build
```

## Change it

| To change | Edit |
| --- | --- |
| Docs text | `content/docs/index.mdx` |
| Menu and footer links | `lib/navigation.ts` |
| Web address, description, install commands | `lib/site.ts` |
| Colors and text sizes | `app/globals.css` |
| Your photo on About | add a square `public/abdalla.webp` (or `.jpg`, `.png`) |

## Put it online

1. In Vercel, import this repository. Keep the default settings.
2. In the Vercel project, open Settings, then Domains, and add `raadkit.engabdalla.dev`.
3. In Cloudflare, add the DNS record that Vercel shows, with the proxy off (DNS only).

## License

Apache-2.0. The Geist fonts have their own license in `app/fonts/LICENSE.txt`.
