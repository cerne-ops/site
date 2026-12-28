// Testa a lista de espera do Vestibulares sem rede: o produto e o e-mail são simulados.
// Rodar depois do build: npm run qa:lista-espera
import assert from "node:assert/strict";
import { createHash, createHmac } from "node:crypto";

const CHAVE = "chave-do-site-de-teste-com-32-letras";
const CAMINHO = "/interno/v1/site/pedidos";
process.env.RESEND_API_KEY = "teste";
process.env.RESEND_FROM_EMAIL = "teste@cerneops.com.br";
process.env.VESTIBULARES_CHAVE_SITE = CHAVE;

// Produto simulado: confere a assinatura como o de verdade e guarda o pedido.
let pedidos = [];
let produtoNoAr = true;
let emailNoAr = true;
let emails = [];
globalThis.fetch = async (url, opcoes) => {
  if (String(url) === `http://127.0.0.1:4180${CAMINHO}`) {
    if (!produtoNoAr) throw new TypeError("fetch failed");
    const h = opcoes.headers;
    const esperada = createHmac("sha256", CHAVE)
      .update(
        [
          "vestibulares-admin-v1",
          "POST",
          CAMINHO,
          createHash("sha256").update(opcoes.body).digest("hex"),
          h["x-vestibulares-hora"],
          h["x-vestibulares-unico"],
        ].join("\n"),
      )
      .digest("hex");
    if (h["x-vestibulares-assinatura"] !== esperada) {
      return Response.json({ erro: "Pedido não autorizado." }, { status: 401 });
    }
    const p = JSON.parse(opcoes.body);
    const repetido = pedidos.some(
      (o) => o.email === p.email && o.ano === p.ano && o.para === p.para,
    );
    if (!repetido) pedidos.push(p);
    return Response.json({ ok: true, repetido });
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
assert.deepEqual(pedidos, [
  {
    nome: "Pessoa Inventada",
    email: "pessoa@exemplo.com",
    whatsapp: "(11) 90000-0000",
    ano: "3",
    para: "mim",
  },
]);
assert.equal(emails.length, 1);
assert.deepEqual(emails[0].to, ["contato@cerneops.com.br"]);
assert.match(emails[0].text, /Lista de espera/);

assert.equal((await enviar({ email: "PESSOA@exemplo.com" })).status, 200);
assert.equal(pedidos.length, 1, "repetido não entra");
assert.equal(emails.length, 1, "repetido não manda aviso");

await enviar({ para: "filho", ano: "1º ano" });
await enviar({ para: "filho", ano: "2º ano" });
await enviar({ para: "filho", ano: "Cursinho" });
assert.deepEqual(
  pedidos.map((p) => p.ano),
  ["3", "1", "2", "cursinho"],
);

assert.equal(
  (await enviar({ assunto: "x", email: "robo@exemplo.com" })).status,
  200,
);
assert.equal(pedidos.length, 4, "envio automático não grava");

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
assert.equal(pedidos.length, 4);

produtoNoAr = false;
assert.equal((await enviar({ email: "a@exemplo.com" })).status, 200);
assert.match(emails.at(-1).subject, /FORA da lista/);
emailNoAr = false;
assert.equal((await enviar({ email: "b@exemplo.com" })).status, 502);
produtoNoAr = true;
assert.equal((await enviar({ email: "c@exemplo.com" })).status, 200);
emailNoAr = true;

for (const chave of ["chave-errada-de-teste-com-32-letras", ""]) {
  process.env.VESTIBULARES_CHAVE_SITE = chave;
  const antes = pedidos.length;
  await enviar({ email: "d@exemplo.com" });
  assert.equal(pedidos.length, antes, "sem a chave certa não grava");
  assert.match(emails.at(-1).subject, /FORA da lista/);
}
process.env.VESTIBULARES_CHAVE_SITE = CHAVE;

const seguidos = [];
for (let i = 0; i < 6; i++) {
  seguidos.push((await enviar({ email: `s${i}@exemplo.com` }, "mesmo")).status);
}
assert.deepEqual(seguidos, [200, 200, 200, 200, 200, 429]);

console.log("Lista de espera: tudo certo.");
process.exit(0);
