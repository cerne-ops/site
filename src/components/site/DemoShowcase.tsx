import type { ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import {
  ArrowRight,
  ChevronDown,
  FilePenLine,
  FileText,
  ReceiptText,
  Search,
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
  type DemoHighlight,
} from "@/lib/demo-highlights";

export const CATALOG_URL = "/agentes-cerneops#catalogo-agentes-core";

const ICONS = {
  nota: ReceiptText,
  orcamento: FileText,
  contrato: FilePenLine,
};

const TASKS = Object.entries(DEMO_HIGHLIGHTS);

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
  onSelect,
  onTrialClick,
  actions,
}: {
  slug: string;
  onSelect: (slug: string) => void;
  onTrialClick: () => void;
  actions?: ReactNode;
}) {
  const highlight = DEMO_HIGHLIGHTS[slug];
  const CurrentIcon = ICONS[highlight.icon];
  const [before, accent, after] = highlight.headline;
  const isLong = highlight.headline.join(" ").length > 40;

  return (
    <div data-testid="demo-showcase" className="demo-show">
      <Tabs.Root
        value={slug}
        onValueChange={onSelect}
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
                  onSelect={() => onSelect(taskSlug)}
                  aria-current={taskSlug === slug ? "true" : undefined}
                  className={`min-h-11 gap-3 text-base ${taskSlug === slug ? "font-semibold text-ember" : ""}`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {task.tab}
                </DropdownMenuItem>
              );
            })}
            <DropdownMenuSeparator />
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
      {actions ? <div className="demo-show-actions">{actions}</div> : null}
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
