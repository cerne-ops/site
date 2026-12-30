import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type Ref,
} from "react";
import {
  AlertCircle,
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  CircleCheck,
  FileText,
  Loader2,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { getAgentPages, getAgentSlugByName } from "@/lib/agent-pages";
import { trackDemo, type DemoEvent } from "@/lib/analytics";
import {
  DemoShowcase,
  OpeningTitle,
  showcaseActionClass,
} from "@/components/site/DemoShowcase";
import {
  DEMO_HIGHLIGHTS,
  DEMO_TRIAL_URL,
  getDemoWhatsappUrl,
  type DemoHighlight,
} from "@/lib/demo-highlights";
import { DEMO_HIGHLIGHTS_CATALOG } from "@/lib/demo-highlights-catalog";
import {
  hasMeaningfulResultValue,
  isTechnicalResultKey,
  normalizeResultKey,
  resultLabel,
  resultValueText,
  structuredResultToText,
} from "@/lib/demo-result-labels";
import { DEMO_SCENARIOS } from "@/lib/demo-scenarios";
import { fetchLandingPlans } from "@/lib/plans";

type DemoAgent = {
  id: string;
  title: string;
  slug?: string;
  description: string;
  group: string;
  problem: string;
  operation: string;
  delivery: string;
  status: string;
};

type DemoField = {
  key: string;
  label: string;
  placeholder: string;
  rows: number;
  value: string;
};

type DemoResult = {
  title: string;
  reviewNotice: string;
  inputReference: Array<{ label: string; value: string }>;
  output: string;
  structuredResult?: unknown;
};

type GoldenSnapshot = {
  agentCode: string;
  title: string;
  output: string;
  structuredResult?: unknown;
};

const SPECIAL_GROUPS: Record<string, string> = {
  rh_departamento_pessoal: "Recursos Humanos e Departamento Pessoal",
  vendas_comercial: "Vendas e Comercial",
  financeiro_administrativo: "Financeiro e Administrativo",
  atendimento_relacionamento: "Atendimento e Relacionamento com Cliente",
  operacao_logistica: "Operação e Logística",
  gestao_produtividade_gestor: "Gestão e Produtividade do Gestor",
};

function normalizeGroupLabel(raw: string) {
  const key = raw.trim().toLowerCase();
  if (SPECIAL_GROUPS[key]) return SPECIAL_GROUPS[key];
  return (
    raw
      .replace(/_/g, " ")
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
      .join(" ") || "Sem grupo"
  );
}

function normalizeAgentsFromPlans(plans: Array<Record<string, unknown>>) {
  const byKey = new Map<string, DemoAgent>();

  for (const plan of plans) {
    const planAgents = Array.isArray(plan.agents)
      ? (plan.agents as Array<Record<string, unknown>>)
      : [];

    for (const rawAgent of planAgents) {
      const title = String(rawAgent.name ?? "").trim();
      if (!title) continue;

      const groupName = String(rawAgent.group_name ?? "").trim();
      const group =
        groupName || normalizeGroupLabel(String(rawAgent.group ?? "Sem grupo"));
      const key = `${title.toLowerCase()}::${group.toLowerCase()}`;

      if (byKey.has(key)) continue;
      byKey.set(key, {
        id: key,
        title,
        slug: getAgentSlugByName(title),
        group,
        description:
          String(rawAgent.description ?? "").trim() ||
          "Agente especializado para organizar uma rotina operacional.",
        problem:
          String(rawAgent.problem ?? "").trim() ||
          "Reduz trabalho manual e dispersão de informações.",
        operation:
          String(rawAgent.operation ?? "").trim() ||
          "Recebe informações fornecidas pelo usuário em texto estruturado.",
        delivery:
          String(rawAgent.delivery ?? "").trim() ||
          "Entrega uma saída estruturada, revisável e acionável.",
        status: String(rawAgent.status ?? "ativo")
          .trim()
          .toLowerCase(),
      });
    }
  }

  return Array.from(byKey.values()).sort((a, b) =>
    a.title.localeCompare(b.title, "pt-BR"),
  );
}

function getLocalFallbackAgents() {
  return getAgentPages().map((page) => {
    const firstParagraph = page.blocks.find(
      (block) => block.type === "paragraph",
    );
    return {
      id: `${page.agentName.toLowerCase()}::${page.agentGroup.toLowerCase()}`,
      title: page.agentName,
      slug: page.slug,
      description:
        firstParagraph?.type === "paragraph"
          ? firstParagraph.text
          : page.metaDescription,
      group: page.agentGroup,
      problem: "Reduz trabalho manual e dispersão de informações.",
      operation:
        "Recebe informações fornecidas pelo usuário em texto estruturado.",
      delivery: "Entrega uma saída estruturada, revisável e acionável.",
      status: "ativo",
    } satisfies DemoAgent;
  });
}

const INITIAL_AGENT_CODE = "analisador_kpis";

function normalizeDemoKey(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function normalizeDemoBaseKey(value: string) {
  return normalizeDemoKey(value.replace(/\([^)]*\)/g, " "));
}

function getDemoScenario(agent: DemoAgent) {
  const key = normalizeDemoKey(agent.title);
  const exactScenario = DEMO_SCENARIOS.find(
    (scenario) => normalizeDemoKey(scenario.title) === key,
  );
  if (exactScenario) return exactScenario;

  const baseKey = normalizeDemoBaseKey(agent.title);
  return DEMO_SCENARIOS.find(
    (scenario) => normalizeDemoBaseKey(scenario.title) === baseKey,
  );
}

function getGoldenResult(
  agent: DemoAgent,
  snapshots: readonly GoldenSnapshot[],
) {
  const agentCode = getDemoScenario(agent)?.agentCode;
  return snapshots.find((snapshot) => snapshot.agentCode === agentCode);
}

function isInitialAgent(agent: DemoAgent) {
  return getDemoScenario(agent)?.agentCode === INITIAL_AGENT_CODE;
}

function parseStructuredOutput(output: string): unknown {
  if (!/^\s*[{[]/.test(output)) return undefined;
  try {
    return JSON.parse(output) as unknown;
  } catch {
    return undefined;
  }
}

function createFields(agent: DemoAgent): DemoField[] {
  const scenario = getDemoScenario(agent);
  if (!scenario) return [];
  const fields = scenario.fields as ReadonlyArray<{
    key: string;
    label?: string;
    rows?: string | number;
    placeholder?: string;
  }>;
  const values = scenario.values as Record<string, unknown>;

  return fields.flatMap((field) => {
    const value = values[field.key];
    if (value === undefined || value === null || String(value).trim() === "") {
      return [];
    }
    const rows = Math.max(4, Math.min(14, Number(field.rows) || 8));
    return [
      {
        key: field.key,
        label: field.label || field.key,
        rows,
        placeholder: field.placeholder || "",
        value: String(value),
      },
    ];
  });
}

function createDemoResult(
  agent: DemoAgent,
  fields: DemoField[],
  golden: GoldenSnapshot,
): DemoResult {
  return {
    title: `${agent.title}: resultado da demonstração`,
    reviewNotice:
      "Exemplo ilustrativo, com dados fictícios e resultado revisado. Revise antes de qualquer uso operacional.",
    inputReference: fields.map(({ label, value }) => ({ label, value })),
    output: golden.output,
    structuredResult:
      golden.structuredResult ?? parseStructuredOutput(golden.output),
  };
}

const NARRATIVE_FIELD_HINTS = new Set([
  "analise",
  "análise",
  "categoria",
  "conclusao",
  "conclusão",
  "conteudo",
  "conteúdo",
  "descricao",
  "descrição",
  "fonte",
  "id_objecao",
  "insight",
  "texto",
  "texto_trecho",
  "resposta",
  "resumo",
  "resumo_geral",
  "topico",
  "topicos",
  "resumo_executivo",
  "recomendacao",
  "recomendacoes",
  "recomendacoes",
  "relatorio_executivo",
  "mensagem",
  "observacao",
  "observacoes",
  "observações",
  "avaliação",
  "avaliacao",
  "beneficio",
  "benefício",
  "beneficios",
  "beneficio",
  "benefícios",
  "recomendacao",
  "recomendacoes",
  "recomendação",
  "recomendações",
]);

const TITLE_FIELD_HINTS = new Set([
  "titulo",
  "nome_produto",
  "item_description",
  "supplier_name",
  "assunto",
  "topico",
  "documento",
  "nome_emissor",
  "local",
  "pergunta",
  "criterion",
  "veiculo_id",
  "tese",
]);

function isTitleField(fieldKey: string) {
  return TITLE_FIELD_HINTS.has(normalizeResultKey(fieldKey));
}

function findRecordTitle(item: Record<string, unknown>): string | null {
  const titleCandidate = Object.entries(item).find(([key, value]) => {
    if (!isTitleField(key)) return false;
    return isNonEmptyString(value) || typeof value === "number";
  });
  return titleCandidate ? String(titleCandidate[1]) : null;
}

function renderRecordCardsAsSections(
  records: Array<Record<string, unknown>>,
  baseDepth: number,
  archetype: "analitico" | "tabular" | "documental",
  options: { titlePrefix?: string } = {},
) {
  return (
    <div className="space-y-3">
      {records.map((item, index) => {
        const detectedTitle = findRecordTitle(item);
        const fallbackTitle = options.titlePrefix
          ? `${options.titlePrefix} ${index + 1}`
          : `Item ${index + 1}`;
        return (
          <article
            key={`${options.titlePrefix || "item"}-${index}`}
            className="rounded-lg border border-border bg-background/60 p-4"
          >
            <h5 className="text-sm font-semibold text-foreground/90">
              {detectedTitle?.trim() || fallbackTitle}
            </h5>
            <dl className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {Object.entries(item)
                .filter(
                  ([key, itemValue]) =>
                    !isTechnicalResultKey(key) &&
                    hasMeaningfulResultValue(itemValue) &&
                    String(itemValue) !== detectedTitle,
                )
                .map(([key, itemValue]) => (
                  <div key={key} className="min-w-0">
                    <dt className="text-xs font-medium text-muted-foreground">
                      {resultLabel(key)}
                    </dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-foreground/80">
                      <ResultJsonValue
                        value={itemValue}
                        fieldKey={key}
                        depth={baseDepth + 1}
                        archetype={archetype}
                      />
                    </dd>
                  </div>
                ))}
            </dl>
          </article>
        );
      })}
    </div>
  );
}

function hasNarrativeText(value: unknown): boolean {
  if (!isNonEmptyString(value)) return false;
  return (
    value.length > 160 ||
    value.includes("\n") ||
    value.includes("**") ||
    /\n/.test(value)
  );
}

function isLikelyMarkdownText(value: string) {
  const text = String(value)
    .replace(/<br\s*\/?/gi, "\n")
    .replace(/\r/g, "");
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  if (!lines.length) return false;

  if (lines.some((line) => /^#{1,6}\s+/.test(line))) return true;
  if (lines.some((line) => /^```/.test(line))) return true;
  if (lines.some((line) => /^(?:---|\*\*\*|___)$/.test(line))) return true;
  if (
    lines.some((line) =>
      /^\s*(?:[-*•]|\d+[.)]|✅|⚠️?|❌|☑️?|✓|✔️?|>)\s+/.test(line),
    )
  )
    return true;
  if (lines.some((line) => /^\*\*[^*]{2,120}:\*\*:?$/.test(line))) return true;

  if (
    lines.some((line, index) => {
      const next = lines[index + 1];
      return isMarkdownTableHeader(line) && isMarkdownTableDivider(next ?? "");
    })
  )
    return true;

  if (
    lines.length > 1 &&
    lines.every((line) =>
      /^(?:\*\*[^*]+\*\*:?.+|[-*•]\s+|\d+[.)]\s+|#{2,6}\s+)/.test(line),
    )
  )
    return true;

  return lines.some((line) => /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ].{0,100}:$/.test(line));
}
function recordFieldTextVolume(records: Array<Record<string, unknown>>) {
  let longValues = 0;
  let hasNarrativeField = false;

  for (const record of records) {
    for (const [key, itemValue] of Object.entries(record)) {
      if (typeof itemValue === "string") {
        if (NARRATIVE_FIELD_HINTS.has(key)) hasNarrativeField = true;
        if (itemValue.length > 180) longValues += 1;
      }
    }
  }

  return { longValues, hasNarrativeField };
}

function shouldRenderArrayAsCards(
  records: Array<Record<string, unknown>>,
  columns: string[],
) {
  if (records.length > 14) return false;
  if (columns.length > 7) return true;

  const { longValues, hasNarrativeField } = recordFieldTextVolume(records);
  if (hasNarrativeField) return true;
  if (longValues >= Math.max(1, Math.floor(records.length * 0.3))) return true;

  const shortRows = records.some((record) =>
    Object.values(record).some((value) => hasNarrativeText(value)),
  );
  if (shortRows) return true;

  const hasTextRichColumns = columns.some((column) => {
    const values = records
      .map((item) => item[column])
      .filter((value): value is string => isNonEmptyString(value));
    if (!values.length) return false;
    return values.some((value) => value.length > 140);
  });
  if (hasTextRichColumns) return true;

  return false;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function faqKeywordsFromValue(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => isNonEmptyString(item))
    .map((item) => item.trim())
    .filter(Boolean);
}

function FAQResultCoverage({
  coverage,
}: {
  coverage: Record<string, unknown>;
}) {
  const totalGeradas = String(coverage.total_perguntas_geradas ?? "-");
  const originais = String(coverage.perguntas_originais_cobertas ?? "-");
  const adicionais = String(coverage.perguntas_adicionais_sugeridas ?? "-");
  const nivelCobertura = String(coverage.nivel_cobertura ?? "-");
  const confiabilidade = String(coverage.confiabilidade_geral ?? "-");
  const observacoes = isNonEmptyString(coverage.observacoes)
    ? String(coverage.observacoes)
    : "";
  const categorias = faqKeywordsFromValue(coverage.categorias_identificadas);
  const topicos = faqKeywordsFromValue(coverage.topicos_cobertos);
  const gaps = faqKeywordsFromValue(coverage.gaps_identificados);
  const recomendacoes = faqKeywordsFromValue(coverage.recomendacoes);
  const fontes = faqKeywordsFromValue(coverage.fontes_utilizadas);

  return (
    <section className="rounded-lg border border-border bg-background/60 p-4">
      <h4 className="text-sm font-semibold text-foreground/90">
        Relatório de cobertura
      </h4>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-lg border border-border/70 bg-background/65 p-3">
          <p className="text-xs text-muted-foreground">Perguntas geradas</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {totalGeradas}
          </p>
        </article>
        <article className="rounded-lg border border-border/70 bg-background/65 p-3">
          <p className="text-xs text-muted-foreground">
            Perguntas do cenário original cobertas
          </p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {originais}
          </p>
        </article>
        <article className="rounded-lg border border-border/70 bg-background/65 p-3">
          <p className="text-xs text-muted-foreground">
            Perguntas adicionais sugeridas
          </p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {adicionais}
          </p>
        </article>
        <article className="rounded-lg border border-border/70 bg-background/65 p-3">
          <p className="text-xs text-muted-foreground">Nível de cobertura</p>
          <p className="mt-1 text-lg font-semibold text-foreground">
            {nivelCobertura}
          </p>
        </article>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <article className="rounded-lg border border-border/70 bg-background/55 p-3">
          <p className="text-xs text-muted-foreground">Confiabilidade geral</p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {confiabilidade}
          </p>
        </article>
        <article className="rounded-lg border border-border/70 bg-background/55 p-3">
          <p className="text-xs text-muted-foreground">Observações</p>
          <p className="mt-1 text-sm leading-6 text-foreground/90">
            {observacoes || "-"}
          </p>
        </article>
      </div>
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {categorias.length ? (
          <div className="rounded-lg border border-border/70 bg-background/50 p-3">
            <p className="text-xs text-muted-foreground">
              Categorias identificadas
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {categorias.map((categoria) => (
                <span
                  key={categoria}
                  className="rounded-full border border-border bg-background/80 px-2 py-1 text-xs text-foreground/90"
                >
                  {categoria}
                </span>
              ))}
            </div>
          </div>
        ) : null}
        <div className="rounded-lg border border-border/70 bg-background/50 p-3">
          <p className="text-xs text-muted-foreground">Fontes utilizadas</p>
          <div className="mt-2 space-y-2">
            {fontes.map((fontesItem) => (
              <a
                key={fontesItem}
                href={fontesItem}
                target="_blank"
                rel="noreferrer"
                className="block break-words text-sm text-circuit hover:underline"
              >
                {fontesItem}
              </a>
            ))}
          </div>
          {!fontes.length ? (
            <p className="text-sm text-foreground/75">-</p>
          ) : null}
        </div>
      </div>
      {topicos.length ? (
        <section className="mt-4 rounded-lg border border-border/70 bg-background/55 p-3">
          <p className="text-xs text-muted-foreground">Tópicos cobertos</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {topicos.map((topico) => (
              <span
                key={topico}
                className="rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground/85"
              >
                {topico}
              </span>
            ))}
          </div>
        </section>
      ) : null}
      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        {gaps.length ? (
          <section className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
            <p className="text-xs text-amber-200">Lacunas identificadas</p>
            <ul className="mt-2 space-y-1.5 pl-5 text-sm text-foreground/85">
              {gaps.map((gap) => (
                <li key={gap} className="list-disc">
                  {gap}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {recomendacoes.length ? (
          <section className="rounded-lg border border-circuit/35 bg-circuit/10 p-3">
            <p className="text-xs text-circuit">Recomendações</p>
            <ul className="mt-2 space-y-1.5 pl-5 text-sm text-foreground/85">
              {recomendacoes.map((item) => (
                <li key={item} className="list-disc">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </section>
  );
}

function FAQResultOutput({ value }: { value: Record<string, unknown> }) {
  const items = Array.isArray(value.faq_items) ? value.faq_items : [];
  const coverage = isResultRecord(value.relatorio_cobertura)
    ? value.relatorio_cobertura
    : null;
  const faqCards = items
    .filter(isResultRecord)
    .filter((item) => Object.keys(item).length > 0)
    .map((item) => item);

  return (
    <div className="space-y-4">
      {coverage ? <FAQResultCoverage coverage={coverage} /> : null}
      <section className="space-y-3">
        {faqCards.length ? (
          <h4 className="text-sm font-semibold text-foreground/90">
            Perguntas e respostas geradas
          </h4>
        ) : null}
        {faqCards.map((item, index) => {
          const pergunta = isNonEmptyString(item.pergunta)
            ? String(item.pergunta)
            : `Pergunta ${index + 1}`;
          const resposta = isNonEmptyString(item.resposta)
            ? String(item.resposta)
            : "-";
          const categoria = isNonEmptyString(item.categoria)
            ? String(item.categoria)
            : "";
          const fonte = isNonEmptyString(item.fonte) ? String(item.fonte) : "";
          const confianca = isNonEmptyString(item.confianca)
            ? String(item.confianca)
            : "-";
          const palavras = faqKeywordsFromValue(item.palavras_chave);
          return (
            <article
              key={`${pergunta}-${index}`}
              className="rounded-lg border border-border bg-background/60 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h5 className="text-base font-semibold text-foreground/90">
                  {pergunta}
                </h5>
                {categoria ? (
                  <span className="rounded-full border border-circuit/40 bg-circuit/10 px-2.5 py-1 text-xs font-medium text-circuit">
                    {categoria}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {resposta}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-full border border-border bg-background px-2 py-1 text-xs text-foreground/85">
                  Confiança: {confianca}
                </span>
              </div>
              {palavras.length ? (
                <div className="mt-3">
                  <p className="text-xs text-muted-foreground">
                    Palavras-chave
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {palavras.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border bg-surface px-2 py-1 text-xs text-foreground/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              {fonte ? (
                <p className="mt-3 text-xs text-muted-foreground">
                  Fonte:{" "}
                  <a
                    href={fonte}
                    className="text-circuit hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {fonte}
                  </a>
                </p>
              ) : null}
            </article>
          );
        })}
      </section>
    </div>
  );
}

function isLikelyFAQResult(value: unknown): value is Record<string, unknown> {
  if (!isResultRecord(value)) return false;

  const faqItems = (value as Record<string, unknown>).faq_items;
  if (!Array.isArray(faqItems) || faqItems.length === 0) return false;

  const firstItem = faqItems.find((item) => isResultRecord(item));
  if (!firstItem) return false;

  const normalizedKeys = new Set(
    Object.keys(firstItem).map((key) => key.toLowerCase()),
  );
  return normalizedKeys.has("pergunta") || normalizedKeys.has("resposta");
}

function isFAQResult(value: unknown): value is Record<string, unknown> {
  return isLikelyFAQResult(value);
}

function isResultRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isRecordLikeTable(value: unknown): value is Record<string, unknown>[] {
  if (!Array.isArray(value) || !value.length) return false;
  const rows = value.filter(hasMeaningfulResultValue);
  if (!rows.length) return false;
  if (rows.some((row) => !isResultRecord(row))) return false;
  return rows.every((row) =>
    Object.values(row).every(
      (cell) => cell === null || typeof cell !== "object",
    ),
  );
}

/** No celular, tabela com três colunas ou mais vira um cartão por linha. */
function ResultTable({
  caption,
  columns,
  rows,
  className = "",
}: {
  caption: string;
  columns: string[];
  rows: ReactNode[][];
  className?: string;
}) {
  const stacked = columns.length > 2;
  return (
    <div
      className={`overflow-x-auto rounded-lg border border-border ${className}`}
    >
      <table
        role="table"
        className={`w-full text-left text-sm ${stacked ? "max-sm:block" : ""}`}
      >
        <caption className="sr-only">{caption}</caption>
        <thead
          role="rowgroup"
          className={`bg-background/70 text-muted-foreground ${stacked ? "max-sm:sr-only" : ""}`}
        >
          <tr role="row">
            {columns.map((column, index) => (
              <th
                key={`${column}-${index}`}
                role="columnheader"
                scope="col"
                className="px-2 py-2 font-medium sm:whitespace-nowrap sm:px-3"
              >
                <InlineResultText text={column} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody
          role="rowgroup"
          className={`divide-y divide-border/55 ${stacked ? "max-sm:block" : ""}`}
        >
          {rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              role="row"
              className={stacked ? "max-sm:block max-sm:py-2" : ""}
            >
              {row.map((cell, index) => (
                <td
                  key={index}
                  role="cell"
                  className={`max-w-md whitespace-pre-wrap break-words px-2 py-2.5 align-top leading-6 text-foreground/80 sm:min-w-28 sm:px-3 ${
                    stacked
                      ? `max-sm:block max-sm:max-w-none max-sm:py-1 ${index === 0 ? "max-sm:font-semibold max-sm:text-foreground" : ""}`
                      : ""
                  }`}
                >
                  {stacked ? (
                    <span
                      aria-hidden="true"
                      className="block text-xs font-normal leading-5 text-muted-foreground sm:hidden"
                    >
                      <InlineResultText text={columns[index]} />
                    </span>
                  ) : null}
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ResultJsonValue({
  value,
  fieldKey,
  depth = 0,
  archetype = "documental",
}: {
  value: unknown;
  fieldKey?: string;
  depth?: number;
  archetype?: "analitico" | "tabular" | "documental";
}) {
  if (!hasMeaningfulResultValue(value)) return null;
  if (typeof value !== "object") {
    const text = resultValueText(value, fieldKey);
    if (typeof value === "boolean") {
      return (
        <span className="whitespace-pre-wrap break-words">
          {value ? "Sim" : "Não"}
        </span>
      );
    }
    if (isLikelyMarkdownText(text)) {
      return <MarkdownResultOutput output={text} />;
    }
    return <span className="whitespace-pre-wrap break-words">{text}</span>;
  }
  if (Array.isArray(value)) {
    const visibleItems = value.filter(hasMeaningfulResultValue);
    const primitiveItems = visibleItems.every(
      (item) => item === null || typeof item !== "object",
    );
    if (primitiveItems) {
      return (
        <ul className="space-y-2 text-sm text-muted-foreground">
          {visibleItems.map((item, index) => (
            <li key={index} className="flex gap-2 leading-6">
              <span aria-hidden="true" className="text-foreground/45">
                -
              </span>
              <span className="whitespace-pre-wrap break-words">
                {resultValueText(item)}
              </span>
            </li>
          ))}
        </ul>
      );
    }
    const records = visibleItems.filter(isResultRecord);
    const columns = Array.from(
      new Set(records.flatMap((item) => Object.keys(item))),
    ).filter(
      (column) =>
        !isTechnicalResultKey(column) &&
        records.some((item) => hasMeaningfulResultValue(item[column])),
    );
    const isFlatTable =
      records.length === visibleItems.length &&
      columns.length > 0 &&
      columns.length <= 8 &&
      records.every((item) =>
        Object.values(item).every(
          (cell) => cell === null || typeof cell !== "object",
        ),
      );
    const shouldRenderCards = shouldRenderArrayAsCards(records, columns);
    const isNarrativeRecords =
      isFlatTable &&
      records.some((item) =>
        Object.values(item).some(
          (cell) => typeof cell === "string" && cell.length > 180,
        ),
      );
    if (shouldRenderCards) {
      return (
        <div className="space-y-3">
          {renderRecordCardsAsSections(records, depth, archetype, {
            titlePrefix: "Item",
          })}
        </div>
      );
    }
    if (isNarrativeRecords) {
      return (
        <div className="space-y-3">
          {records.map((item, index) => {
            const titleEntry = Object.entries(item).find(([key]) =>
              /^(titulo|title|nome|name|id|codigo|código)$/.test(
                key.toLowerCase(),
              ),
            );
            return (
              <article
                key={index}
                className="rounded-lg border border-border bg-background/60 p-4"
              >
                <h5 className="text-sm font-semibold text-foreground/90">
                  {titleEntry ? String(titleEntry[1]) : `Item ${index + 1}`}
                </h5>
                <dl className="mt-3 grid gap-3 lg:grid-cols-2">
                  {Object.entries(item)
                    .filter(
                      ([key, itemValue]) =>
                        key !== titleEntry?.[0] &&
                        !isTechnicalResultKey(key) &&
                        hasMeaningfulResultValue(itemValue),
                    )
                    .map(([key, itemValue]) => (
                      <div key={key} className="min-w-0">
                        <dt className="text-xs font-medium text-muted-foreground">
                          {resultLabel(key)}
                        </dt>
                        <dd className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-foreground/80">
                          <ResultJsonValue
                            value={itemValue}
                            fieldKey={key}
                            depth={depth + 1}
                            archetype={archetype}
                          />
                        </dd>
                      </div>
                    ))}
                </dl>
              </article>
            );
          })}
        </div>
      );
    }
    if (isFlatTable) {
      return (
        <ResultTable
          caption="Dados estruturados do resultado do agente"
          className={depth === 0 ? "xl:col-span-2" : ""}
          columns={columns.map(resultLabel)}
          rows={records.map((row) =>
            columns.map((column) => (
              <ResultJsonValue
                key={column}
                value={row[column] ?? "-"}
                fieldKey={column}
                depth={depth + 1}
                archetype={archetype}
              />
            )),
          )}
        />
      );
    }
    return (
      <div className="space-y-3">
        {visibleItems.map((item, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-background/60 p-4"
          >
            <ResultJsonValue
              value={item}
              fieldKey={fieldKey}
              depth={depth + 1}
              archetype={archetype}
            />
          </div>
        ))}
      </div>
    );
  }
  const entries = Object.entries(value as Record<string, unknown>).filter(
    ([key, item]) =>
      !isTechnicalResultKey(key) && hasMeaningfulResultValue(item),
  );
  const rootText = (keys: string[]) => {
    if (depth !== 0) return undefined;
    const entry = entries.find(
      ([key, item]) =>
        keys.includes(key.toLowerCase()) && typeof item === "string",
    );
    return entry as [string, string] | undefined;
  };
  const rootTitle = rootText(["titulo", "title", "nome"]);
  const rootSummary = rootText([
    "resumo",
    "summary",
    "resumo_executivo",
    "sumario_executivo",
    "relatorio_executivo",
  ]);
  const rootNotice = rootText([
    "aviso_revisao",
    "aviso",
    "alerta",
    "disclaimer",
  ]);
  const reservedRootKeys = new Set(
    [rootTitle?.[0], rootSummary?.[0], rootNotice?.[0]].filter(Boolean),
  );
  const contentEntries = entries.filter(([key]) => !reservedRootKeys.has(key));
  const scalarEntries = contentEntries.filter(
    ([, item]) => item === null || typeof item !== "object",
  );
  const complexEntries = contentEntries.filter(
    ([, item]) => item !== null && typeof item === "object",
  );
  const tableEntries = complexEntries.filter(([, item]) =>
    isRecordLikeTable(item),
  );
  const nonTableEntries = complexEntries.filter(
    ([key]) => !tableEntries.some(([tableKey]) => tableKey === key),
  );
  const orderedComplexEntries =
    depth === 0 && archetype === "tabular"
      ? [...tableEntries, ...nonTableEntries]
      : complexEntries;
  const scalarLayoutClass =
    depth === 0 && archetype === "documental"
      ? "grid gap-3 sm:grid-cols-2"
      : `grid gap-3 ${
          scalarEntries.length > 1 ? "sm:grid-cols-2 xl:grid-cols-4" : ""
        }`;
  const complexLayoutClass =
    depth === 0 && archetype === "analitico"
      ? "grid gap-4 xl:grid-cols-2"
      : depth === 0
        ? "space-y-4"
        : "space-y-3";

  return (
    <div className="space-y-4">
      {rootNotice ? (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6 text-amber-100">
          {rootNotice[1]}
        </div>
      ) : null}
      {rootTitle || rootSummary ? (
        <section className="rounded-lg border border-border bg-background/60 p-4">
          {rootTitle ? (
            <h3 className="text-base font-semibold text-foreground">
              {rootTitle[1]}
            </h3>
          ) : null}
          {rootSummary ? (
            <p
              className={`${rootTitle ? "mt-2" : ""} whitespace-pre-wrap text-sm leading-6 text-muted-foreground`}
            >
              {rootSummary[1]}
            </p>
          ) : null}
        </section>
      ) : null}
      {scalarEntries.length ? (
        <dl className={scalarLayoutClass}>
          {scalarEntries.map(([key, item]) => (
            <div
              key={key}
              className="min-w-0 rounded-lg border border-border bg-background/60 p-3"
            >
              <dt className="text-xs text-muted-foreground">
                {resultLabel(key)}
              </dt>
              <dd className="mt-1 text-sm font-medium leading-6 text-foreground/90">
                <ResultJsonValue
                  value={item}
                  fieldKey={key}
                  depth={depth + 1}
                  archetype={archetype}
                />
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      <div className={complexLayoutClass}>
        {orderedComplexEntries.map(([key, item]) => {
          const warning = /risco|risk|limita|lacuna|inconsist|alerta/.test(
            key.toLowerCase(),
          );
          return (
            <section
              key={key}
              className={`min-w-0 rounded-lg border p-4 ${
                warning
                  ? "border-amber-500/30 bg-amber-500/10"
                  : "border-border bg-background/60"
              }`}
            >
              <h4 className="mb-3 text-sm font-semibold text-foreground/90">
                {resultLabel(key)}
              </h4>
              <div className="text-sm leading-6 text-muted-foreground">
                <ResultJsonValue
                  value={item}
                  fieldKey={key}
                  depth={depth + 1}
                  archetype={archetype}
                />
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

type MarkdownListItem = {
  text: string;
  depth: number;
  checked?: boolean;
  /** Número escrito no texto; a lista pode continuar depois de subitens. */
  number?: number;
};

type MarkdownBlock =
  | { kind: "heading"; level: number; text: string }
  | { kind: "paragraph"; text: string }
  | {
      kind: "list";
      ordered: boolean;
      items: MarkdownListItem[];
    }
  | { kind: "table"; columns: string[]; rows: string[][] }
  | { kind: "code"; language: string; content: string }
  | { kind: "quote"; text: string }
  | { kind: "divider" };

type MarkdownSection = {
  title?: string;
  level: number;
  blocks: MarkdownBlock[];
};

function splitMarkdownTableRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim().replace(/\s*<br\s*\/?>\s*/gi, "\n"));
}

function isMarkdownTableHeader(line: string) {
  const cells = splitMarkdownTableRow(line);
  return cells.length >= 2 && cells.every((cell) => cell.length > 0);
}

function isMarkdownTableRow(line: string) {
  const normalized = line.trim();
  const cells = splitMarkdownTableRow(normalized);
  return (
    normalized.includes("|") &&
    cells.length >= 2 &&
    cells.some((cell) => cell.trim().length > 0)
  );
}
function isMarkdownTableDivider(line: string) {
  const cells = splitMarkdownTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function plainHeading(text: string) {
  return text.replace(/[*`]/g, "").replace(/:$/, "").trim();
}

function parseMarkdownBlocks(output: string): MarkdownBlock[] {
  const lines = output
    .replace(/\r/g, "")
    .replace(/ {2,}\n/g, "\n\n")
    .split("\n")
    .flatMap((line) =>
      // Em tabela, <br> quebra a linha dentro da célula, não a tabela.
      line.trim().startsWith("|") ? [line] : line.split(/<br\s*\/?>/i),
    );
  const blocks: MarkdownBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const current = lines[index].trim();
    if (!current) {
      index += 1;
      continue;
    }
    if (current.startsWith("```")) {
      const language = current.slice(3).trim().toLowerCase();
      const content: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        content.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push({
        kind: "code",
        language,
        content: content.join("\n").trim(),
      });
      continue;
    }
    if (current.startsWith(">")) {
      const quoted: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith(">")) {
        quoted.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      blocks.push({ kind: "quote", text: quoted.join(" ") });
      continue;
    }
    if (/^(---|\*\*\*|___)$/.test(current)) {
      blocks.push({ kind: "divider" });
      index += 1;
      continue;
    }
    const heading = current.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      blocks.push({
        kind: "heading",
        level: heading[1].length,
        text: plainHeading(heading[2]),
      });
      index += 1;
      continue;
    }
    const emphasizedHeading = current.match(/^\*\*([^*]{2,120}):?\*\*:?$/);
    const uppercaseHeading =
      !isMarkdownTableRow(current) &&
      !/^(?:[-*•]|\d+[.)])\s/.test(current) &&
      !/^\*\*[^*]+:\*\*\s*\S/.test(current) &&
      current.length <= 100 &&
      /[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{3}/.test(current) &&
      current === current.toLocaleUpperCase("pt-BR") &&
      !/[.!?]$/.test(current);
    if (emphasizedHeading || uppercaseHeading) {
      blocks.push({
        kind: "heading",
        level: 3,
        text: plainHeading(emphasizedHeading?.[1] || current),
      });
      index += 1;
      continue;
    }
    if (/^\*\*[^*]{1,80}:\*\*\s*.+$/.test(current)) {
      blocks.push({ kind: "paragraph", text: current });
      index += 1;
      continue;
    }
    if (
      isMarkdownTableRow(current) &&
      index + 1 < lines.length &&
      isMarkdownTableDivider(lines[index + 1])
    ) {
      const columns = splitMarkdownTableRow(lines[index]);
      const rows: string[][] = [];
      index += 2;
      while (index < lines.length && isMarkdownTableRow(lines[index])) {
        rows.push(splitMarkdownTableRow(lines[index]));
        index += 1;
      }
      blocks.push({ kind: "table", columns, rows });
      continue;
    }
    const listPattern =
      /^(\s*)([-*•]|\d+[.)]|✅|⚠️?|❌|☑️?|✓|✔️?)\s+(?:\[([ xX])\]\s*)?(.+)$/;
    const listMatch = lines[index].match(listPattern);
    if (listMatch) {
      const ordered = /^\d+[.)]$/.test(listMatch[2]);
      const items: MarkdownListItem[] = [];
      while (index < lines.length) {
        const match = lines[index].match(listPattern);
        if (!match) break;
        items.push({
          text: match[4].trim(),
          number: /^\d/.test(match[2]) ? parseInt(match[2], 10) : undefined,
          depth: Math.min(
            3,
            Math.floor(match[1].replace(/\t/g, "  ").length / 2),
          ),
          checked:
            match[3] !== undefined
              ? match[3].toLowerCase() === "x"
              : /^(✅|☑️?|✓|✔️?)$/.test(match[2])
                ? true
                : undefined,
        });
        index += 1;
      }
      blocks.push({ kind: "list", ordered, items });
      continue;
    }
    const paragraph: string[] = [current];
    index += 1;
    while (index < lines.length) {
      const next = lines[index].trim();
      if (
        !next ||
        /^(---|\*\*\*|___)$/.test(next) ||
        next.startsWith("```") ||
        next.startsWith(">") ||
        /^(#{1,6})\s+/.test(next) ||
        /^(?:[-*•]|\d+[.)]|✅|⚠️?|❌|☑️?|✓|✔️?)\s+/.test(next) ||
        /^\*\*([^*]{2,120}):?\*\*:?$/.test(next) ||
        /^\*\*[^*]{1,80}:\*\*\s*.+$/.test(next) ||
        (isMarkdownTableRow(next) &&
          index + 1 < lines.length &&
          isMarkdownTableDivider(lines[index + 1]))
      ) {
        break;
      }
      paragraph.push(next);
      index += 1;
    }
    blocks.push({ kind: "paragraph", text: paragraph.join(" ") });
  }
  return blocks;
}

function groupMarkdownSections(blocks: MarkdownBlock[]): MarkdownSection[] {
  const sections: MarkdownSection[] = [];
  let current: MarkdownSection = { level: 0, blocks: [] };
  for (const block of blocks) {
    if (block.kind === "heading" && block.level <= 2) {
      if (current.title || current.blocks.length) sections.push(current);
      current = { title: block.text, level: block.level, blocks: [] };
    } else {
      current.blocks.push(block);
    }
  }
  if (current.title || current.blocks.length) sections.push(current);
  return sections;
}

function InlineResultText({ text }: { text: string }) {
  const fragments = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g);
  return (
    <>
      {fragments.map((fragment, index) => {
        if (fragment.startsWith("**") && fragment.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-foreground">
              {fragment.slice(2, -2)}
            </strong>
          );
        }
        if (fragment.startsWith("`") && fragment.endsWith("`")) {
          return (
            <code
              key={index}
              className="rounded bg-surface-elevated px-1.5 py-0.5 font-mono text-xs text-foreground"
            >
              {fragment.slice(1, -1)}
            </code>
          );
        }
        if (/^\*[^*]+\*$/.test(fragment)) {
          return <em key={index}>{fragment.slice(1, -1)}</em>;
        }
        return fragment;
      })}
    </>
  );
}

