import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createHash } from "node:crypto";
import { checkDemoMath } from "./qa_demo_contas.mjs";
import {
  hasMeaningfulResultValue as meaningful,
  hasResultLabel,
  isTechnicalResultKey,
  resultLabel,
  resultValueText,
} from "../src/lib/demo-result-labels.ts";

import { DEMO_HIGHLIGHTS as HOME_HIGHLIGHTS } from "../src/lib/demo-highlights.ts";
import { DEMO_HIGHLIGHTS_CATALOG } from "../src/lib/demo-highlights-catalog.ts";

const DEMO_HIGHLIGHTS = { ...HOME_HIGHLIGHTS, ...DEMO_HIGHLIGHTS_CATALOG };

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readGeneratedArray(relativePath, exportName) {
  const source = await readFile(path.join(root, relativePath), "utf8");
  const prefix = `export const ${exportName} = `;
  const start = source.indexOf(prefix);
  const end = source.lastIndexOf("] as const;");
  if (start < 0 || end < 0) {
    throw new Error(`Não foi possível ler ${exportName} em ${relativePath}.`);
  }
  return JSON.parse(source.slice(start + prefix.length, end + 1));
}

const contas = JSON.parse(
  await readFile(path.join(root, "execution/qa_demo_contas.json"), "utf8"),
);

