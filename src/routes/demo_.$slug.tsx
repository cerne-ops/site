import { createFileRoute, redirect } from "@tanstack/react-router";
import { DemoPage } from "@/components/site/DemoPage";
import { getAgentPageBySlug } from "@/lib/agent-pages";
import { getDemoShareText } from "@/lib/demo-highlights";

const SITE_URL = "https://cerneops.com.br";

export const Route = createFileRoute("/demo_/$slug")({
  loader: ({ params }) => {
    const agent = getAgentPageBySlug(params.slug);
    if (!agent) throw redirect({ to: "/demo" });
    return { slug: agent.slug, agentName: agent.agentName };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const url = `${SITE_URL}/demo/${loaderData.slug}`;
    const title = `${loaderData.agentName}: veja um exemplo | CerneOps`;
    const description = getDemoShareText(loaderData.slug, loaderData.agentName);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:site_name", content: "CerneOps" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: DemoAgentRoute,
});

function DemoAgentRoute() {
  const { slug } = Route.useLoaderData();
  return <DemoPage agentSlug={slug} />;
}