function resultTone(title = "") {
  const normalized = title.toLowerCase();
  if (/risco|limita|incerteza|alerta|atenção|atencao/.test(normalized))
    return "warning";
  if (/ação|acao|próximo|proximo|recomend|plano/.test(normalized))
    return "action";
  if (/síntese|sintese|resumo|consideraç/.test(normalized)) return "summary";
  return "default";
}

function ResultMarkdownBlocks({ blocks }: { blocks: MarkdownBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        if (block.kind === "divider")
          return <div key={index} className="border-t border-border/70" />;
        if (block.kind === "code") {
          if (block.language === "csv") {
            const [header = "", ...rows] = block.content.split("\n");
            const columns = header.split(",").map((cell) => cell.trim());
            return (
              <ResultMarkdownBlocks
                key={index}
                blocks={[
                  {
                    kind: "table",
                    columns,
                    rows: rows
                      .filter(Boolean)
                      .map((row) => row.split(",").map((cell) => cell.trim())),
                  },
                ]}
              />
            );
          }
          return (
            <div
              key={index}
              className="overflow-x-auto rounded-lg border border-border bg-background/80 p-4"
            >
              <pre className="min-w-max whitespace-pre font-mono text-xs leading-6 text-foreground/75">
                {block.content}
              </pre>
            </div>
          );
        }
        if (block.kind === "quote") {
          return (
            <blockquote
              key={index}
              className="rounded-r-lg border-l-2 border-circuit bg-background/60 px-4 py-3 text-sm italic leading-6 text-foreground/75"
            >
              <InlineResultText text={block.text} />
            </blockquote>
          );
        }
        if (block.kind === "heading") {
          return (
            <h4
              key={index}
              className="pt-1 font-display text-lg font-semibold leading-snug text-foreground"
            >
              {block.text}
            </h4>
          );
        }
        if (block.kind === "table") {
          return (
            <ResultTable
              key={index}
              caption="Tabela apresentada no resultado do agente"
              columns={block.columns}
              rows={block.rows.map((row) =>
                block.columns.map((_, columnIndex) => (
                  <InlineResultText
                    key={columnIndex}
                    text={row[columnIndex] || "-"}
                  />
                )),
              )}
            />
          );
        }
        if (block.kind === "list") {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List
              key={index}
              className="list-none space-y-2 pl-4 text-sm text-muted-foreground"
            >
              {block.items.map((item, itemIndex) => {
                const marker =
                  item.checked !== undefined
                    ? item.checked
                      ? "✓"
                      : "◯"
                    : null;
                const numberedPrefix =
                  item.number !== undefined ? `${item.number}.` : null;
                return (
                  <li
                    key={`${item.text}-${itemIndex}`}
                    className="leading-6"
                    style={{ marginLeft: `${item.depth * 16}px` }}
                  >
                    <span
                      className={
                        marker || numberedPrefix
                          ? "text-foreground/45"
                          : "hidden"
                      }
                    >
                      {marker ?? numberedPrefix}
                    </span>{" "}
                    <InlineResultText text={item.text} />
                  </li>
                );
              })}
            </List>
          );
        }
        const fact = block.text.match(/^\*\*([^*]+):\*\*\s*(.+)$/);
        if (fact) {
          return (
            <div
              key={index}
              className="rounded-lg border border-border bg-background/60 px-3 py-2.5 text-sm leading-6"
            >
              <span className="font-medium text-foreground">{fact[1]}:</span>{" "}
              <span className="text-muted-foreground">
                <InlineResultText text={fact[2]} />
              </span>
            </div>
          );
        }
        return (
          <p
            key={index}
            className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground"
          >
            <InlineResultText text={block.text} />
          </p>
        );
      })}
    </div>
  );
}

