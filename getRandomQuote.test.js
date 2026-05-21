import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getRandomQuote } from './getRandomQuote.js';

// The exact 5 quotes the implementation is expected to contain.
// Update these literals to match whatever strings live in getRandomQuote.js.
const KNOWN_QUOTES = [
  "The only way to do great work is to love what you do.",
  "In the middle of every difficulty lies opportunity.",
  "It does not matter how slowly you go as long as you do not stop.",
  "Believe you can and you're halfway there.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts.",
];

// ---------------------------------------------------------------------------
// Helper: call getRandomQuote() N times and collect the unique results.
// ---------------------------------------------------------------------------
function collectUnique(n) {
  const seen = new Set();
  for (let i = 0; i < n; i++) {
    seen.add(getRandomQuote());
  }
  return seen;
}

// ---------------------------------------------------------------------------
// Suite 1 — Return type
// ---------------------------------------------------------------------------
describe('getRandomQuote() — return type', () => {
  it('returns a string', () => {
    const result = getRandomQuote();
    expect(typeof result).toBe('string');
  });

  it('returns a non-empty string', () => {
    const result = getRandomQuote();
    expect(result.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// Suite 2 — Return value is always one of the 5 known quotes
// ---------------------------------------------------------------------------
describe('getRandomQuote() — value is always from the known quote pool', () => {
  it('returns a value contained in the known quotes list (single call)', () => {
    const result = getRandomQuote();
    expect(KNOWN_QUOTES).toContain(result);
  });

  it('never returns a value outside the known quotes list across 200 calls', () => {
    for (let i = 0; i < 200; i++) {
      expect(KNOWN_QUOTES).toContain(getRandomQuote());
    }
  });

  // Pin each quote individually using a spy so the test is deterministic.
  KNOWN_QUOTES.forEach((quote, index) => {
    it(`returns the correct string when Math.random() selects index ${index} ("${quote.slice(0, 40)}…")`, () => {
      // Force Math.random() to return a value that maps to this index.
      // Floor(value * 5) === index  →  value = index / 5
      const spy = vi.spyOn(Math, 'random').mockReturnValue(index / 5);
      try {
        expect(getRandomQuote()).toBe(quote);
      } finally {
        spy.mockRestore();
      }
    });
  });
});

// ---------------------------------------------------------------------------
// Suite 3 — Randomness: multiple calls eventually return different quotes
// ---------------------------------------------------------------------------
describe('getRandomQuote() — randomness', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns at least 2 distinct quotes across 20 calls with a real random source', () => {
    // Statistical argument: P(all 20 calls return the same quote) = (1/5)^19 ≈ 2×10^-14.
    // This is safe to treat as impossible in practice.
    const unique = collectUnique(20);
    expect(unique.size).toBeGreaterThanOrEqual(2);
  });

  it('returns all 5 quotes across 500 calls with a real random source', () => {
    // P(any single quote missing after 500 draws) < 500 × (4/5)^500 ≈ effectively 0.
    const unique = collectUnique(500);
    expect(unique.size).toBe(5);
  });

  it('can return every individual quote (verified via mocked Math.random)', () => {
    // Belt-and-suspenders: confirm no quote is unreachable regardless of RNG luck.
    const results = KNOWN_QUOTES.map((_, index) => {
      const spy = vi.spyOn(Math, 'random').mockReturnValue(index / 5);
      const result = getRandomQuote();
      spy.mockRestore();
      return result;
    });

    const uniqueResults = new Set(results);
    expect(uniqueResults.size).toBe(KNOWN_QUOTES.length);
  });

  it('does not always return the same quote across 10 consecutive calls (uses real randomness)', () => {
    // Weak but fast smoke-test: if the function were hard-coded to one value this fails.
    // P(false positive) = (1/5)^9 ≈ 0.0000005 — acceptable.
    const results = Array.from({ length: 10 }, () => getRandomQuote());
    const allIdentical = results.every((q) => q === results[0]);
    expect(allIdentical).toBe(false);
  });
});
