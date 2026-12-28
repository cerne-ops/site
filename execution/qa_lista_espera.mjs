// Testa a lista de espera do Vestibulares sem rede: planilha e e-mail são simulados.
// Rodar depois do build: npm run qa:lista-espera
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const CHAVE = "chave-de-teste";
const URL_PLANILHA = "https://planilha.teste/exec";
process.env.RESEND_API_KEY = "teste";
process.env.RESEND_FROM_EMAIL = "teste@cerneops.com.br";
process.env.VESTIBULARES_LISTA_URL = URL_PLANILHA;
process.env.VESTIBULARES_LISTA_CHAVE = CHAVE;

// Planilha simulada, com o script de verdade por cima.
let linhas = [];
const propriedades = { CHAVE };
const aba = {
  getLastRow: () => linhas.length,
  setFrozenRows() {},
  getRange: (linha, coluna, altura, largura) => ({
    getValues: () =>
      linhas
        .slice(linha - 1, linha - 1 + altura)
        .map((celulas) =>
          celulas
            .slice(coluna - 1, coluna - 1 + largura)
            .map((v) => (typeof v === "string" ? v.replace(/^'/, "") : v)),
        ),
    setValues(valores) {
      valores.forEach((valor, i) => (linhas[linha - 1 + i] = valor));
      return this;
    },
    setFontWeight() {},
    setNumberFormat() {},
    setDataValidation() {},
  }),
};
const planilha = {
  setSpreadsheetTimeZone() {},
  getSheetByName: () => aba,
  insertSheet: () => aba,
};
const validacao = { requireValueInList: () => validacao, build() {} };
const script = vm.createContext({
  console: { log() {}, error() {} },
  SpreadsheetApp: {
    getActiveSpreadsheet: () => planilha,
    newDataValidation: () => validacao,
    flush() {},
  },
  PropertiesService: {
    getScriptProperties: () => ({
      getProperty: (nome) => propriedades[nome] ?? null,
      setProperty: (nome, valor) => (propriedades[nome] = valor),
    }),
  },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  ContentService: {
    MimeType: { JSON: "json" },
    createTextOutput: (texto) => ({ setMimeType: () => texto }),
  },
});
vm.runInContext(
  readFileSync(new URL("./planilha_lista_espera.gs", import.meta.url), "utf8"),
  script,
);
script.configurar();
assert.equal(linhas.length, 1, "cabeçalho criado");
script.configurar();
assert.equal(linhas.length, 1, "configurar de novo não repete o cabeçalho");

let planilhaNoAr = true;
let emailNoAr = true;
let emails = [];
globalThis.fetch = async (url, opcoes) => {
  if (String(url) === URL_PLANILHA) {
    if (!planilhaNoAr) return new Response("<html>erro</html>");
    return new Response(
      script.doPost({ postData: { contents: opcoes.body } }),
    );
  }
  assert.equal(String(url), "https://api.resend.com/emails");
  if (!emailNoAr) return new Response("", { status: 500 });
  emails.push(JSON.parse(opcoes.body));
  return Response.json({ id: "teste" });
};

console.warn = () => {};
const { default: site } = await import("../dist/server/index.js");
let visitante = 0;
async function enviar(mudancas = {}, endereco = `visitante-${++visitante}`) {
  const corpo = {
    para: "mim",
    nome: "Pessoa Inventada",
    email: "pessoa@exemplo.com",
    whatsapp: "(11) 90000-0000",
    ano: "3º ano",
    maior: true,
    assunto: "",
    ...mudancas,
  };
  const resposta = await site.fetch(
    new Request("https://cerneops.com.br/api/contact/vestibulares", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-real-ip": endereco },
      body: JSON.stringify(corpo),
    }),
    process.env,
    {},
  );
  return { status: resposta.status, ...(await resposta.json()) };
}

assert.equal((await enviar()).status, 200);
assert.equal(linhas.length, 2);
assert.equal(linhas[1][1], "'Pessoa Inventada");
assert.equal(linhas[1][6], "Novo");
assert.equal(emails.length, 1);
assert.deepEqual(emails[0].to, ["contato@cerneops.com.br"]);

assert.equal((await enviar({ email: "PESSOA@exemplo.com" })).status, 200);
assert.equal(linhas.length, 2, "repetido não cria linha");
assert.equal(emails.length, 1, "repetido não manda aviso");

await enviar({ para: "filho", ano: "1º ano" });
assert.equal(linhas.length, 3, "mesmo contato pode inscrever um filho");

await enviar({ email: "formula@exemplo.com", nome: "=1+1 teste" });
assert.equal(linhas[3][1], "'=1+1 teste", "fórmula entra como texto");

assert.equal((await enviar({ assunto: "x", email: "robo@exemplo.com" })).status, 200);
assert.equal(linhas.length, 4, "envio automático não grava");

for (const mudanca of [
  { nome: "A" },
  { email: "sem-arroba" },
  { whatsapp: "123" },
  { ano: "Faculdade" },
  { para: "outro" },
  { maior: false },
]) {
  assert.equal((await enviar(mudanca)).status, 400, JSON.stringify(mudanca));
}
assert.equal(linhas.length, 4);

planilhaNoAr = false;
assert.equal((await enviar({ email: "a@exemplo.com" })).status, 200);
assert.match(emails.at(-1).subject, /FORA da planilha/);
emailNoAr = false;
assert.equal((await enviar({ email: "b@exemplo.com" })).status, 502);
planilhaNoAr = true;
assert.equal((await enviar({ email: "c@exemplo.com" })).status, 200);
emailNoAr = true;

process.env.VESTIBULARES_LISTA_CHAVE = "errada";
const antes = linhas.length;
await enviar({ email: "d@exemplo.com" });
assert.equal(linhas.length, antes, "chave errada não grava");
assert.match(emails.at(-1).subject, /FORA da planilha/);
process.env.VESTIBULARES_LISTA_CHAVE = CHAVE;

const seguidos = [];
for (let i = 0; i < 6; i++) {
  seguidos.push((await enviar({ email: `s${i}@exemplo.com` }, "mesmo")).status);
}
assert.deepEqual(seguidos, [200, 200, 200, 200, 200, 429]);

console.log("Lista de espera: tudo certo.");
process.exit(0);
