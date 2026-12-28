export const ANOS_ESCOLARES = [
  "1º ano",
  "2º ano",
  "3º ano",
  "Cursinho",
] as const;

export type Cadastro = {
  nome: string;
  email: string;
  whatsapp: string;
  ano: string;
  para: "mim" | "filho";
};

/** Confere e limpa o que veio do formulário. Devolve um texto pronto para a tela quando algo falta. */
export function lerCadastro(
  dados: Record<string, unknown>,
): { cadastro: Cadastro } | { erro: string } {
  const texto = (valor: unknown, maximo: number) =>
    typeof valor === "string"
      ? valor.replace(/\s+/g, " ").trim().slice(0, maximo)
      : "";

  const nome = texto(dados.nome, 120);
  const email = texto(dados.email, 160).toLowerCase();
  const whatsapp = texto(dados.whatsapp, 30);
  const ano = texto(dados.ano, 20);
  const para = dados.para;

  if (nome.length < 3) return { erro: "Escreva o nome completo." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { erro: "Confira o e-mail." };
  }
  const digitos = whatsapp.replace(/\D/g, "").length;
  if (whatsapp && (digitos < 10 || digitos > 15)) {
    return { erro: "Confira o WhatsApp, com DDD." };
  }
  if (!(ANOS_ESCOLARES as readonly string[]).includes(ano)) {
    return { erro: "Escolha o ano escolar do aluno." };
  }
  if (para !== "mim" && para !== "filho") {
    return { erro: "Diga para quem é o acesso." };
  }
  if (dados.maior !== true) {
    return {
      erro: "O cadastro precisa ser feito por uma pessoa com 18 anos ou mais.",
    };
  }
  return { cadastro: { nome, email, whatsapp, ano, para } };
}

/** Até `maximo` envios por endereço dentro da janela. Vive na memória do processo. */
export function criarLimite(maximo: number, janelaMs: number) {
  const envios = new Map<string, number[]>();
  return (chave: string, agora = Date.now()) => {
    for (const [outra, horas] of envios) {
      if (horas[horas.length - 1] <= agora - janelaMs) envios.delete(outra);
    }
    const recentes = (envios.get(chave) ?? []).filter(
      (hora) => hora > agora - janelaMs,
    );
    if (recentes.length >= maximo) return false;
    envios.set(chave, [...recentes, agora]);
    return true;
  };
}
