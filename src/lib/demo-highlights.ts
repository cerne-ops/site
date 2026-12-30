export type DemoHighlight = {
  /** Nome oficial e área, iguais aos de Agentes/*.md. Conferidos por qa:demo-results. */
  agentName: string;
  agentGroup: string;
  tab: string;
  icon:
    | "nota"
    | "orcamento"
    | "contrato"
    | "lista"
    | "grafico"
    | "pessoas"
    | "calendario"
    | "alerta"
    | "mensagem"
    | "estoque";
  /** Título da entrada contextual. A segunda parte recebe o destaque. */
  title: [string, string];
  subtitle?: string;
  /** Conclusão do exemplo. O trecho do meio recebe o destaque. */
  headline: [string, string, string];
  rows: { label: string; value: string }[];
  /** Documentos da ilustração. O último é o que recebe a lupa. */
  docs: { label: string; value: string }[];
  shareText?: string;
};

/**
 * Resumos das três tarefas da abertura da Home. Os dos demais Agentes ficam em
 * demo-highlights-catalog.ts, carregado só na demo e na busca por tarefa.
 * Todo número e toda conclusão vêm do resultado em core-demo-golden-results.
 */
export const DEMO_HIGHLIGHTS: Record<string, DemoHighlight> = {
  "validador-de-nfe": {
    agentName: "Validador de NFe",
    agentGroup: "Contabilidade e Fiscal",
    tab: "Conferir nota fiscal",
    icon: "nota",
    title: ["Confira a nota fiscal", "antes de pagar."],
    subtitle: "A IA compara a nota com o pedido e mostra as diferenças.",
    headline: ["A nota veio", "R$\u00a0950", "acima do pedido."],
    rows: [
      { label: "Preço do monitor", value: "+ R$\u00a0250" },
      { label: "10 cabos a mais", value: "+ R$\u00a0500" },
      { label: "Frete fora do pedido", value: "+ R$\u00a0200" },
    ],
    docs: [
      { label: "Pedido", value: "R$\u00a014.500" },
      { label: "Nota fiscal", value: "R$\u00a015.450" },
    ],
    shareText: "Veja a IA conferir uma nota fiscal com o pedido de compra.",
  },
  "comparador-de-orcamentos-de-fornecedores": {
    agentName: "Comparador de Orçamentos de Fornecedores",
    agentGroup: "Financeiro e Administrativo",
    tab: "Comparar orçamentos",
    icon: "orcamento",
    title: ["Compare o custo total", "das propostas."],
    headline: [
      "Com o frete, o fornecedor C tem o menor custo total,",
      "R$\u00a02.290.",
      "",
    ],
    rows: [
      { label: "Fornecedor A", value: "R$\u00a02.300" },
      { label: "Fornecedor B", value: "R$\u00a02.360" },
      { label: "Fornecedor C", value: "R$\u00a02.290" },
    ],
    docs: [
      { label: "Fornecedor A", value: "R$\u00a02.300" },
      { label: "Fornecedor C", value: "R$\u00a02.290" },
    ],
  },
  "analisador-de-contratos-extrator-de-clausulas-criticas": {
    agentName: "Analisador de Contratos (Extrator de Cláusulas Críticas)",
    agentGroup: "Gestão e Produtividade do Gestor",
    tab: "Analisar contratos",
    icon: "contrato",
    title: ["Veja quais cláusulas", "merecem atenção."],
    headline: [
      "O contrato trata dados pessoais",
      "sem definir responsabilidades.",
      "",
    ],
    rows: [
      { label: "Dados pessoais", value: "Risco alto" },
      { label: "Renovação automática", value: "Risco médio" },
      { label: "Atendimento sem penalidade", value: "Risco médio" },
    ],
    docs: [
      { label: "Contrato", value: "12 meses" },
      { label: "Dados pessoais", value: "Risco alto" },
    ],
  },
};

export const HOME_DEMO_SLUG = "validador-de-nfe";

/** Tarefas com aba na abertura. As outras são alcançadas pela busca. */
export const HOME_TASK_SLUGS = Object.keys(DEMO_HIGHLIGHTS);

/** Caminho vigente do teste grátis. Cadastro e Trial não mudam aqui. */
export const DEMO_TRIAL_URL = "https://cerneops.com.br/planos/trial";

/**
 * Número de WhatsApp em que a Cerne atende, só com dígitos e código do país.
 * Vazio: o botão não aparece.
 */
const DEMO_WHATSAPP_NUMBER = "5512997171887";

export function getDemoWhatsappUrl(agentName: string) {
  if (!DEMO_WHATSAPP_NUMBER) return null;
  const message = `Vi o exemplo do ${agentName} e quero saber mais`;
  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getDemoShareText(slug: string, agentName: string) {
  return (
    DEMO_HIGHLIGHTS[slug]?.shareText ??
    `Veja um exemplo pronto do ${agentName}, com dados fictícios e sem cadastro.`
  );
}
