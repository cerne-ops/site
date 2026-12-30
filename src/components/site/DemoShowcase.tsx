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

/** Ilustração dos documentos. Os mesmos valores estão no texto ao lado. */
function DocumentArt({ docs }: { docs: DemoHighlight["docs"] }) {
  return (
    <div className="demo-art" aria-hidden="true">
      <div className="demo-art-floor" />
      {docs.map((doc, index) => {
        const isFocus = index === docs.length - 1;
        return (
          <div
            key={doc.label}
            className={`demo-doc ${isFocus ? "demo-doc--front" : "demo-doc--back"}`}
          >
            <div>
              <div className="demo-doc-label">{doc.label}</div>
              <div className="demo-doc-value">{doc.value}</div>
            </div>
            <div className="demo-doc-lines">
              <i style={{ width: "56%" }} />
              <i style={{ width: "74%" }} />
              <i style={{ width: "48%" }} />
            </div>
            {isFocus ? (
              <div className="demo-doc-mark">
                <i />
                <Search strokeWidth={2.4} />
              </div>
            ) : null}
            <div className="demo-doc-lines demo-doc-lines--more">
              <i style={{ width: "66%" }} />
              <i style={{ width: "52%" }} />
              <i style={{ width: "36%" }} />
            </div>
          </div>
        );
      })}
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

  return (
    <Tabs.Root
      value={slug}
      onValueChange={onSelect}
      data-testid="demo-showcase"
      className="rounded-[1.25rem] border border-foreground/15 bg-background/70 px-4 pb-4 shadow-elevated backdrop-blur-sm md:px-9 md:pb-7"
    >
      <Tabs.List
        aria-label="Tarefas de exemplo"
        className="hidden grid-cols-3 border-b border-foreground/20 md:grid"
      >
        {TASKS.map(([taskSlug, task]) => {
          const Icon = ICONS[task.icon];
          return (
            <Tabs.Trigger
              key={taskSlug}
              value={taskSlug}
              className="-mb-px flex min-h-16 items-center justify-center gap-2 whitespace-nowrap border-b-[3px] border-transparent px-1 text-[15px] text-foreground/85 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember data-[state=active]:border-ember data-[state=active]:font-semibold data-[state=active]:text-ember lg:gap-3 lg:text-lg"
            >
              <Icon
                className="h-5 w-5 shrink-0 lg:h-6 lg:w-6"
                aria-hidden="true"
              />
              {task.tab}
            </Tabs.Trigger>
          );
        })}
      </Tabs.List>

      <DropdownMenu modal={false}>
        <DropdownMenuTrigger
          aria-label={`Tarefa: ${highlight.tab}. Trocar tarefa`}
          className="flex min-h-[52px] w-full items-center gap-3 border-b border-foreground/20 px-2 text-left text-[17px] font-semibold text-ember outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember md:hidden"
        >
          <CurrentIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span className="flex-1">{highlight.tab}</span>
          <ChevronDown
            className="h-5 w-5 shrink-0 text-foreground"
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
        className="grid gap-x-8 outline-none md:grid-cols-[45fr_55fr] md:items-center md:pt-5"
      >
        <p className="pt-3 text-center text-xs uppercase tracking-[0.2em] text-foreground/75 md:hidden">
          Exemplo fictício
        </p>
        <DocumentArt docs={highlight.docs} />
        <div className="min-w-0">
          <p className="hidden text-sm uppercase tracking-[0.2em] text-foreground/75 md:block">
            Exemplo fictício
          </p>
          <h2 className="font-display text-[1.65rem] font-bold leading-[1.12] md:mt-2 md:text-3xl lg:text-[2.6rem]">
            {before} <span className="text-ember">{accent}</span>
            {after ? <span className="block">{after}</span> : null}
          </h2>
          <dl className="mt-2 md:mt-3">
            {highlight.rows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 border-b border-foreground/25 py-2 text-base md:py-2.5 lg:text-lg"
              >
                <dt>{row.label}</dt>
                <dd className="shrink-0 tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={DEMO_TRIAL_URL}
            onClick={onTrialClick}
            className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-ember px-5 text-lg font-bold text-primary-foreground transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground md:mt-6 md:min-h-16 lg:text-xl"
          >
            Começar o teste grátis
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
          {actions ? (
            <div className="mt-2 flex flex-wrap items-center gap-x-6 md:mt-3">
              {actions}
            </div>
          ) : null}
        </div>
      </Tabs.Content>
    </Tabs.Root>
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
      <h1 className="mx-auto max-w-[21rem] text-balance font-display text-[1.95rem] font-bold leading-[1.1] md:max-w-none md:text-[2.75rem] xl:text-[3.25rem]">
        {start} <span className="text-ember">{accent}</span>
      </h1>
      {subtitle ? (
        <p className="mx-auto mt-2 max-w-[19rem] text-base leading-snug text-foreground/70 md:max-w-none md:text-xl">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
