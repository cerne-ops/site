/**
 * Confere contas, datas e percentuais de um resultado da Demo.
 *
 * Além das regras gerais, cada agente declara suas contas em
 * `qa_demo_contas.json`: { "codigo": [["1500 + 2500", "4.000,00"], ...] }.
 * A conta é refeita aqui e o texto esperado precisa aparecer no resultado.
 */
const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const NUMBER = String.raw`\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?`;

export function parseNumber(text) {
  const match = String(text).match(
    new RegExp(`[-−]?\\s*(?:R\\$\\s*)?(?:${NUMBER})`),
  );
  if (!match) return NaN;
  const negative = /^[-−]/.test(match[0]);
  const digits = match[0].replace(/[^\d.,]/g, "");
  const value = Number(digits.replace(/\./g, "").replace(",", "."));
  return negative ? -value : value;
}

function tolerance(text) {
  const decimals = String(text).match(/,(\d+)/)?.[1].length ?? 0;
  return 0.5 * 10 ** -decimals + 1e-9;
}

/** Só aceita números em notação de programa e + - * / ( ). */
export function evaluate(expression) {
  if (!/^[\d.\s+\-*/()]+$/.test(expression)) return NaN;
  return Function(`"use strict"; return (${expression});`)();
}

function checkEquations(output, errors) {
  const term = `(?:R\\$\\s*)?(?:${NUMBER})\\s*%?`;
  const equation = new RegExp(
    `(?<![\\d.,/+×÷*−–-]\\s?)(${term}(?:\\s*[+×÷*−–-]\\s*${term})+)\\s*=\\s*([-−]?\\s*${term})`,
    "g",
  );
  for (const match of output.replace(/\*\*/g, "").matchAll(equation)) {
    const expression = match[1]
      .replace(/R\$\s*/g, "")
      .replace(new RegExp(NUMBER, "g"), (n) => String(parseNumber(n)))
      .replace(/([\d.]+)\s*%/g, "($1/100)")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/[−–]/g, "-");
    const actual = evaluate(expression);
    const expected = parseNumber(match[2]);
    const limit = tolerance(match[2]);
    const matches = [actual, actual * 100].some(
      (value) => Math.abs(value - expected) <= limit,
    );
    if (!matches) errors.push(`Conta não fecha: "${match[0]}" (dá ${actual}).`);
  }
}

function checkDates(output, errors) {
  const year = output.match(/\b\d{2}\/\d{2}\/(20\d{2})\b/)?.[1] ?? "2026";
  const check = (day, month, dateYear, weekday, source) => {
    const date = new Date(Date.UTC(dateYear || year, month - 1, day));
    if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== Number(day)) {
      errors.push(`Data inexistente: "${source}".`);
    } else if (weekday && WEEKDAYS[date.getUTCDay()] !== weekday) {
      errors.push(
        `Dia da semana errado: "${source}" cai em ${WEEKDAYS[date.getUTCDay()]}.`,
      );
    }
  };
  const name =
    "(seg|ter|qua|qui|sex|sáb|dom)(?:unda|ça|rta|nta|ta|ado|ingo)?(?:-feira)?";
  const date = "(\\d{2})\\/(\\d{2})(?:\\/(20\\d{2}))?(?![\\d/])";
  const text = output.replace(/\*\*/g, "");
  for (const m of text.matchAll(new RegExp(`(?<![\\d/])${date}`, "g"))) {
    if (Number(m[2]) >= 1 && Number(m[2]) <= 12)
      check(m[1], m[2], m[3], null, m[0]);
  }
  for (const m of text.matchAll(
    new RegExp(`(?<![\\p{L}])${name}[,:]?\\s*\\(?${date}`, "giu"),
  ))
    check(m[2], m[3], m[4], m[1].toLowerCase(), m[0]);
  for (const m of text.matchAll(
    new RegExp(`(?<![\\d/])${date}\\s*[(,–-]\\s*${name}(?![\\p{L}])`, "giu"),
  ))
    check(m[1], m[2], m[3], m[4].toLowerCase(), m[0]);
}

function checkAccumulated(value, errors) {
  if (Array.isArray(value))
    return value.forEach((item) => checkAccumulated(item, errors));
  if (!value || typeof value !== "object") return;
  for (const [key, item] of Object.entries(value)) {
    if (
      /percent/.test(key) &&
      typeof item === "number" &&
      /cumul|share|of_total/.test(key) &&
      item > 100.01
    )
      errors.push(`Percentual acima de 100: ${key} = ${item}.`);
    checkAccumulated(item, errors);
  }
}

export function checkDemoMath(output, declared = []) {
  const errors = [];
  checkEquations(output, errors);
  checkDates(output, errors);
  if (output.trim().startsWith("{"))
    checkAccumulated(JSON.parse(output), errors);
  for (const [expression, expected] of declared) {
    const actual = evaluate(expression);
    // Em resultado estruturado o número tem ponto decimal; o texto, vírgula.
    const structured =
      output.trim().startsWith("{") && !String(expected).includes(",");
    const number = structured ? Number(expected) : parseNumber(expected);
    const decimals = (
      String(expected).split(structured ? "." : ",")[1] ?? ""
    ).match(/^\d*/)[0].length;
    if (!(Math.abs(actual - number) <= 0.5 * 10 ** -decimals + 1e-9))
      errors.push(
        `Conta declarada não fecha: ${expression} dá ${actual}, esperado ${expected}.`,
      );
    if (!output.includes(String(expected)))
      errors.push(
        `Valor "${expected}" não aparece no resultado (${expression}).`,
      );
  }
  return errors;
}
