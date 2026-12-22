/** Resumo de uma frase mostrado no topo do resultado, por nome do agente. */
export const DEMO_HIGHLIGHTS: Record<
  string,
  { headline: string; detail: string; shareText: string }
> = {
  "Validador de NFe": {
    headline: "A nota veio R$\u00a0950,00 acima do pedido.",
    detail:
      "Motivos: preço maior no monitor (R$\u00a0250,00), 10 cabos a mais (R$\u00a0500,00) e frete fora do combinado (R$\u00a0200,00).",
    shareText: "Veja a IA conferir uma nota fiscal com o pedido de compra.",
  },
};

/**
 * Número de WhatsApp em que a Cerne atende, só com dígitos e código do país.
 * Vazio: o botão não aparece.
 */
const DEMO_WHATSAPP_NUMBER = "5512997171887";

export function getDemoWhatsappUrl(agentName: string) {
  if (!DEMO_WHATSAPP_NUMBER) return null;
  const message = `Vi o exemplo do ${agentName} e quero saber mais`;
  return `https://wa.me/${DEMO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getDemoShareText(agentName: string) {
  return (
    DEMO_HIGHLIGHTS[agentName]?.shareText ??
    `Veja um exemplo pronto do ${agentName}, com dados fictícios e sem cadastro.`
  );
}
