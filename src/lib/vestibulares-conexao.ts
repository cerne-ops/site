// Inclui o pedido na lista de espera do produto Vestibulares, no mesmo servidor. Só no servidor.
// O contrato está em docs/conexao-admin.md, no repositório cerne-vestibulares.
import { createHash, createHmac, randomBytes } from "node:crypto";
import type { Cadastro } from "@/lib/lista-espera";

const ENDERECO = "http://127.0.0.1:4180";
const CAMINHO = "/interno/v1/site/pedidos";
const ESPERA_MS = 8_000;
const ANOS: Record<string, string> = {
  "1º ano": "1",
  "2º ano": "2",
  "3º ano": "3",
  Cursinho: "cursinho",
};

export async function incluirPedido(
  cadastro: Cadastro,
): Promise<"novo" | "repetido" | "falhou"> {
  const chave = (process.env.VESTIBULARES_CHAVE_SITE || "").trim();
  if (!chave) {
    console.warn("[site/contact/vestibulares] lista não configurada");
    return "falhou";
  }

  const corpo = JSON.stringify({ ...cadastro, ano: ANOS[cadastro.ano] });
  const hora = String(Math.floor(Date.now() / 1000));
  const unico = randomBytes(24).toString("base64url");
  const assinatura = createHmac("sha256", chave)
    .update(
      [
        "vestibulares-admin-v1",
        "POST",
        CAMINHO,
        createHash("sha256").update(corpo).digest("hex"),
        hora,
        unico,
      ].join("\n"),
    )
    .digest("hex");

  try {
    const resposta = await fetch(ENDERECO + CAMINHO, {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        "x-vestibulares-hora": hora,
        "x-vestibulares-unico": unico,
        "x-vestibulares-assinatura": assinatura,
      },
      body: corpo,
      signal: AbortSignal.timeout(ESPERA_MS),
    });
    if (!resposta.ok) throw new Error(`status ${resposta.status}`);
    const retorno = (await resposta.json()) as {
      ok?: boolean;
      repetido?: boolean;
    };
    if (retorno.ok !== true) throw new Error("recusado");
    return retorno.repetido ? "repetido" : "novo";
  } catch (falha) {
    console.warn("[site/contact/vestibulares] lista falhou", {
      motivo: falha instanceof Error ? falha.message : "desconhecido",
    });
    return "falhou";
  }
}
