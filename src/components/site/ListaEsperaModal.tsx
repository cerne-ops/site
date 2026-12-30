import { useState, type FormEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ANOS_ESCOLARES } from "@/lib/lista-espera";

type FormStatus = "idle" | "loading" | "success" | "error";

const FIELD = "h-12 border-border bg-background/70 text-base md:text-base";
const OPTION =
  "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-border px-4 text-[15px] transition has-[:checked]:border-ember has-[:checked]:bg-ember/10";
const CHECK = "h-[18px] w-[18px] shrink-0 accent-[var(--ember)]";

export function ListaEsperaModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) setStatus("idle");
    onOpenChange(nextOpen);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setStatus("loading");

    try {
      const response = await fetch("/api/contact/vestibulares", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          para: data.get("para"),
          nome: data.get("nome"),
          email: data.get("email"),
          whatsapp: data.get("whatsapp"),
          ano: data.get("ano"),
          maior: data.get("maior") === "sim",
          assunto: data.get("assunto"),
        }),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as {
          message?: string;
        } | null;
        throw new Error(payload?.message);
      }
      setStatus("success");
    } catch (error) {
      // Queda de conexão chega como TypeError, com texto em inglês do navegador.
      setErrorMessage(
        error instanceof Error && !(error instanceof TypeError) && error.message
          ? error.message
          : "Não foi possível enviar agora.",
      );
      setStatus("error");
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        data-i18n-frozen="true"
        className="max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-2xl overflow-y-auto rounded-2xl border-border bg-surface-elevated p-6 sm:p-9"
      >
        <DialogHeader className="space-y-3 text-left">
          <div className="font-mono text-[13px] text-ember">
            CerneOps Vestibulares
          </div>
          <DialogTitle className="font-display text-3xl leading-tight">
            Entrar na lista de espera
          </DialogTitle>
          <DialogDescription className="text-base leading-relaxed">
            {status === "success"
              ? "Pronto, você está na lista."
              : "Grátis para sempre para quem entrar durante o lançamento. Avisamos quando houver uma vaga para você."}
          </DialogDescription>
        </DialogHeader>

        {status === "success" ? (
          <div role="status">
            <p className="text-foreground/90 leading-relaxed">
              Vamos falar com você pelo contato que deixou quando houver uma
              vaga.
            </p>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="mt-6 inline-flex h-12 items-center rounded-lg border border-border bg-surface/50 px-6 font-medium transition hover:bg-surface"
            >
              Fechar
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-2 grid gap-4 sm:grid-cols-2"
          >
            <fieldset className="sm:col-span-2">
              <legend className="mb-1.5 text-sm">O acesso é para</legend>
              <div className="flex flex-wrap gap-2.5">
                <label className={OPTION}>
                  <input
                    type="radio"
                    name="para"
                    value="mim"
                    defaultChecked
                    className={CHECK}
                  />
                  mim
                </label>
                <label className={OPTION}>
                  <input
                    type="radio"
                    name="para"
                    value="filho"
                    className={CHECK}
                  />
                  meu filho ou minha filha
                </label>
              </div>
            </fieldset>

            <label className="grid content-start gap-1.5 text-sm">
              Nome completo
              <Input
                name="nome"
                required
                minLength={3}
                maxLength={120}
                autoComplete="name"
                className={FIELD}
              />
            </label>
            <label className="grid content-start gap-1.5 text-sm">
              E-mail
              <Input
                name="email"
                type="email"
                required
                maxLength={160}
                autoComplete="email"
                className={FIELD}
              />
            </label>
            <label className="grid content-start gap-1.5 text-sm">
              WhatsApp, com DDD
              <Input
                name="whatsapp"
                type="tel"
                maxLength={30}
                autoComplete="tel"
                className={FIELD}
              />
            </label>
            <label className="grid content-start gap-1.5 text-sm">
              Ano escolar do aluno
              <select
                name="ano"
                required
                defaultValue=""
                className="h-12 w-full rounded-md border border-border bg-background/70 px-3 text-base outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="" disabled>
                  Escolha
                </option>
                {ANOS_ESCOLARES.map((ano) => (
                  <option key={ano}>{ano}</option>
                ))}
              </select>
            </label>

            {/* Campo invisível: só programas automáticos preenchem. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <input name="assunto" tabIndex={-1} autoComplete="off" />
            </div>

            <label className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground sm:col-span-2">
              <input
                type="checkbox"
                name="maior"
                value="sim"
                required
                className={`${CHECK} mt-0.5`}
              />
              <span>
                Tenho 18 anos ou mais. Se você é menor, peça para um responsável
                preencher com o contato dele.
              </span>
            </label>
            <p className="text-[13px] leading-relaxed text-muted-foreground sm:col-span-2">
              Usamos estes dados só para falar com você sobre o acesso ao
              Vestibulares. Para sair da lista, escreva para
              contato@cerneops.com.br.
            </p>

            {status === "error" ? (
              <div
                role="alert"
                className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200 sm:col-span-2"
              >
                {errorMessage} Tente novamente ou escreva para
                contato@cerneops.com.br.
              </div>
            ) : null}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex h-[52px] items-center justify-center rounded-lg gradient-ember px-6 font-semibold text-primary-foreground shadow-ember transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 sm:col-span-2"
            >
              {status === "loading" ? "Enviando..." : "Entrar na lista"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
