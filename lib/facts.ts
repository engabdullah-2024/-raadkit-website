/** New in 0.2.0. Shown on the home page and in its Markdown version. */
export const newTests = [
  { title: 'The server is slow', text: 'The reply takes 3 seconds, and the customer clicks again.' },
  { title: 'The app gives up waiting', text: 'The order was already saved. Then the customer tries again.' },
  { title: 'The server fails before saving', text: 'Can the customer still finish the order?' },
  { title: 'The server fails after saving', text: 'The customer sees an error for an order that exists.' },
  { title: 'The connection drops', text: 'It goes away during the order and comes back.' },
  { title: 'They really want two', text: 'A second order on purpose must be saved, not refused.' },
] as const;

/** Shown on the pages and in their Markdown versions. */
export const questions = [
  {
    title: 'What is RaadKit?',
    text: 'RaadKit is a free, open-source plugin for Claude Code, with a command-line tool. It tests whether a web app saves the right number of records when the network fails or someone submits twice.',
  },
  {
    title: 'How does it know a second order is a mistake?',
    text: "It doesn't guess. RaadKit places one order, loses the reply, and makes the retry itself. Both requests are the same order, so two saved records are a bug. A separate test orders twice on purpose and expects two.",
  },
  {
    title: 'What is an idempotency key?',
    text: "A unique label your page sends with an order. If the same label arrives again, the server returns the first order instead of saving a new one. It's the usual way to make a retry safe.",
  },
  {
    title: 'Can it test my live site?',
    text: 'No. It opens only apps running on your own computer, and there is no setting to change that.',
  },
  {
    title: 'What does it cost?',
    text: "Nothing. It's open source under the Apache-2.0 license. Claude Code itself needs its own account.",
  },
  {
    title: 'Is it the same as Cisco RADKit?',
    text: 'No. RaadKit is an independent project by Eng Abdalla Ali, and is not connected to Cisco.',
  },
] as const;

export const promises = [
  { title: "It says when it doesn't know", text: "A test that couldn't finish is reported as unfinished. It never counts as a pass." },
  { title: 'It stays on your computer', text: 'No account, no tracking, no RaadKit server. What Claude reads still goes to your AI provider.' },
  { title: "It won't touch a live site", text: 'It opens only apps running on your own machine, and there is no switch to change that.' },
  { title: 'It is free and open', text: 'Read the code, change it, or use it at work, under the Apache-2.0 license.' },
];

/** The dots grow along the trail, as they do in the logo. A filled dot is done. */
export const trail = [
  { size: 13, done: true, title: 'First release', text: 'Version 0.1.0, on npm since 24 December 2026.' },
  { size: 17, done: true, title: 'More careful results', text: 'Version 0.1.1 catches duplicates that 0.1.0 could miss. The awesome-ai-plugins list added RaadKit on 26 December 2026.' },
  { size: 22, done: true, title: 'Slow, failing and offline', text: 'Version 0.2.0 adds six tests and checks what the customer is told. On npm since 27 December 2026.' },
  { size: 27, done: false, title: 'Reports to share', text: 'One file you can open in a browser, and a comparison of two runs.' },
  { size: 33, done: false, title: 'Logins that expire', text: 'The session ends while the form is still open.' },
  { size: 40, done: false, title: 'A fair measurement', text: 'Claude with and without RaadKit, published whatever it says.' },
];