function MarkdownResultOutput({ output }: { output: string }) {
  const sections = groupMarkdownSections(parseMarkdownBlocks(output));
  const metricCandidates = sections.flatMap((section) =>
    section.blocks.flatMap((block) => {
      if (block.kind === "paragraph") {
        const fact = block.text.match(/^\*\*([^*]+):\*\*\s*(.+)$/);
        if (!fact || !/(?:\d|R\$|%)/.test(fact[2])) return [];
        const genericLabel = /^(variação|valor|status|resultado)$/i.test(
          fact[1].trim(),
        );
        return [
          {
            label:
              genericLabel && section.title
                ? section.title.replace(/^\d+(?:\.\d+)*\s*/, "")
                : fact[1].trim(),
            value: fact[2].trim(),
          },
        ];
      }
      if (block.kind === "table" && block.columns.length === 2) {
        return block.rows.flatMap((row) =>
          row[0] && row[1] && /(?:\d|R\$|%)/.test(row[1])
            ? [{ label: row[0], value: row[1] }]
            : [],
        );
      }
      return [];
    }),
  );
  const metrics = metricCandidates
    .filter((item) => item.label.length <= 52 && item.value.length <= 72)
    .filter(
      (item, index, all) =>
        all.findIndex((candidate) => candidate.label === item.label) === index,
    )
    .slice(0, 4);
  return (
    <div className="space-y-4">
      {metrics.length >= 2 ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div
              key={`${metric.label}-${metric.value}`}
              className="rounded-lg border border-border bg-background/60 p-3"
            >
              <p className="text-xs text-muted-foreground">
                <InlineResultText text={metric.label} />
              </p>
              <p className="mt-1 text-base font-semibold leading-6 text-foreground">
                <InlineResultText text={metric.value} />
              </p>
            </div>
          ))}
        </div>
      ) : null}
      {sections.map((section, index) => {
        const tone = resultTone(section.title);
        const toneClass =
          tone === "warning"
            ? "border-amber-500/30 bg-amber-500/10"
            : "border-border bg-background/60";
        return (
          <section
            key={`${section.title || "resultado"}-${index}`}
            className={`rounded-lg border p-4 ${toneClass}`}
          >
            {section.title ? (
              <div className="mb-3">
                <h3 className="text-sm font-semibold leading-tight text-foreground/90">
                  {section.title}
                </h3>
              </div>
            ) : null}
            <ResultMarkdownBlocks blocks={section.blocks} />
          </section>
        );
      })}
    </div>
  );
}

