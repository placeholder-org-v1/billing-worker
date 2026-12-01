// billing-worker: a small long-running container. Every interval it works out the invoice lines of a
// sample batch and writes one summary line to its log. Sample code for a test organisation. It holds
// no customer data and no secrets.
import { setTimeout as sleep } from 'node:timers/promises';

const DEFAULT_INTERVAL_SECONDS = 60;

/** The invoice total of a batch, in cents, with tax rounded per line. */
export function totalOf(lines, taxRate) {
  return lines.reduce((sum, line) => {
    const net = line.unitCents * line.quantity;
    return sum + net + Math.round(net * taxRate);
  }, 0);
}

/** The interval from the environment, or the default when it is missing or not a positive number. */
export function intervalOf(value) {
  const seconds = Number(value);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : DEFAULT_INTERVAL_SECONDS;
}

const SAMPLE_BATCH = [
  { unitCents: 1200, quantity: 3 },
  { unitCents: 450, quantity: 10 },
];

async function main() {
  const seconds = intervalOf(process.env.BILLING_INTERVAL_SECONDS);
  for (;;) {
    const line = JSON.stringify({ at: new Date().toISOString(), totalCents: totalOf(SAMPLE_BATCH, 0.2) });
    process.stdout.write(`${line}\n`);
    await sleep(seconds * 1000);
  }
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  await main();
}
