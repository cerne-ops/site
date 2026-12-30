import { lazy, Suspense, useRef, useState } from "react";
import {
  CATALOG_URL,
  DemoShowcase,
  OpeningTitle,
  showcaseActionClass,
} from "@/components/site/DemoShowcase";
import { trackDemo } from "@/lib/analytics";
import { DEMO_HIGHLIGHTS, HOME_DEMO_SLUG } from "@/lib/demo-highlights";

// A análise completa só é carregada quando a pessoa pede para ver.
const DemoAnalysis = lazy(() =>
  import("@/components/site/DemoWorkspace").then((module) => ({
    default: module.DemoAnalysisBySlug,
  })),
);

/** Abertura da Home em português. Em inglês seguem HeroCarousel e Hero. */
export function HomeOpening() {
  const [slug, setSlug] = useState(HOME_DEMO_SLUG);
  const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const highlight = DEMO_HIGHLIGHTS[slug];

  return (
    <section
      id="topo"
      data-pt-only
      data-i18n-frozen="true"
      className="relative overflow-hidden bg-hero pb-12 pt-[6.75rem] md:pt-32"
    >
      <div className="demo-opening-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="relative mx-auto max-w-[1320px] px-4 md:px-8">
        <OpeningTitle
          title={["Quanto trabalho você pode", "deixar para a IA?"]}
          subtitle="Escolha uma tarefa e veja o resultado sem cadastro."
        />
        <div className="mt-5 md:mt-8">
          <DemoShowcase
            slug={slug}
            onSelect={(next) => {
              setSlug(next);
              setIsAnalysisOpen(false);
            }}
            onTrialClick={() =>
              trackDemo("demo_trial_clicked", {
                agentName: highlight.agentName,
                agentSlug: slug,
                agentGroup: highlight.agentGroup,
              })
            }
            actions={
              <>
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
                <a href={CATALOG_URL} className={showcaseActionClass}>
                  Ver todos os Agentes
                </a>
              </>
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
