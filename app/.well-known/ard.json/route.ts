import { site } from '@/lib/site';

export const dynamic = 'force-static';

const host = new URL(site.url).host;

const skills = [
  {
    name: 'simulate',
    description: 'Tests a local web app for duplicate or missing records when a reply is lost, a request never arrives, a user double-clicks, or reloads and retries.',
    queries: ['could my checkout save an order twice', 'test my sign-up form for double submits', 'what happens if the server saves but the reply is lost'],
  },
  {
    name: 'why',
    description: 'Finds why records are duplicated or missing by comparing runs that differ in one condition, then checks the smallest fix.',
    queries: ['why is my app saving the same order twice', 'find the cause of duplicate records after a retry'],
  },
  {
    name: 'prove',
    description: 'Checks an implementation against its requirements one by one, and reports which are proven, failed or not verified.',
    queries: ['prove this checkout meets its requirements', 'which acceptance criteria were never tested'],
  },
];

/** Agentic Resource Discovery: https://agenticresourcediscovery.org/spec/ */
export function GET() {
  const manifest = {
    specVersion: '1.0',
    host: { displayName: site.name, identifier: host, documentationUrl: `${site.url}/docs` },
    entries: skills.map(({ name, description, queries }) => ({
      identifier: `urn:air:${host}:${name}:skill`,
      displayName: `RaadKit ${name}`,
      type: 'application/agent-skills+md',
      url: `https://raw.githubusercontent.com/engabdullah-2024/raadkit/main/plugins/raadkit/skills/${name}/SKILL.md`,
      description: `${description} Needs the RaadKit plugin for Claude Code: ${site.url}/docs`,
      version: site.version,
      tags: ['testing', 'idempotency', 'claude-code'],
      representativeQueries: queries,
    })),
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'content-type': 'application/ai-catalog+json' } });
}