function markdownShape(output) {
  const fenceCount = (output.match(/```/g) || []).length;
  return {
    headings: (output.match(/^#{1,6}\s+.+$/gm) || []).length,
    tables: (output.match(/^\|.+\|\s*\n\|(?:\s*:?-{3,}:?\s*\|)+/gm) || [])
      .length,
    fences: fenceCount / 2,
    balancedFences: fenceCount % 2 === 0,
  };
}

function classify(value, output) {
  let flatRecordArrays = 0;
  let numericScalars = 0;
  const inspect = (item) => {
    if (Array.isArray(item)) {
      if (
        item.length &&
        item.every(
          (row) =>
            row &&
            typeof row === "object" &&
            !Array.isArray(row) &&
            Object.values(row).every(
              (cell) => cell === null || typeof cell !== "object",
            ),
        )
      )
        flatRecordArrays += 1;
      item.forEach(inspect);
      return;
    }
    if (!item || typeof item !== "object") return;
    for (const child of Object.values(item)) {
      if (
        typeof child === "number" ||
        (typeof child === "string" && /(?:R\$\s*)?\d+[\d.,]*%?/.test(child))
      )
        numericScalars += 1;
      else inspect(child);
    }
  };
  inspect(value);
  const tables = markdownShape(output).tables;
  if (flatRecordArrays || tables >= 2) return "tabular";
  if (
    numericScalars >= 3 ||
    /\b(?:KPI|indicador|métrica|percentual)\b/i.test(output)
  )
    return "analitico";
  return "documental";
}

const [scenarios, snapshots] = await Promise.all([
  readGeneratedArray("src/lib/demo-scenarios.ts", "DEMO_SCENARIOS"),
  readGeneratedArray(
    "src/lib/core-demo-golden-results.generated.ts",
    "CORE_DEMO_GOLDEN_RESULTS",
  ),
]);

const errors = [];
const scenarioCodes = new Set(scenarios.map((item) => item.agentCode));
const snapshotCodes = new Set(snapshots.map((item) => item.agentCode));

if (scenarioCodes.size !== scenarios.length)
  errors.push("Há cenários duplicados.");
if (snapshotCodes.size !== snapshots.length)
  errors.push("Há snapshots duplicados.");

for (const code of scenarioCodes) {
  if (!snapshotCodes.has(code)) errors.push(`Snapshot ausente: ${code}.`);
}
for (const code of snapshotCodes) {
  if (!scenarioCodes.has(code)) errors.push(`Cenário ausente: ${code}.`);
}

const accentedWords = (
  await readFile(
    path.join(root, "execution/qa_palavras_com_acento.txt"),
    "utf8",
  )
)
  .split("\n")
  .filter(Boolean);
const plain = (word) => word.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const missingAccent = new Map(accentedWords.map((w) => [plain(w), w]));
const internalTerm =
  /\b(?:gateway[\w-]*|schema|snapshot|structured_\w+|\w+_v\d+|undefined|\[object Object\])\b|\bas const\b|["']\s+as\s/;
const englishLabel =
  /\b(?:Activity|Agenda Item|Analysis|Audience|Base Dates|Candidate|Case|Channels|Company|Context|Coverage|Criteria|Current|Custom|Date|Default|Description|Desired|Details?|Documents?|Employees|Expected|Expenses|Experience|Exposed|Files?|Financial|Fix|Glossary|Goal|Input|Items?|Job|Legal|Mode|Name|Notes|Objectives?|Owner|Parameters|Participants|Payroll|Period|Pillars|Place|Provided|Question|Reference|Remove|Report|Required|Resumes|Revenue|Rigor of|Role|Rules?|Scope|Score|Sources?|Suggest|Target|Tax|Text|Title|Tone|Transcript|Type|Unit|Value|Weights)\b/;

// Textos em que a falta de acento é o próprio assunto do exemplo ou é outro idioma.
const accentExceptions = new Set([
  "limpador_padronizador_banco_dados:dataInput",
  "limpador_padronizador_banco_dados:output",
]);
const foreignTextKeys = new Set([
  "texto_traduzido",
  "titulo_traduzido",
  "traducao",
]);

function checkText(where, text, { accents = true } = {}) {
  const clean = String(text).replace(/https?:\/\/\S+|\S+@\S+|`[^`]*`/g, " ");
  const term = clean.match(internalTerm);
  if (term) errors.push(`Termo interno em ${where}: ${term[0]}.`);
  if (!accents) return;
  const words = new Set(clean.match(/[A-Za-zÀ-ÿ_-]+/g) || []);
  for (const word of words) {
    const fixed = missingAccent.get(word.toLowerCase());
    if (fixed) errors.push(`Falta acento em ${where}: ${word} (${fixed}).`);
  }
}

function checkStructured(where, value, key = "") {
  if (Array.isArray(value)) {
    for (const item of value) checkStructured(where, item, key);
    return;
  }
  if (value && typeof value === "object") {
    for (const [childKey, child] of Object.entries(value)) {
      if (isTechnicalResultKey(childKey)) continue;
      if (!hasResultLabel(childKey))
        errors.push(`Campo sem rótulo em ${where}: ${childKey}.`);
      checkText(where, resultLabel(childKey));
      checkStructured(where, child, childKey);
    }
    return;
  }
  if (!meaningful(value)) return;
  const text = resultValueText(value);
  if (/^[a-z0-9]+(?:_[a-z0-9]+)+$/.test(text))
    errors.push(`Valor em código em ${where}: ${key} = ${text}.`);
  checkText(where, text, { accents: !foreignTextKeys.has(key) });
}

for (const scenario of scenarios) {
  const code = scenario.agentCode;
  checkText(code, scenario.title);
  const fieldKeys = new Set();
  for (const field of scenario.fields || []) {
    const where = `${code}:${field.key}`;
    const value = scenario.values?.[field.key];
    if (fieldKeys.has(field.key)) errors.push(`Campo duplicado: ${where}.`);
    fieldKeys.add(field.key);
    if (!meaningful(value)) errors.push(`Entrada vazia: ${where}.`);
    if (/^(?:true|false|default)$/.test(String(value)))
      errors.push(`Valor em código em ${where}: ${value}.`);
    if (englishLabel.test(String(field.label || "")))
      errors.push(`Rótulo em inglês em ${where}: ${field.label}.`);
    checkText(where, field.label);
    checkText(where, field.placeholder || "");
    checkText(where, value, { accents: !accentExceptions.has(where) });
  }
}

const stats = {
  json: 0,
  markdown: 0,
  tables: 0,
  fencedVisuals: 0,
  checklists: 0,
  quotes: 0,
  htmlBreaks: 0,
  archetypes: { analitico: 0, tabular: 0, documental: 0 },
};
for (const snapshot of snapshots) {
  const output = String(snapshot.output || "").trim();
  if (!output) {
    errors.push(`Resultado vazio: ${snapshot.agentCode}.`);
    continue;
  }
  const checksum = createHash("sha256").update(output).digest("hex");
  if (snapshot.checksum && checksum !== snapshot.checksum)
    errors.push(`Checksum divergente: ${snapshot.agentCode}.`);
  for (const error of checkDemoMath(output, contas[snapshot.agentCode]))
    errors.push(`${snapshot.agentCode}: ${error}`);
  let parsed;
  try {
    parsed = JSON.parse(output);
    stats.json += 1;
    checkStructured(snapshot.agentCode, parsed);
    if (!meaningful(parsed))
      errors.push(`JSON sem conteúdo útil: ${snapshot.agentCode}.`);
  } catch {
    stats.markdown += 1;
    const where = `${snapshot.agentCode}:output`;
    if (snapshot.structuredResult)
      checkStructured(snapshot.agentCode, snapshot.structuredResult);
    checkText(where, output, { accents: !accentExceptions.has(where) });
    for (const line of output.split("\n")) {
      if ((line.match(/\*\*/g) || []).length % 2)
        errors.push(`Negrito não fechado em ${where}: ${line.trim()}.`);
    }
    const shape = markdownShape(output);
    stats.tables += shape.tables;
    stats.fencedVisuals += shape.fences;
    stats.checklists += (
      output.match(/^\s*[-*]\s+\[[ xX]\]\s+/gm) || []
    ).length;
    stats.quotes += (output.match(/^\s*>\s?/gm) || []).length;
    stats.htmlBreaks += (output.match(/<br\s*\/?>/gi) || []).length;
    if (!shape.balancedFences)
      errors.push(`Bloco visual não fechado: ${snapshot.agentCode}.`);
    if (!shape.headings && output.length < 80)
      errors.push(
        `Resposta textual sem estrutura suficiente: ${snapshot.agentCode}.`,
      );
  }
  stats.archetypes[classify(parsed, output)] += 1;
}

const agentsDir = path.join(root, "Agentes");
const pageNames = new Set();
const pagesBySlug = new Map();
for (const file of await readdir(agentsDir)) {
  const page = await readFile(path.join(agentsDir, file), "utf8");
  const name = page.match(/^agent_name:\s*"([^"]+)"/m)?.[1];
  if (!name) continue;
  pageNames.add(name);
  pagesBySlug.set(page.match(/^slug:\s*"?([^"\n]+)"?/m)?.[1], {
    name,
    group: page.match(/^agent_group:\s*"([^"]+)"/m)?.[1],
  });
  if (/dor do cliente|indexável|conteúdo SEO/i.test(page))
    errors.push(`Texto interno na página do agente: ${file}.`);
}
for (const scenario of scenarios)
  if (!pageNames.has(scenario.title))
    errors.push(`Demo sem link direto: ${scenario.title}.`);
