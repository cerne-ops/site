import { Globe2 } from "lucide-react";
import { useI18n, type Locale } from "@/lib/i18n";

/** `large`: tamanho do cabeçalho da abertura com exemplo. */
export function LanguageSelector({ large = false }: { large?: boolean }) {
  const { locale, setLocale } = useI18n();

  return (
    <label
      className={`inline-flex items-center gap-2 border border-border bg-surface/50 text-muted-foreground transition hover:border-ember/45 hover:text-foreground ${large ? "h-[43px] rounded-full px-4 text-[15px] xl:text-[17px]" : "rounded-lg px-2.5 py-2 text-xs"}`}
    >
      <Globe2
        className={`${large ? "h-[18px] w-[18px]" : "h-3.5 w-3.5"} text-ember`}
        aria-hidden="true"
      />
      <span className="sr-only">Idioma</span>
      <select
        value={locale}
        aria-label="Selecionar idioma"
        onChange={(event) => setLocale(event.target.value as Locale)}
        className={`bg-transparent text-foreground outline-none ${large ? "" : "font-mono text-xs"}`}
      >
        <option value="pt-BR">PT-BR</option>
        <option value="en-US">EN-US</option>
      </select>
    </label>
  );
}
