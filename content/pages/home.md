# Find the double order before your customer does

RaadKit is a free plugin for Claude Code. It cuts the connection right after your app saves an order, tries again the way a customer would, and counts what got saved.

Open source. Runs on your own computer, never on a live site.

## Install it with one command

Run this in your terminal. It adds RaadKit to Claude Code.

```
npx raadkit setup
```

Already inside Claude Code? Paste these two lines instead.

```
/plugin marketplace add engabdullah-2024/raadkit
/plugin install raadkit@raadkit-marketplace
```

Only curious? This shows the bug on a sample shop, without installing the plugin.

```
npx raadkit demo
```

The plugin needs Claude Code, Node.js 22.13 or later, and Chrome or Edge. It creates real records in your app, so use test data.

## {{downloads}}

## RaadKit made the list

awesome-ai-plugins collects plugins for AI coding tools. RaadKit was reviewed, approved and added on 26 December 2026.

- See the list: https://github.com/hashgraph-online/awesome-ai-plugins
- Read the approval: https://github.com/hashgraph-online/awesome-ai-plugins/pull/2211

## Turning off the button won't save you

It stops a double click. It does nothing when the reply gets lost. We tested four versions of the same shop, and only one kept a single order every time.

The numbers are orders saved from one checkout.

| Protection | Reply lost | Request lost | Double click | Reload, retry | Result |
| --- | --- | --- | --- | --- | --- |
| No protection | 2 | 1 | 2 | 2 | Fail |
| Turn off the button | 2 | 1 | 1 | 2 | Fail |
| Key in memory | 1 | 1 | 1 | 2 | Fail |
| Key that survives a reload | 1 | 1 | 1 | 1 | Pass |

## Six more things that go wrong

Version 0.2.0 tests what happens on a bad day. It also checks the message on the screen. If the order was saved and the customer sees an error, that's a fail.

{{newTests}}

## Just ask Claude Code

Type the question in your own words. RaadKit runs the test in a real browser, and Claude tells you what it found.

- `/raadkit:simulate`: Breaks the connection on purpose and counts what was saved.
- `/raadkit:why`: Changes one thing at a time until the cause is clear.
- `/raadkit:prove`: Answers each requirement with evidence, or says nobody tested it.

## Claude can't pass its own test

AI is quick to say "done". So in RaadKit, Claude doesn't give the verdict. The code does. If Claude claims a pass with no real run behind it, the claim is refused, and it has to run the test or say it doesn't know.

## Security and transparency

Independently scanned by Socket, a service that checks npm packages. Since version 0.1.1, RaadKit is built in public on GitHub, with a signature that shows where it came from.

- Supply chain security: 80 out of 100
- Vulnerability: 100 out of 100
- Quality: 81 out of 100
- Maintenance: 90 out of 100
- License: 100 out of 100

Socket package scores for version 0.1.1, seen on 27 December 2026. They can change, so the live report is the one to trust: https://socket.dev/npm/package/raadkit

## Common questions

{{questions}}
