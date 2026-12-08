#!/usr/bin/env node

const provider = process.env.OMNIROUTE_PROVIDER;
const model = process.env.OMNIROUTE_MODEL;
const apiBase = process.env.OMNIROUTE_API_BASE;
const prompt = process.argv.slice(2).join(" ");

if (!provider || !model) {
  console.error("OmniRoute is not configured. Set OMNIROUTE_PROVIDER and OMNIROUTE_MODEL.");
  process.exit(2);
}

if (!prompt) {
  console.error("Usage: node scripts/omniroute.js <prompt>");
  process.exit(2);
}

console.log(JSON.stringify({
  provider,
  model,
  apiBase: apiBase || null,
  prompt,
  credentialConfigured: Boolean(process.env.OMNIROUTE_API_KEY)
}, null, 2));