type ResultArchetype = "analitico" | "tabular" | "documental";

function inferResultArchetype(value: unknown, output: string): ResultArchetype {
  let flatRecordArrays = 0;
  let numericScalars = 0;
  const inspect = (item: unknown) => {
    if (Array.isArray(item)) {
      if (
        item.length > 0 &&
        item.every(
          (row) =>
            isResultRecord(row) &&
            Object.values(row).every(
              (cell) => cell === null || typeof cell !== "object",
            ),
        )
      )
        flatRecordArrays += 1;
      item.forEach(inspect);
      return;
    }
    if (!isResultRecord(item)) return;
    for (const child of Object.values(item)) {
      if (
        typeof child === "number" ||
        (typeof child === "string" &&
          /(?:^|\s)(?:R\$\s*)?\d+[\d.,]*%?(?:\s|$)/.test(child))
      )
        numericScalars += 1;
      else inspect(child);
    }
  };
  if (value !== undefined) inspect(value);
  const markdownTables = (() => {
    const lines = output.replace(/\r/g, "").split("\n");
    let count = 0;
    for (let i = 0; i < lines.length - 1; i += 1) {
      if (
        isMarkdownTableHeader(lines[i]) &&
        isMarkdownTableDivider(lines[i + 1])
      ) {
        count += 1;
      }
    }
    return count;
  })();
  if (flatRecordArrays > 0 || markdownTables >= 2) return "tabular";
  if (
    numericScalars >= 3 ||
    /\b(?:KPI|indicador|métrica|percentual)\b/i.test(output)
  )
    return "analitico";
  return "documental";
}

