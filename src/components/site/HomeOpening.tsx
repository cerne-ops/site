import { lazy, Suspense, useRef, useState } from "react";
import {
  CATALOG_URL,
  DemoShowcase,
  OpeningTitle,
  showcaseActionClass,
} from "@/components/site/DemoShowcase";
import { trackDemo } from "@/lib/analytics";
import {
  DEMO_HIGHLIGHTS,
  HOME_DEMO_SLUG,
  type DemoHighlight,
} from "@/lib/demo-highlights";

// A análise completa só é carregada quando a pessoa pede para ver.
const DemoAnalysis = lazy(() =>
  import("@/components/site/DemoWorkspace").then((module) => ({
    default: module.DemoAnalysisBySlug,
  })),
);

/** Abertura da Home em português. Em inglês seguem HeroCarousel e Hero. */
export function HomeOpening() {
  const [task, setTask] = useState<{ slug: string; highlight: DemoHighlight }>({
    slug: HOME_DEMO_SLUG,
    highlight: DEMO_HIGHLIGHTS[HOME_DEMO_SLUG],
  });
  const { slug, highlight } = task;
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <section
      id="topo"
      data-pt-only
      data-i18n-frozen="true"
      className="demo-open relative overflow-hidden bg-hero pb-12"
    >
      <div className="demo-opening-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="demo-open-wrap relative">
        <OpeningTitle
          title={["Quanto trabalho você pode", "deixar para a IA?"]}
          subtitle="Escolha uma tarefa e veja o resultado sem cadastro."
        />
        <div className="demo-open-card">
          <DemoShowcase
            slug={slug}
            highlight={highlight}
            onSelect={(nextSlug, nextHighlight) => {
              setTask({ slug: nextSlug, highlight: nextHighlight });
              setIsAnalysisOpen(false);
            }}
            onTrialClick={() =>
              trackDemo("demo_trial_clicked", {
                agentName: highlight.agentName,
                agentSlug: slug,
                agentGroup: highlight.agentGroup,
              })
            }
            analysisAction={
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={isAnalysisOpen}
                aria-controls="home-analise"
                onClick={() => setIsAnalysisOpen((current) => !current)}
                className={showcaseActionClass}
              >
                {isAnalysisOpen ? "Voltar ao resumo" : "Ver análise completa"}
              </button>
            }
            actions={
              <a href={CATALOG_URL} className={showcaseActionClass}>
                Ver todos os Agentes
              </a>
            }
          />
        </div>
        <div id="home-analise">
          {isAnalysisOpen ? (
            <div className="mt-6">
              <Suspense
                fallback={
                  <p role="status" className="py-6 text-muted-foreground">
                    Preparando o resultado...
                  </p>
                }
              >
                <DemoAnalysis
                  key={slug}
                  slug={slug}
                  onClose={() => {
                    setIsAnalysisOpen(false);
                    toggleRef.current?.focus();
                  }}
                />
              </Suspense>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
