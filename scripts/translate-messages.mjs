#!/usr/bin/env node
/**
 * Orvexa Incremental Message Translator
 *
 * Usage:
 *   GEMINI_API_KEY=... node scripts/translate-messages.mjs --locales=ta,ur
 *
 * Rules:
 * - Translates ONLY new/missing keys compared to messages/en.json.
 * - Preserves {placeholders} and the brand name "Orvexa" unchanged.
 * - Uses gemini-4-hydrogen.
 * - Lists uncertain strings or placeholder mismatches in review.md.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MESSAGES_DIR = path.join(ROOT, "messages");
const REVIEW_FILE = path.join(ROOT, "review.md");

const args = process.argv.slice(2);
const localesArg = args.find((a) => a.startsWith("--locales="));
const targetLocales = localesArg
  ? localesArg.replace("--locales=", "").split(",").map((s) => s.trim()).filter(Boolean)
  : ["ta", "ur"];

const enMessages = JSON.parse(
  fs.readFileSync(path.join(MESSAGES_DIR, "en.json"), "utf8")
);

function flatten(obj, prefix = "") {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      Object.assign(out, flatten(v, key));
    } else {
      out[key] = String(v);
    }
  }
  return out;
}

function unflatten(flat) {
  const root = {};
  for (const [dotKey, val] of Object.entries(flat)) {
    const parts = dotKey.split(".");
    let curr = root;
    for (let i = 0; i < parts.length - 1; i++) {
      curr[parts[i]] ??= {};
      curr = curr[parts[i]];
    }
    curr[parts[parts.length - 1]] = val;
  }
  return root;
}

function extractPlaceholders(str) {
  return [...str.matchAll(/\{[a-zA-Z0-9_]+\}/g)].map((m) => m[0]).sort();
}

async function translateBatchWithGemini(entries, targetLocale) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not set. Export GEMINI_API_KEY to run gemini-4-hydrogen translations."
    );
  }

  const prompt = [
    `Translate the following JSON values from English to locale "${targetLocale}".`,
    `Rules:`,
    `1. Keep the brand name "Orvexa" exactly as "Orvexa".`,
    `2. Keep all {placeholder} tokens identical.`,
    `3. Return ONLY valid JSON mapping each key to { "text": string, "uncertain": boolean }.`,
    `Input:`,
    JSON.stringify(Object.fromEntries(entries), null, 2),
  ].join("\n");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-4-hydrogen:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: "application/json" },
      }),
    }
  );

  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
  return JSON.parse(raw);
}

async function main() {
  const enFlat = flatten(enMessages);
  const reviewRows = [];

  for (const locale of targetLocales) {
    const filePath = path.join(MESSAGES_DIR, `${locale}.json`);
    const existing = fs.existsSync(filePath)
      ? JSON.parse(fs.readFileSync(filePath, "utf8"))
      : {};
    const existingFlat = flatten(existing);

    const missingEntries = Object.entries(enFlat).filter(
      ([k]) => existingFlat[k] === undefined
    );

    if (missingEntries.length === 0) {
      console.log(`[${locale}] Up to date (0 new keys).`);
      continue;
    }

    console.log(`[${locale}] Translating ${missingEntries.length} new keys...`);
    const translated = await translateBatchWithGemini(missingEntries, locale);

    for (const [key, enVal] of missingEntries) {
      const item = translated[key];
      const text = typeof item?.text === "string" ? item.text : enVal;

      const enPlaceholders = extractPlaceholders(enVal);
      const trPlaceholders = extractPlaceholders(text);
      const placeholderMismatch =
        JSON.stringify(enPlaceholders) !== JSON.stringify(trPlaceholders);
      const missingOrvexa = enVal.includes("Orvexa") && !text.includes("Orvexa");

      if (item?.uncertain || placeholderMismatch || missingOrvexa) {
        reviewRows.push({
          locale,
          key,
          enVal,
          text,
          reason: placeholderMismatch
            ? "Placeholder mismatch"
            : missingOrvexa
              ? "Brand name 'Orvexa' altered"
              : "Model marked uncertain",
        });
      }

      existingFlat[key] = placeholderMismatch ? enVal : text;
    }

    fs.writeFileSync(
      filePath,
      JSON.stringify(unflatten(existingFlat), null, 2) + "\n",
      "utf8"
    );
  }

  if (reviewRows.length > 0) {
    const md = [
      "# Translation Review Queue",
      "",
      "| Locale | Key | Reason | English | Translation |",
      "| --- | --- | --- | --- | --- |",
      ...reviewRows.map(
        (r) =>
          `| ${r.locale} | \`${r.key}\` | ${r.reason} | ${r.enVal.replaceAll("|", "\\|")} | ${r.text.replaceAll("|", "\\|")} |`
      ),
      "",
    ].join("\n");
    fs.writeFileSync(REVIEW_FILE, md, "utf8");
    console.log(`Wrote ${reviewRows.length} uncertain items to review.md`);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