function CoreResultOutput({
  output,
  structuredResult,
}: {
  output: string;
  structuredResult?: unknown;
}) {
  const archetype = inferResultArchetype(structuredResult, output);
  if (structuredResult === null || structuredResult === undefined)
    return (
      <div data-result-archetype={archetype}>
        <MarkdownResultOutput output={output} />
      </div>
    );
  return (
    <div data-result-archetype={archetype}>
      {isFAQResult(structuredResult) ? (
        <FAQResultOutput value={structuredResult} />
      ) : (
        <ResultJsonValue value={structuredResult} archetype={archetype} />
      )}
    </div>
  );
}

function buildDemoResultText(result: DemoResult) {
  return [
    `# ${result.title}`,
    result.reviewNotice,
    "",
    "## Entradas utilizadas nesta simulação",
    ...result.inputReference.flatMap((input) => [
      `### ${input.label}`,
      input.value,
      "",
    ]),
    "## Resultado",
    result.structuredResult
      ? structuredResultToText(result.structuredResult)
      : result.output.replace(/<br\s*\/?>/gi, " "),
  ].join("\n");
}

function downloadDemoResult(result: DemoResult) {
  const blob = new Blob([buildDemoResultText(result)], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "cerneops-demo-resultado.txt";
  anchor.click();
  URL.revokeObjectURL(url);
}

function scrollToElement(element: HTMLElement | null) {
  element?.scrollIntoView({
    block: "start",
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

// Na demo todos os resumos entram juntos: o link direto precisa deles no servidor.
const ALL_HIGHLIGHTS: Record<string, DemoHighlight> = {
  ...DEMO_HIGHLIGHTS,
  ...DEMO_HIGHLIGHTS_CATALOG,
};

function trackAgent(event: DemoEvent, agent: DemoAgent) {
  trackDemo(event, {
    agentName: agent.title,
    agentSlug: agent.slug ?? "",
    agentGroup: agent.group,
  });
}

export function DemoWorkspace({ agentSlug }: { agentSlug?: string }) {
  // Com link direto, o agente já sai na primeira resposta do servidor.
  const [linkedAgent] = useState(() =>
    agentSlug
      ? getLocalFallbackAgents().find((agent) => agent.slug === agentSlug)
      : undefined,
  );
  const [agents, setAgents] = useState<DemoAgent[]>(
    linkedAgent ? [linkedAgent] : [],
  );
  const [isLoadingAgents, setIsLoadingAgents] = useState(true);
  const [hasAgentError, setHasAgentError] = useState(false);
  const [selectedId, setSelectedId] = useState(linkedAgent?.id ?? "");
  const [search, setSearch] = useState("");
  const [openGroups, setOpenGroups] = useState<Set<string>>(
    new Set(linkedAgent ? [linkedAgent.group] : []),
  );
  const [isListOpen, setIsListOpen] = useState(!linkedAgent);
  const [fields, setFields] = useState<DemoField[]>(() =>
    linkedAgent ? createFields(linkedAgent) : [],
  );
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [result, setResult] = useState<DemoResult | null>(null);
  const executionRef = useRef(0);
  const agentRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const analysisToggleRef = useRef<HTMLButtonElement>(null);
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  // Escolha vigente: a resposta do Admin não pode desfazer uma troca manual.
  const wantedSlugRef = useRef(linkedAgent?.slug);

  useEffect(() => {
    let alive = true;

    const loadAgents = async () => {
      try {
        const plans = await fetchLandingPlans();
        if (!alive) return;
        const nextAgents = plans
          ? normalizeAgentsFromPlans(plans)
          : getLocalFallbackAgents();
        const resolvedAgents = nextAgents.length
          ? nextAgents
          : getLocalFallbackAgents();
        const wantedSlug = wantedSlugRef.current;
        const localAgent =
          wantedSlug &&
          !resolvedAgents.some((agent) => agent.slug === wantedSlug)
            ? getLocalFallbackAgents().find(
                (agent) => agent.slug === wantedSlug,
              )
            : undefined;
        if (localAgent) resolvedAgents.push(localAgent);
        const preferredAgent =
          (wantedSlug
            ? resolvedAgents.find((agent) => agent.slug === wantedSlug)
            : resolvedAgents.find(isInitialAgent)) ?? resolvedAgents[0];
        setAgents(resolvedAgents);
        setSelectedId(preferredAgent?.id ?? "");
        setFields(preferredAgent ? createFields(preferredAgent) : []);
        setOpenGroups(
          preferredAgent ? new Set([preferredAgent.group]) : new Set(),
        );
        setHasAgentError(!plans);
      } catch {
        if (!alive) return;
        setAgents(getLocalFallbackAgents());
        setHasAgentError(true);
      } finally {
        if (alive) setIsLoadingAgents(false);
      }
    };

    void loadAgents();
    return () => {
      alive = false;
    };
  }, []);

  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === selectedId) ?? agents[0],
    [agents, selectedId],
  );

  const canRun = useMemo(
    () => fields.length > 0 && status !== "loading",
    [fields, status],
  );

  useEffect(() => {
    if (!selectedAgent) return;
    setSelectedId((current) => current || selectedAgent.id);
    setFields(createFields(selectedAgent));
    setOpenGroups((current) => {
      if (current.size) return current;
      return new Set([selectedAgent.group]);
    });
  }, [selectedAgent]);

  const openedAgent = isLoadingAgents ? undefined : selectedAgent;
  useEffect(() => {
    if (openedAgent) trackAgent("demo_agent_opened", openedAgent);
  }, [openedAgent]);

  useEffect(() => {
    if (result) scrollToElement(resultRef.current);
  }, [result]);

  const groupedAgents = useMemo(() => {
    const normalizedSearch = normalizeDemoKey(search);
    const groups = new Map<string, DemoAgent[]>();
    for (const agent of agents) {
      if (
        normalizedSearch &&
        !normalizeDemoKey(agent.title).includes(normalizedSearch) &&
        !normalizeDemoKey(agent.group).includes(normalizedSearch)
      ) {
        continue;
      }
      const current = groups.get(agent.group) ?? [];
      current.push(agent);
      groups.set(agent.group, current);
    }
    return Array.from(groups.entries()).sort(([a], [b]) =>
      a.localeCompare(b, "pt-BR"),
    );
  }, [agents, search]);

  const showAgent = (agent: DemoAgent) => {
    executionRef.current += 1;
    wantedSlugRef.current = agent.slug;
    setIsAnalysisOpen(false);
    setSelectedId(agent.id);
    setFields(createFields(agent));
    setResult(null);
    setStatus("idle");
    setOpenGroups((current) => new Set(current).add(agent.group));
  };

  const selectAgent = (agent: DemoAgent) => {
    showAgent(agent);
    if (linkedAgent) setIsListOpen(false);
    window.requestAnimationFrame(() => {
      if (openingRef.current) {
        scrollToElement(openingRef.current);
        return;
      }
      const top = agentRef.current?.getBoundingClientRect().top ?? 0;
      const isVisible = top >= 0 && top < window.innerHeight / 2;
      if (!isVisible) scrollToElement(agentRef.current);
    });
  };

  const selectTask = (slug: string) => {
    const known = agents.find((agent) => agent.slug === slug);
    const agent =
      known ?? getLocalFallbackAgents().find((item) => item.slug === slug);
    if (!agent) return;
    if (!known) setAgents((current) => [...current, agent]);
    showAgent(agent);
  };

  const closeAnalysis = () => {
    setIsAnalysisOpen(false);
    analysisToggleRef.current?.focus();
  };

  const handleExample = () => {
    if (!selectedAgent) return;
    executionRef.current += 1;
    setFields(createFields(selectedAgent));
    setResult(null);
    setStatus("idle");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedAgent || !canRun) return;
    const executionId = ++executionRef.current;
    setStatus("loading");
    setResult(null);
    window.setTimeout(() => {
      if (executionRef.current !== executionId) return;
      void import("@/lib/core-demo-golden-results.generated").then(
        ({ CORE_DEMO_GOLDEN_RESULTS }) => {
          if (executionRef.current !== executionId) return;
          const golden = getGoldenResult(
            selectedAgent,
            CORE_DEMO_GOLDEN_RESULTS,
          );
          if (!golden) {
            setStatus("idle");
            return;
          }
          setResult(createDemoResult(selectedAgent, fields, golden));
          setStatus("success");
          trackAgent("demo_result_viewed", selectedAgent);
        },
      );
    }, 850);
  };

  const toggleGroup = (group: string) => {
    setOpenGroups((current) => {
      const next = new Set(current);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });
  };

  const runLabel =
    status === "loading" ? (
      <>
        <Loader2 className="h-4 w-4 animate-spin" />
        Preparando o resultado...
      </>
    ) : (
      <>
        <Sparkles className="h-4 w-4" />
        Ver o resultado
      </>
    );
  const highlightSlug =
    selectedAgent?.slug && ALL_HIGHLIGHTS[selectedAgent.slug]
      ? selectedAgent.slug
      : undefined;
  const AgentHeading = highlightSlug ? "h2" : "h1";
  const whatsappUrl = selectedAgent && getDemoWhatsappUrl(selectedAgent.title);

  return (
    <>
      <div
        className={`relative min-h-screen overflow-hidden bg-hero pb-20 ${
          highlightSlug ? "demo-open" : "pt-32"
        }`}
      >
        {highlightSlug ? <div className="demo-opening-glow" /> : null}
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        {highlightSlug && selectedAgent ? (
          <div
            ref={openingRef}
            data-i18n-frozen="true"
            className="demo-open-wrap relative mb-10 scroll-mt-28"
          >
            <OpeningTitle
              title={ALL_HIGHLIGHTS[highlightSlug].title}
              subtitle={ALL_HIGHLIGHTS[highlightSlug].subtitle}
            />
            <div className="demo-open-card">
              <DemoShowcase
                slug={highlightSlug}
                highlight={ALL_HIGHLIGHTS[highlightSlug]}
                onSelect={selectTask}
                onTrialClick={() =>
                  trackAgent("demo_trial_clicked", selectedAgent)
                }
                analysisAction={
                  <button
                    ref={analysisToggleRef}
                    type="button"
                    aria-expanded={isAnalysisOpen}
                    aria-controls="demo-analise"
                    onClick={() => setIsAnalysisOpen((current) => !current)}
                    className={showcaseActionClass}
                  >
                    {isAnalysisOpen
                      ? "Voltar ao resumo"
                      : "Ver análise completa"}
                  </button>
                }
                actions={
                  <>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        onClick={() =>
                          trackAgent("demo_whatsapp_clicked", selectedAgent)
                        }
                        className={showcaseActionClass}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Falar com a Cerne no WhatsApp
                      </a>
                    ) : null}
                  </>
                }
              />
            </div>
            <div id="demo-analise">
              {isAnalysisOpen ? (
                <div className="mt-6">
                  <DemoAnalysis
                    key={highlightSlug}
                    agent={selectedAgent}
                    onClose={closeAnalysis}
                  />
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8">
          {highlightSlug ? null : (
            <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ember">
              <span>/</span>
              <span>Demo de agentes</span>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-[350px_minmax(0,1fr)]">
            <aside
              className={`min-w-0 overflow-x-clip rounded-2xl border border-border bg-background/65 p-5 shadow-elevated backdrop-blur-sm ${
                linkedAgent ? "max-lg:order-2" : ""
              }`}
            >
              {linkedAgent ? (
                <button
                  type="button"
                  aria-expanded={isListOpen}
                  onClick={() => setIsListOpen((current) => !current)}
                  className="flex w-full items-center justify-between gap-3 py-1 text-left font-medium lg:hidden"
                >
                  Ver outros agentes
                  {isListOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              ) : null}
              <div
                className={
                  linkedAgent
                    ? `max-lg:mt-4 ${isListOpen ? "" : "max-lg:hidden"}`
                    : ""
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display text-2xl font-semibold">
                      Selecione um agente por setor
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Escolha o setor e o agente que deseja testar.
                    </p>
                  </div>
                  <Bot className="mt-1 h-5 w-5 shrink-0 text-ember" />
                </div>

                <label className="relative mt-5 block">
                  <span className="sr-only">Buscar setor ou agente</span>
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder={"Buscar setor ou agente"}
                    className="h-11 w-full rounded-lg border border-border bg-surface/50 pl-10 pr-3 text-sm outline-none transition placeholder:text-muted-foreground/75 focus:border-ember/60 focus:ring-2 focus:ring-ember/20"
                  />
                </label>

                {isLoadingAgents ? (
                  <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin text-ember" />
                    Carregando catálogo oficial...
                  </div>
                ) : null}

                {hasAgentError ? (
                  <p className="mt-4 text-xs leading-relaxed text-amber-200">
                    Catálogo dinâmico indisponível. Exibindo a cópia local dos
                    agentes para a demonstração.
                  </p>
                ) : null}

                <div className="mt-5 space-y-2">
                  {groupedAgents.map(([group, groupAgents]) => {
                    const isOpen = openGroups.has(group);
                    return (
                      <div
                        key={group}
                        className="rounded-xl border border-border/80 bg-surface/30"
                      >
                        <button
                          type="button"
                          onClick={() => toggleGroup(group)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition hover:bg-surface/70"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <Bot className="h-4 w-4 shrink-0 text-ember" />
                            <span className="truncate text-sm font-medium">
                              {group}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2 text-xs text-muted-foreground">
                            <span>
                              <span data-i18n-frozen="true">
                                {groupAgents.length}
                              </span>{" "}
                              agentes
                            </span>
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </span>
                        </button>

                        {isOpen ? (
                          <div className="border-t border-border/70 p-2">
                            {groupAgents.map((agent) => {
                              const selected = selectedAgent?.id === agent.id;
                              return (
                                <button
                                  key={agent.id}
                                  type="button"
                                  onClick={() => selectAgent(agent)}
                                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition ${
                                    selected
                                      ? "bg-ember/15 text-foreground ring-1 ring-ember"
                                      : "text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
                                  }`}
                                >
                                  <span className="min-w-0 truncate">
                                    {agent.title}
                                  </span>
                                  {selected ? (
                                    <Check className="h-4 w-4 shrink-0 text-ember" />
                                  ) : null}
                                </button>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-xl border border-circuit/25 bg-circuit/5 p-4 text-sm leading-relaxed text-muted-foreground">
                  <ShieldCheck className="mb-2 h-5 w-5 text-circuit" />
                  Todos os agentes operam com{" "}
                  <span className="font-medium text-foreground">
                    zero código
                  </span>
                  , seguindo os princípios Core de simplicidade, redução de
                  burocracia e praticidade operacional.
                </div>
              </div>
            </aside>

            {/* O tradutor da página não pode restaurar textos do agente anterior neste painel. */}
            <main data-i18n-frozen="true" className="min-w-0 space-y-6">
              {selectedAgent ? (
                <section
                  ref={agentRef}
                  className="scroll-mt-28 rounded-2xl border border-border bg-background/65 p-5 shadow-elevated backdrop-blur-sm sm:p-7"
                >
                  <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                    <div>
                      <div className="font-mono text-xs uppercase tracking-widest text-ember">
                        Agente selecionado
                      </div>
                      <AgentHeading className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                        {selectedAgent.title}
                      </AgentHeading>
                      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                        {isLoadingAgents ? "" : selectedAgent.description}
                      </p>
                    </div>
                    {highlightSlug ? null : (
                      <>
                        <button
                          type="submit"
                          form="demo-form"
                          disabled={!canRun}
                          className="inline-flex items-center justify-center gap-2 rounded-lg gradient-ember px-5 py-3 font-semibold text-primary-foreground shadow-ember transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70 lg:hidden"
                        >
                          {runLabel}
                        </button>
                        <div className="hidden shrink-0 items-center gap-2 lg:flex">
                          <button
                            type="button"
                            onClick={handleExample}
                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/55 px-4 py-2.5 text-sm font-medium transition hover:bg-surface-elevated"
                          >
                            <Sparkles className="h-4 w-4" />
                            Exemplo
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  <form
                    id="demo-form"
                    onSubmit={handleSubmit}
                    className="mt-6 space-y-5"
                  >
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Dados fictícios de exemplo, somente para leitura. No
                      CerneOps, você preenche com as informações da sua empresa.
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      {fields.map((field, index) => (
                        <label
                          key={field.key}
                          className={`block space-y-2 ${index === 2 ? "md:col-span-2" : ""}`}
                        >
                          <span className="text-xs text-muted-foreground">
                            {index + 1}. {field.label}
                          </span>
                          <textarea
                            value={field.value}
                            rows={field.rows}
                            readOnly
                            aria-readonly="true"
                            placeholder={field.placeholder}
                            className="w-full resize-none rounded-lg border border-border bg-surface/40 px-4 py-3 text-sm leading-6 outline-none placeholder:text-muted-foreground/65"
                          />
                        </label>
                      ))}
                    </div>

                    {!fields.length ? (
                      <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100">
                        O exemplo deste agente ainda está em preparação.
                      </div>
                    ) : null}

                    <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-100">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <p>
                        Exemplo ilustrativo de uma análise do agente, com dados
                        fictícios e resultado revisado.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-muted-foreground">
                        Entradas e resultado são simulados e somente leitura
                        para você conhecer o fluxo do Core.
                      </p>
                      {highlightSlug ? null : (
                        <button
                          type="submit"
                          disabled={!canRun}
                          className="inline-flex items-center gap-2 rounded-lg gradient-ember px-5 py-3 font-semibold text-primary-foreground shadow-ember transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
                        >
                          {runLabel}
                        </button>
                      )}
                    </div>
                  </form>
                </section>
              ) : (
                <section className="rounded-2xl border border-border bg-background/65 p-8 text-center text-muted-foreground">
                  Selecione um agente para iniciar a demonstração.
                </section>
              )}

              {result && selectedAgent ? (
                <ResultSection
                  sectionRef={resultRef}
                  result={result}
                  inputsLabel="Conferir entradas do Exemplo utilizadas"
                />
              ) : null}

              {result && selectedAgent ? (
                <NextStepCta agent={selectedAgent} />
              ) : null}
            </main>
          </div>
        </div>
      </div>
    </>
  );
}

function ResultSection({
  sectionRef,
  result,
  inputsLabel,
  onClose,
}: {
  sectionRef: Ref<HTMLElement>;
  result: DemoResult;
  inputsLabel: string;
  onClose?: () => void;
}) {
  return (
    <section
      ref={sectionRef}
      data-testid="demo-result"
      aria-live="polite"
      className="scroll-mt-28 rounded-xl border border-border bg-surface/90 p-5 shadow-elevated backdrop-blur-sm"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold uppercase text-foreground/90">
            <CircleCheck className="h-4 w-4 text-emerald-400" />
            Resultado do agente
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {result.reviewNotice}
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadDemoResult(result)}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface/55 px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <FileText className="h-4 w-4" />
          Exportar relatório
        </button>
      </div>

      <details className="mt-4 rounded-lg border border-border bg-background/60">
        <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-foreground/85 marker:text-muted-foreground">
          {inputsLabel}
        </summary>
        <div className="grid gap-3 border-t border-border p-4 lg:grid-cols-2">
          {result.inputReference.map((input) => (
            <div key={input.label} className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground">
                {input.label}
              </p>
              <p className="mt-1 whitespace-pre-wrap break-words text-sm leading-6 text-foreground/85">
                {input.value}
              </p>
            </div>
          ))}
        </div>
      </details>

      <div className="mt-4 space-y-4">
        <CoreResultOutput
          output={result.output}
          structuredResult={result.structuredResult}
        />
      </div>

      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          className={`mt-4 ${showcaseActionClass}`}
        >
          Voltar ao resumo
        </button>
      ) : null}
    </section>
  );
}

/**
 * Análise completa, montada só quando a pessoa pede para ver.
 * É essa abertura que conta em demo_result_viewed; o resumo automático não.
 */
function DemoAnalysis({
  agent,
  onClose,
}: {
  agent: DemoAgent;
  onClose: () => void;
}) {
  // O agente não muda com a análise aberta, nem quando o catálogo do Admin chega.
  const [openedAgent] = useState(agent);
  const [result, setResult] = useState<DemoResult | null>(null);
  const [isMissing, setIsMissing] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let alive = true;
    void import("@/lib/core-demo-golden-results.generated")
      .then(({ CORE_DEMO_GOLDEN_RESULTS }) => {
        if (!alive) return;
        const golden = getGoldenResult(openedAgent, CORE_DEMO_GOLDEN_RESULTS);
        if (!golden) {
          setIsMissing(true);
          return;
        }
        setResult(
          createDemoResult(openedAgent, createFields(openedAgent), golden),
        );
        trackAgent("demo_result_viewed", openedAgent);
      })
      .catch(() => {
        if (alive) setIsMissing(true);
      });
    return () => {
      alive = false;
    };
  }, [openedAgent]);

  useEffect(() => {
    if (result) scrollToElement(sectionRef.current);
  }, [result]);

  if (!result) {
    return (
      <p role="status" className="py-6 text-muted-foreground">
        {isMissing
          ? "O exemplo deste agente ainda está em preparação."
          : "Preparando o resultado..."}
      </p>
    );
  }
  return (
    <ResultSection
      sectionRef={sectionRef}
      result={result}
      inputsLabel="Ver dados do exemplo"
      onClose={onClose}
    />
  );
}

/** Análise completa aberta pela Home, sem depender do catálogo do Admin. */
export function DemoAnalysisBySlug({
  slug,
  onClose,
}: {
  slug: string;
  onClose: () => void;
}) {
  const agent = getLocalFallbackAgents().find((item) => item.slug === slug);
  return agent ? <DemoAnalysis agent={agent} onClose={onClose} /> : null;
}

function NextStepCta({ agent }: { agent: DemoAgent }) {
  const whatsappUrl = getDemoWhatsappUrl(agent.title);
  const primaryClass =
    "gradient-ember font-semibold text-primary-foreground shadow-ember hover:brightness-110";
  const secondaryClass =
    "border border-border bg-surface/60 font-medium hover:bg-surface";
  return (
    <section
      data-testid="demo-next-step"
      className="rounded-2xl border border-ember/35 bg-ember/10 p-5 shadow-elevated sm:p-6"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-ember">
            Próximo passo
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold leading-tight">
            Veja este agente com os dados da sua empresa
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Esta demonstração usa dados fictícios. No teste grátis, você usa as
            informações e rotinas reais da sua empresa.
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3">
          <a
            href={DEMO_TRIAL_URL}
            onClick={() => trackAgent("demo_trial_clicked", agent)}
            className={`inline-flex items-center justify-center rounded-lg px-5 py-3 transition ${primaryClass}`}
          >
            Começar o teste grátis
          </a>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              onClick={() => trackAgent("demo_whatsapp_clicked", agent)}
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 transition ${secondaryClass}`}
            >
              <MessageCircle className="h-4 w-4" />
              Falar com a Cerne no WhatsApp
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
