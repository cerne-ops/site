/*
 * Alguns nomes e descrições de agentes chegam sem acento do catálogo.
 * A correção só vale enquanto o texto recebido for o mesmo, a menos dos acentos:
 * se o catálogo mudar o texto, prevalece o do catálogo.
 */
const ACCENTED_TEXTS = [
  "Analisador de Contratos (Cláusulas Críticas)",
  "Analisador de Objeções de Vendas",
  "Analisador de Relatórios de Inspeção",
  "Analisador de Sentimento de Avaliações",
  "Analista de Enquadramento Tributário Simples",
  "Comparador de Orçamentos de Fornecedores",
  "Conciliador de Extrato Bancário Simples",
  "Conferente de Documentação de Admissão",
  "Estruturador de Prontuários e Evolução Clínica",
  "Extrator de Prazos e Intimações",
  "Gerador de Argumentário de Vendas",
  "Gerador de Diário de Obra",
  "Gerador de Parecer Jurídico",
  "Gerador de Plano de Ação",
  "Gerador de Plano de Segurança",
  "Gerador de Receita Médica",
  "Gerador de Relatório Executivo",
  "Gerador de Respostas para Dúvidas Frequentes (FAQ)",
  "Gerador de Resumo de Obrigações Acessórias",
  "Planejador de Conteúdo para Redes Sociais",
  "Previsão de Demanda",
  "Selecionador e Ranqueador de Currículos",
  "Sintetizador de Jurisprudência",
  "Sintetizador de Reuniões e Gerador de Atas",
  "Tradutor de Manuais Técnicos e POPs",
  "Triador de Guias de Convênio",
  "Adapta receitas para rendimento, ingredientes e restrições informadas, com premissas e revisão humana; não substitui responsável técnico.",
  "Analisa preços de concorrentes a partir de dados permitidos e revisáveis; não executa scraping livre sem política explícita.",
  "Apoia revisão operacional de BPF com evidências informadas; não emite laudo, certificação ou conformidade sanitária definitiva.",
  "Calcula perdas, sobras e impacto operacional com base nos dados informados; separa evidências, hipóteses e incertezas.",
  "Sugere cardápios para eventos considerando público, restrições, custos e operação; não garante margem, demanda ou aceitação.",
  "Estrutura fichas técnicas revisáveis para produtos alimentícios, com custos, ingredientes, alérgenos e premissas.",
  "Gera estrutura revisável de rótulo nutricional com premissas e alertas; não substitui nutricionista ou responsável técnico.",
  "Apoia priorização de estoque perecível por validade, risco de perda e ações operacionais revisáveis.",
  "Apoia planejamento de compras de ingredientes com estoque, validade e produção informados; não define compra ideal como certeza.",
  "Apoia planejamento diário de produção com capacidade, estoque, prioridades e gargalos informados.",
];

export function withoutAccents(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const accentedByPlainText = new Map(
  ACCENTED_TEXTS.map((text) => [withoutAccents(text), text]),
);

export function restoreAccents(text: string | null | undefined) {
  if (!text) return text ?? null;
  return accentedByPlainText.get(text.trim()) ?? text;
}
