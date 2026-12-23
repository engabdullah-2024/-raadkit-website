/** What the demo shop does. The outcomes match RaadKit's recorded runs of its sample shop. */
export const protections = ['No protection', 'Turn off the button', 'Key in memory', 'Key that survives a reload'] as const;

export type Protection = 0 | 1 | 2 | 3;

export const LAST_STEP = 7;

/** When each step of the trace appears, in milliseconds. */
export const stepTimes = [250, 720, 1000, 1900, 2900, 3370, 3750] as const;

export function savesTwice(protection: Protection, reload: boolean) {
  return protection < 2 || (protection === 2 && reload);
}

export function secondRequest(protection: Protection, reload: boolean) {
  if (protection < 2) return 'Place order';
  return protection === 2 && reload ? 'Place order, new key' : 'Place order, same key';
}

export function customerScreen(step: number) {
  if (step >= LAST_STEP) return { message: 'Order confirmed. Thank you!', button: 'Order again' };
  if (step === 4) return { message: 'Something went wrong. Please try again.', button: 'Try again' };
  if (step === 0) return { message: 'Ready to order?', button: 'Please wait' };
  return { message: 'Placing your order…', button: 'Please wait' };
}
