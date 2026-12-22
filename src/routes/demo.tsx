import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { DemoWorkspace } from "@/components/site/DemoWorkspace";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Demo de Agentes | CerneOps" },
      {
        name: "description",
        content:
          "Teste uma demonstração simulada dos agentes IA especialistas da CerneOps.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cerneops.com.br/demo" }],
  }),
  component: DemoPage,
});

function DemoPage() {
  const { isEnglish, setLocale } = useI18n();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        {isEnglish ? (
          <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center gap-5 px-6 pt-32 pb-20 text-center">
            <h1 className="font-display text-3xl font-semibold sm:text-4xl">
              The agent demo is available in Portuguese only
            </h1>
            <p className="text-muted-foreground">
              Switch the site to Portuguese to try it, or explore our agents in
              English.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setLocale("pt-BR")}
                className="rounded-lg gradient-ember px-5 py-3 font-semibold text-primary-foreground shadow-ember transition hover:brightness-110"
              >
                View the demo in Portuguese
              </button>
              <a
                href="/agentes-cerneops"
                className="rounded-lg border border-border bg-surface/60 px-5 py-3 font-medium transition hover:bg-surface"
              >
                Explore the agents
              </a>
            </div>
          </section>
        ) : (
          <DemoWorkspace />
        )}
      </main>
      <Footer />
    </div>
  );
}
