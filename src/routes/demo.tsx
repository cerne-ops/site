import { createFileRoute } from "@tanstack/react-router";
import { DemoPage } from "@/components/site/DemoPage";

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
  component: () => <DemoPage />,
});
