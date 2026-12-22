import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import logo from "@/assets/cerne-logo.png";
import { LanguageSelector } from "@/components/site/LanguageSelector";
import { useSupraContactModal } from "@/components/site/SupraContactModal";
import { useI18n } from "@/lib/i18n";

const CORE_LOGIN_URL =
  (import.meta.env.VITE_CORE_LOGIN_URL as string | undefined) ||
  "https://core.cerneops.com.br/login";

const nav = [
  { label: "Início", to: "/#topo" },
  { label: "Plataforma", to: "/#plataforma" },
  { label: "Agentes", to: "/agentes-cerneops" },
  { label: "Demo", to: "/demo" },
  { label: "Academia", to: "/academia" },
  { label: "Planos", to: "/#planos" },
  { label: "Porque?", to: "/porque" },
  { label: "Como funciona", to: "/#como-funciona" },
  { label: "Setores", to: "/#setores" },
  { label: "Contato", to: "/#contato" },
];

const desktopNav = [
  { label: "Plataforma", to: "/#plataforma" },
  { label: "Agentes", to: "/agentes-cerneops" },
  { label: "Demo", to: "/demo" },
  { label: "Academia", to: "/academia" },
  { label: "Core", to: "/#como-o-core-funciona" },
  { label: "Supra", to: "/#como-funciona" },
  { label: "Planos", to: "/#planos" },
  { label: "Porque?", to: "/porque" },
];

const PORTUGUESE_ONLY = new Set(["/academia", "/demo"]);

export function Header() {
  const { openModal } = useSupraContactModal();
  const { isEnglish, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleDesktopNav = desktopNav.filter(
    (item) => !(isEnglish && PORTUGUESE_ONLY.has(item.to)),
  );
  const visibleMobileNav = nav.filter(
    (item) => !(isEnglish && PORTUGUESE_ONLY.has(item.to)),
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    if (menuOpen) {
      document.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-6 pt-5">
        <div className="glass rounded-2xl px-4 sm:px-6 py-2.5 md:py-3 flex items-center justify-between min-h-14">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src={logo}
              alt="CerneOps"
              className="h-8 w-8 md:h-9 md:w-9 object-contain transition-transform group-hover:scale-105"
            />
            <span className="font-brand text-[1.55rem] md:text-[1.7rem]">
              <span className="brand-cerne">CERNE</span>
              <span className="brand-ops">OPS</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 lg:gap-8 text-sm text-muted-foreground">
            {visibleDesktopNav.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="hover:text-foreground transition-colors"
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSelector />
            <a
              href={CORE_LOGIN_URL}
              className="hidden sm:inline-flex text-sm text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              {t("Entrar")}
            </a>
            <button
              type="button"
              onClick={() => openModal("header-cta")}
              className="hidden md:inline-flex items-center gap-2 rounded-lg gradient-ember text-primary-foreground font-medium text-sm px-4 py-2.5 shadow-ember hover:brightness-110 transition"
            >
              {t("Falar com a CerneOps")}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? t("Fechar menu") : t("Abrir menu")}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-surface/50 text-foreground hover:border-ember/45 hover:text-ember transition"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="md:hidden fixed inset-0 z-40">
          <button
            type="button"
            aria-label={t("Fechar menu")}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-background/75 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 right-0 w-[86%] max-w-sm border-l border-border bg-surface-elevated p-6 animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between mb-8">
              <div className="font-brand text-[1.6rem]">
                <span className="brand-cerne">CERNE</span>
                <span className="brand-ops">OPS</span>
              </div>
              <button
                type="button"
                aria-label={t("Fechar menu")}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-surface/50 text-foreground hover:border-ember/45 hover:text-ember transition"
              >
                ✕
              </button>
            </div>

            <nav className="space-y-2">
              {visibleMobileNav.map((item) => (
                <a
                  key={item.label}
                  href={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base text-foreground/90 hover:bg-background/50 hover:text-foreground transition"
                >
                  {t(item.label)}
                </a>
              ))}
            </nav>

            <div className="mt-6">
              <LanguageSelector />
            </div>

            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openModal("mobile-menu-cta");
              }}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-lg gradient-ember text-primary-foreground font-semibold px-5 py-3.5 shadow-ember hover:brightness-110 transition"
            >
              {t("Destravar minha operação")}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
