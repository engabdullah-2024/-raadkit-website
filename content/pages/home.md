# RaadKit

A reply gets lost, someone taps the button again, and your app saves the order two times. RaadKit makes that happen on your computer, before it happens to a customer.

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

Needs Claude Code, Node.js 22.13 or later, and Chrome or Edge. It creates real records in your app, so use test data.

## Turning off the button is not enough

We ran four versions of one shop through four kinds of trouble. The numbers are orders the server kept after a single checkout.

| Protection | Reply lost | Request lost | Double click | Reload, retry | Result |
| --- | --- | --- | --- | --- | --- |
| No protection | 2 | 1 | 2 | 2 | Fail |
| Turn off the button | 2 | 1 | 1 | 2 | Fail |
| Key in memory | 1 | 1 | 1 | 2 | Fail |
| Key that survives a reload | 1 | 1 | 1 | 1 | Pass |

## Ask Claude Code three things

- `/raadkit:simulate`: Breaks the connection on purpose and counts what was saved.
- `/raadkit:why`: Changes one thing at a time until the cause is clear.
- `/raadkit:prove`: Answers each requirement with evidence, or says nobody tested it.

RaadKit's code decides, not the AI. If Claude claims a pass without a real run behind it, the claim is refused and it has to run the test or say it doesn't know.

## Security and transparency

Independently scanned by Socket, a service that checks npm packages. RaadKit 0.1.0 scored 100 out of 100 in all five categories. Socket package scores for version 0.1.0, seen on 24 December 2026. They can change, so the live report is the one to trust: https://socket.dev/npm/package/raadkit

## Common questions

{{questions}}
