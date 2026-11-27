import { test } from "node:test";
import assert from "node:assert/strict";
import {
  generatePassword, generateSecret, generatePin, randomInt, uuidV7, CHARSETS, wordpressSalts,
} from "../src/index.ts";

test("password has requested length and every enabled set", () => {
  for (let i = 0; i < 200; i++) {
    const p = generatePassword({ length: 12, upper: true, lower: true, digits: true, symbols: true, requireEachSet: true });
    assert.equal(p.length, 12);
    assert.match(p, /[A-Z]/); assert.match(p, /[a-z]/); assert.match(p, /[0-9]/);
    assert.ok(Array.from(p).some((c) => CHARSETS.symbols.includes(c)));
  }
});

test("excludeAmbiguous drops look-alike characters", () => {
  for (let i = 0; i < 200; i++) {
    const p = generatePassword({ length: 32, excludeAmbiguous: true });
    assert.ok(!Array.from(p).some((c) => CHARSETS.ambiguous.includes(c)), p);
  }
});

test("randomInt stays in range and covers it", () => {
  const seen = new Set<number>();
  for (let i = 0; i < 2000; i++) { const n = randomInt(10); assert.ok(n >= 0 && n < 10); seen.add(n); }
  assert.equal(seen.size, 10);
});

test("secrets have the right size per format", () => {
  assert.equal(generateSecret(32, "hex").length, 64);
  assert.equal(generateSecret(32, "base64url").length, 43);
  assert.match(generateSecret(32, "laravel"), /^base64:/);
  assert.ok(wordpressSalts().includes("AUTH_KEY"));
});

test("pins are digits of the right length", () => {
  for (let i = 0; i < 100; i++) assert.match(generatePin(6), /^\d{6}$/);
});

test("uuid v7 has version 7", () => {
  assert.match(uuidV7(), /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
});
