#!/usr/bin/env node
/**
 * Generate a PBKDF2-SHA256 password hash compatible with /webmail (src/lib/webmail-auth.ts).
 * Usage: node scripts/hash-password.mjs "YourStrongPassword"
 */

import { webcrypto } from "node:crypto";

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.mjs "YourStrongPassword"');
  process.exit(1);
}

const iterations = 100_000;
const salt = webcrypto.getRandomValues(new Uint8Array(16));
const encoder = new TextEncoder();
const key = await webcrypto.subtle.importKey(
  "raw",
  encoder.encode(password),
  "PBKDF2",
  false,
  ["deriveBits"],
);
const derived = await webcrypto.subtle.deriveBits(
  { name: "PBKDF2", salt, iterations, hash: "SHA-256" },
  key,
  256,
);

const toHex = (arr) =>
  Array.from(arr)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
console.log(
  `pbkdf2$${iterations}$${toHex(salt)}$${toHex(new Uint8Array(derived))}`,
);
