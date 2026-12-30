import { useEffect, useMemo, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  FilePenLine,
  FileText,
  MessageSquareText,
  Package,
  ReceiptText,
  Search,
  ShieldAlert,
  Users,
  X,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  DEMO_HIGHLIGHTS,
  DEMO_TRIAL_URL,
  HOME_TASK_SLUGS,
  type DemoHighlight,
} from "@/lib/demo-highlights";

export const CATALOG_URL = "/agentes-cerneops#catalogo-agentes-core";

const ICONS = {
  nota: ReceiptText,
  orcamento: FileText,
  contrato: FilePenLine,
  lista: ClipboardList,
  grafico: BarChart3,
  pessoas: Users,
  calendario: CalendarDays,
  alerta: ShieldAlert,
  mensagem: MessageSquareText,
  estoque: Package,
};

const TASKS = HOME_TASK_SLUGS.map(
  (slug) => [slug, DEMO_HIGHLIGHTS[slug]] as const,
);

type TaskEntry = readonly [string, DemoHighlight];

function searchKey(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Busca por tarefa ou Agente. A lista completa só é carregada ao abrir. */
function TaskSearch({
  open,
  onOpenChange,
  current,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  current: string;
  onSelect: (slug: string, highlight: DemoHighlight) => void;
}) {
  const [tasks, setTasks] = useState<TaskEntry[] | null>(null);
  const [term, setTerm] = useState("");

  useEffect(() => {
    if (!open || tasks) return;
    let isCurrent = true;
    void import("@/lib/demo-highlights-catalog").then((module) => {
      if (!isCurrent) return;
      setTasks(
        Object.entries({
          ...DEMO_HIGHLIGHTS,
          ...module.DEMO_HIGHLIGHTS_CATALOG,
        }).sort(([, a], [, b]) => a.tab.localeCompare(b.tab, "pt-BR")),
      );
    });
    return () => {
      isCurrent = false;
    };
  }, [open, tasks]);

  const visible = useMemo(() => {
    const key = searchKey(term);
    if (!tasks || !key) return tasks ?? [];
    return tasks.filter(([, task]) =>
      [task.tab, task.agentName, task.agentGroup].some((text) =>
        searchKey(text).includes(key),
      ),
    );
  }, [tasks, term]);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) setTerm("");
        onOpenChange(next);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-background/75 backdrop-blur-sm" />
        <Dialog.Content
          data-i18n-frozen="true"
          aria-describedby={undefined}
          className="demo-search"
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="font-display text-2xl font-semibold">
              Buscar tarefa ou Agente
            </Dialog.Title>
            <Dialog.Close
              aria-label="Fechar a busca"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none transition hover:text-foreground focus-visible:ring-2 focus-visible:ring-ember"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Dialog.Close>
          </div>
          <label className="relative mt-4 block">
            <span className="sr-only">Buscar tarefa ou Agente</span>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="Ex.: conferir nota, escala, contrato"
              autoComplete="off"
              className="h-12 w-full rounded-lg border border-border bg-surface/50 pl-10 pr-3 text-base outline-none transition placeholder:text-muted-foreground/75 focus:border-ember/60 focus:ring-2 focus:ring-ember/20"
            />
          </label>
          <p role="status" className="sr-only">
            {tasks ? `${visible.length} tarefas na lista` : "Carregando"}
          </p>
          {!tasks ? (
            <p className="py-6 text-muted-foreground">Carregando tarefas...</p>
          ) : visible.length ? (
            <ul className="demo-search-list">
              {visible.map(([taskSlug, task]) => {
                const Icon = ICONS[task.icon];
                return (
                  <li key={taskSlug}>
                    <button
                      type="button"
                      aria-current={taskSlug === current ? "true" : undefined}
                      onClick={() => {
                        setTerm("");
                        onSelect(taskSlug, task);
                        onOpenChange(false);
                      }}
                      className="demo-search-item"
                    >
                      <Icon aria-hidden="true" strokeWidth={1.8} />
                      <span className="min-w-0">
                        <span className="block font-medium text-foreground">
                          {task.tab}
                        </span>
                        <span className="block text-sm text-muted-foreground">
                          {task.agentName}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="py-6">
              <p className="text-foreground">
                Nenhum resultado para essa busca.
              </p>
              <div className="mt-3 flex flex-wrap gap-x-6">
                <button
                  type="button"
                  onClick={() => setTerm("")}
                  className={showcaseActionClass}
                >
                  Limpar busca
                </button>
                <a href={CATALOG_URL} className={showcaseActionClass}>
                  Ver todos os Agentes
                </a>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const BACK_LINES = [46, 58, 40, 52, 44, 36];
const FRONT_LINES_TOP: [number, boolean][] = [
  [34, true],
  [44, true],
  [35, true],
  [38, false],
];
const FRONT_LINES_BOTTOM: [number, boolean][] = [
  [37, true],
  [46, true],
  [33, false],
];

function DocLines({ rows }: { rows: [number, boolean][] }) {
  return (
    <>
      {rows.map(([width, hasSide], index) => (
        <div key={index} className="demo-doc-row">
          <i style={{ width: `${width}%` }} />
          {hasSide ? <b /> : null}
        </div>
      ))}
    </>
  );
}

/** Ilustração dos documentos. Os mesmos valores estão no texto ao lado. */
function DocumentArt({ docs }: { docs: DemoHighlight["docs"] }) {
  const [back, front] = docs;
  return (
    <div className="demo-art" aria-hidden="true">
      <div className="demo-art-stage">
        <div className="demo-art-floor" />
        <div
          className="demo-doc demo-doc--back"
          data-long={back.label.length > 11 ? "" : undefined}
        >
          <div className="demo-doc-label">{back.label}</div>
          <div className="demo-doc-value">{back.value}</div>
          <div className="demo-doc-lines">
            <DocLines rows={BACK_LINES.map((width) => [width, false])} />
          </div>
        </div>
        <div
          className="demo-doc demo-doc--front"
          data-long={front.label.length > 11 ? "" : undefined}
        >
          <div className="demo-doc-label">{front.label}</div>
          <div className="demo-doc-value">{front.value}</div>
          <div className="demo-doc-lines demo-doc-lines--top">
            <DocLines rows={FRONT_LINES_TOP} />
          </div>
          <div className="demo-doc-mark">
            <i />
            <Search strokeWidth={2.2} />
          </div>
          <div className="demo-doc-lines">
            <DocLines rows={FRONT_LINES_BOTTOM} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function DemoShowcase({
  slug,
  highlight,
  onSelect,
  onTrialClick,
  analysisAction,
  actions,
}: {
  slug: string;
  highlight: DemoHighlight;
  onSelect: (slug: string, highlight: DemoHighlight) => void;
  onTrialClick: () => void;
  /** Vem antes da busca; as demais ações vêm depois. */
  analysisAction?: ReactNode;
  actions?: ReactNode;
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const selectHomeTask = (taskSlug: string) =>
    onSelect(taskSlug, DEMO_HIGHLIGHTS[taskSlug]);
  const CurrentIcon = ICONS[highlight.icon];
  const [before, accent, after] = highlight.headline;
  const isLong = highlight.headline.join(" ").length > 40;

  return (
    <div data-testid="demo-showcase" className="demo-show">
      <Tabs.Root
        value={slug}
        onValueChange={selectHomeTask}
        className="demo-show-card"
      >
        <Tabs.List aria-label="Tarefas de exemplo" className="demo-show-tabs">
          {TASKS.map(([taskSlug, task]) => {
            const Icon = ICONS[task.icon];
            return (
              <Tabs.Trigger
                key={taskSlug}
                value={taskSlug}
                className="demo-show-tab"
              >
                <Icon aria-hidden="true" strokeWidth={1.8} />
                {task.tab}
              </Tabs.Trigger>
            );
          })}
        </Tabs.List>

        <DropdownMenu modal={false}>
          <DropdownMenuTrigger
            aria-label={`Tarefa: ${highlight.tab}. Trocar tarefa`}
            className="demo-show-select"
          >
            <CurrentIcon aria-hidden="true" strokeWidth={1.8} />
            <span className="flex-1">{highlight.tab}</span>
            <ChevronDown
              className="h-6 w-6 shrink-0 text-foreground"
              aria-hidden="true"
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="start"
            className="w-[var(--radix-dropdown-menu-trigger-width)] rounded-xl border-border bg-surface-elevated p-2"
          >
            {TASKS.map(([taskSlug, task]) => {
              const Icon = ICONS[task.icon];
              return (
                <DropdownMenuItem
                  key={taskSlug}
                  onSelect={() => selectHomeTask(taskSlug)}
                  aria-current={taskSlug === slug ? "true" : undefined}
                  className={`min-h-11 gap-3 text-base ${taskSlug === slug ? "font-semibold text-ember" : ""}`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {task.tab}
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={() => window.setTimeout(() => setIsSearchOpen(true))}
              className="min-h-11 gap-3 text-base"
            >
              <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
              Buscar outra tarefa
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="min-h-11 text-base">
              <a href={CATALOG_URL}>Ver todos os Agentes</a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Tabs.Content
          value={slug}
          tabIndex={-1}
          className="demo-show-body outline-none"
        >
          <p className="demo-show-eyebrow demo-show-eyebrow--top">
            Exemplo fictício
          </p>
          <DocumentArt docs={highlight.docs} />
          <div className="demo-show-text">
            <p className="demo-show-eyebrow demo-show-eyebrow--side">
              Exemplo fictício
            </p>
            <h2
              className="demo-show-headline"
              data-long={isLong ? "" : undefined}
            >
              {before} <span className="text-ember">{accent}</span>
              {after ? <span className="block">{after}</span> : null}
            </h2>
            <dl className="demo-show-rows">
              {highlight.rows.map((row) => (
                <div key={row.label} className="demo-show-row">
                  <dt>{row.label}</dt>
                  <dd className="shrink-0 tabular-nums">{row.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={DEMO_TRIAL_URL}
              onClick={onTrialClick}
              className="demo-show-cta"
            >
              Começar o teste grátis
              <ArrowRight aria-hidden="true" strokeWidth={2.4} />
            </a>
          </div>
        </Tabs.Content>
      </Tabs.Root>
      <div className="demo-show-actions">
        {analysisAction}
        <button
          type="button"
          onClick={() => setIsSearchOpen(true)}
          className={showcaseActionClass}
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Buscar outra tarefa
        </button>
        {actions}
      </div>
      <TaskSearch
        open={isSearchOpen}
        onOpenChange={setIsSearchOpen}
        current={slug}
        onSelect={onSelect}
      />
    </div>
  );
}

export const showcaseActionClass =
  "inline-flex min-h-11 items-center gap-2 rounded-sm text-[15px] font-medium text-foreground/85 underline decoration-foreground/35 underline-offset-4 outline-none transition hover:text-foreground hover:decoration-ember focus-visible:ring-2 focus-visible:ring-ember";

export function OpeningTitle({
  title: [start, accent],
  subtitle,
}: {
  title: [string, string];
  subtitle?: string;
}) {
  return (
    <div className="text-center">
      <h1 className="demo-open-title">
        {start} <span className="text-ember">{accent}</span>
      </h1>
      {subtitle ? <p className="demo-open-sub">{subtitle}</p> : null}
    </div>
  );
}
