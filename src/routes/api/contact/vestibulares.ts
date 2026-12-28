import { createFileRoute } from "@tanstack/react-router";
import { criarLimite, lerCadastro, type Cadastro } from "@/lib/lista-espera";

const AVISO_PARA = "contato@cerneops.com.br";
const TAMANHO_MAXIMO = 8 * 1024;
const ESPERA_MS = 20_000;

const podeEnviar = criarLimite(5, 10 * 60 * 1000);

type ResultadoPlanilha = "novo" | "repetido" | "falhou";

export const Route = createFileRoute("/api/contact/vestibulares")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const endereco = request.headers.get("x-real-ip") || "local";
        if (!podeEnviar(endereco)) {
          return erro("Muitos envios seguidos. Aguarde alguns minutos.", 429);
        }

        let dados: Record<string, unknown>;
        try {
          const corpo = await request.text();
          if (corpo.length > TAMANHO_MAXIMO) throw new Error("grande demais");
          dados = JSON.parse(corpo);
          if (!dados || typeof dados !== "object") throw new Error("formato");
        } catch {
          return erro("Não foi possível ler o cadastro.", 400);
        }

        // Campo invisível preenchido: envio automático. Responde igual, sem gravar.
        if (dados.assunto) return Response.json({ ok: true });

        const lido = lerCadastro(dados);
        if ("erro" in lido) return erro(lido.erro, 400);

        const planilha = await gravarNaPlanilha(lido.cadastro);
        if (planilha === "repetido") return Response.json({ ok: true });

        // Se a planilha falhar, o aviso leva o cadastro e nada se perde.
        const avisou = await avisar(lido.cadastro, planilha === "novo");
        if (planilha === "falhou" && !avisou) {
          return erro("Não foi possível enviar agora.", 502);
        }
        return Response.json({ ok: true });
      },
    },
  },
});

async function gravarNaPlanilha(
  cadastro: Cadastro,
): Promise<ResultadoPlanilha> {
  const url = (process.env.VESTIBULARES_LISTA_URL || "").trim();
  const chave = (process.env.VESTIBULARES_LISTA_CHAVE || "").trim();
  if (!url || !chave) {
    console.warn("[site/contact/vestibulares] planilha não configurada");
    return "falhou";
  }

  try {
    const resposta = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chave, ...cadastro }),
      signal: AbortSignal.timeout(ESPERA_MS),
    });
    // O Google responde 200 até quando o script falha: vale o conteúdo.
    const retorno = JSON.parse(await resposta.text()) as {
      ok?: boolean;
      repetido?: boolean;
    };
    if (retorno.ok !== true) throw new Error("recusado");
    return retorno.repetido ? "repetido" : "novo";
  } catch (falha) {
    console.warn("[site/contact/vestibulares] planilha falhou", {
      motivo: falha instanceof Error ? falha.name : "desconhecido",
    });
    return "falhou";
  }
}

async function avisar(cadastro: Cadastro, naPlanilha: boolean) {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  const from = (
    process.env.RESEND_FROM_EMAIL ||
    process.env.RESEND_FROM ||
    ""
  ).trim();
  if (!apiKey || !from) {
    console.warn("[site/contact/vestibulares] Resend não configurado");
    return false;
  }

  try {
    const resposta = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
        "Content-Type": "application/json",
        "User-Agent": "CerneOps-Site/1.0",
      },
      body: JSON.stringify({
        from,
        to: [AVISO_PARA],
        reply_to: cadastro.email,
        subject: naPlanilha
          ? "Vestibulares: novo nome na lista de espera"
          : "Vestibulares: cadastro FORA da planilha, incluir à mão",
        text: [
          naPlanilha
            ? "Novo cadastro na lista de espera do Vestibulares."
            : "A planilha não respondeu. Inclua este cadastro à mão.",
          "",
          `Nome: ${cadastro.nome}`,
          `E-mail: ${cadastro.email}`,
          `WhatsApp: ${cadastro.whatsapp || "não informado"}`,
          `Ano escolar: ${cadastro.ano}`,
          `Acesso para: ${cadastro.para === "mim" ? "a própria pessoa" : "filho ou filha"}`,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(ESPERA_MS),
    });
    if (!resposta.ok) {
      console.warn("[site/contact/vestibulares] Resend falhou", {
        status: resposta.status,
      });
    }
    return resposta.ok;
  } catch {
    console.warn("[site/contact/vestibulares] Resend não respondeu");
    return false;
  }
}

function erro(message: string, status: number) {
  return Response.json({ ok: false, message }, { status });
}