// Resumos da Home e do topo da demo: agente real e todo valor presente no exemplo.
const digits = (text) => text.replace(/\./g, "").replace(/,00\b/g, "");
for (const [slug, item] of Object.entries(DEMO_HIGHLIGHTS)) {
  const page = pagesBySlug.get(slug);
  if (page?.name !== item.agentName || page?.group !== item.agentGroup)
    errors.push(`Resumo não corresponde ao agente: ${slug}.`);
  const scenario = scenarios.find((one) => one.title === item.agentName);
  const snapshot = snapshots.find(
    (one) => one.agentCode === scenario?.agentCode,
  );
  const source = digits(
    `${snapshot?.output} ${JSON.stringify(scenario?.values)}`,
  );
  const text = [
    ...item.headline,
    ...item.rows.map((row) => row.value),
    ...item.docs.map((doc) => doc.value),
  ].join(" ");
  for (const [, amount] of text.matchAll(/R\$\s*([\d.,]*\d)/g))
    if (!new RegExp(`(?<!\\d)${digits(amount)}(?!\\d|,\\d)`).test(source))
      errors.push(`Valor fora do exemplo em ${slug}: R$ ${amount}.`);
}

if (errors.length) {
  console.error("QA dos resultados DEMO falhou:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    JSON.stringify(
      {
        status: "aprovado",
        agentes: snapshots.length,
        cenarios: scenarios.length,
        formatos: stats,
      },
      null,
      2,
    ),
  );
}
