import { Fragment, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/cerne-logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LanguageSelector } from "@/components/site/LanguageSelector";
import { useSupraContactModal } from "@/components/site/SupraContactModal";
import { useI18n } from "@/lib/i18n";

const CORE_LOGIN_URL =
  (import.meta.env.VITE_CORE_LOGIN_URL as string | undefined) ||
  "https://core.cerneops.com.br/login";

const products = [
  {
    label: "Core",
    description: "Agentes de IA prontos para a rotina da empresa",
    to: "/#como-o-core-funciona",
  },
  {
    label: "Supra",
    description: "Implementação sob medida, com ambiente dedicado",
    to: "/#como-funciona",
  },
  {
    label: "Vestibulares",
    description: "10 questões por dia para o ENEM e os vestibulares",
    to: "/produtos/vestibulares",
  },
];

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
  { label: "Planos", to: "/#planos" },
  { label: "Porque?", to: "/porque" },
];

// Abertura com exemplo: a arte mostra só estes; os demais ficam no menu Produtos.
const lightNav = [
  { label: "Agentes", to: "/agentes-cerneops" },
  { label: "Academia", to: "/academia" },
  { label: "Planos", to: "/#planos" },
];

const lightMoreNav = [
  { label: "Plataforma", to: "/#plataforma" },
  { label: "Demo", to: "/demo" },
  { label: "Porque?", to: "/porque" },
];

const PORTUGUESE_ONLY = new Set([
  "/academia",
  "/demo",
  "/produtos/vestibulares",
]);

/** `light`: abertura com um só botão em destaque. Os destinos são os mesmos. */
export function Header({ light = false }: { light?: boolean }) {
  const { openModal } = useSupraContactModal();
  const { isEnglish, t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleDesktopNav = desktopNav.filter(
    (item) => !(isEnglish && PORTUGUESE_ONLY.has(item.to)),
  );
  const visibleProducts = products.filter(
    (item) => !(isEnglish && PORTUGUESE_ONLY.has(item.to)),
  );
  const visibleMobileNav = nav.filter(
    (item) => !(isEnglish && PORTUGUESE_ONLY.has(item.to)),
  );

  const productsMenu = (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-sm py-1 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:text-foreground">
        {t("Produtos")}
        <ChevronDown
          className={light ? "h-4 w-4 xl:h-5 xl:w-5" : "h-3.5 w-3.5"}
          aria-hidden="true"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={18}
        className="w-[330px] rounded-2xl border-border bg-surface-elevated p-2 shadow-2xl"
      >
        {visibleProducts.map((product) => (
          <DropdownMenuItem
            key={product.label}
            asChild
            className="block cursor-pointer rounded-lg px-3.5 py-3 focus:bg-foreground/5 focus:text-foreground"
          >
            <a href={product.to}>
              <span className="block text-[15px] font-semibold text-foreground">
                {product.label}
              </span>
              <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">
                {t(product.description)}
              </span>
            </a>
          </DropdownMenuItem>
        ))}
        {light ? (
          <>
            <DropdownMenuSeparator />
            {lightMoreNav.map((item) => (
              <DropdownMenuItem
                key={item.label}
                asChild
                className="block cursor-pointer rounded-lg px-3.5 py-2.5 text-[15px] focus:bg-foreground/5 focus:text-foreground"
              >
                <a href={item.to}>{t(item.label)}</a>
              </DropdownMenuItem>
            ))}
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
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
      <div
        className={
          light
            ? "mx-auto max-w-[1440px] px-[13px] pt-[27px] md:px-6 md:pt-5 lg:px-8 lg:pt-[29px]"
            : "mx-auto max-w-7xl px-6 pt-5"
        }
      >
        <div
          className={`glass flex items-center justify-between ${light ? "min-h-[49px] rounded-xl pl-4 pr-1.5 md:min-h-14 md:rounded-2xl md:px-6 lg:min-h-[74px] lg:rounded-[22px] lg:px-7 xl:px-8" : "min-h-14 rounded-2xl px-4 py-2.5 sm:px-6 md:py-3 lg:px-4 xl:px-6"}`}
        >
          <Link
            to="/"
            className={`group flex items-center ${light ? "gap-2.5 xl:gap-3.5" : "gap-2.5"}`}
          >
            <img
              src={logo}
              alt="CerneOps"
              className={`${light ? "h-6 w-6 md:h-9 md:w-9" : "h-8 w-8 md:h-9 md:w-9"} object-contain transition-transform group-hover:scale-105`}
            />
            <span
              className={`font-brand ${light ? "text-[1.55rem] md:text-[1.7rem] xl:text-[2.05rem]" : "text-[1.55rem] md:text-[1.7rem]"}`}
            >
              <span className="brand-cerne">CERNE</span>
              <span className="brand-ops">OPS</span>
            </span>
          </Link>

          <nav
            className={`hidden lg:flex items-center ${light ? "gap-7 text-[15px] text-foreground/90 xl:gap-[3.75rem] xl:text-lg" : "gap-2.5 xl:gap-8 text-[13px] xl:text-sm text-muted-foreground"}`}
          >
            {light ? productsMenu : null}
            {(light ? lightNav : visibleDesktopNav).map((item) => (
              <Fragment key={item.label}>
                <a
                  href={item.to}
                  className="hover:text-foreground transition-colors"
                >
                  {t(item.label)}
                </a>
                {item.to === "/#plataforma" ? productsMenu : null}
              </Fragment>
            ))}
          </nav>

          <div
            className={`flex items-center ${light ? "gap-1 md:gap-2 xl:gap-4" : "gap-2"}`}
          >
            <div className={light ? "hidden sm:block" : "contents"}>
              <LanguageSelector large={light} />
            </div>
            <a
              href={CORE_LOGIN_URL}
              className={
                light
                  ? "inline-flex min-h-11 items-center px-3 text-base text-foreground/90 transition-colors hover:text-foreground lg:text-[15px] xl:text-lg"
                  : "hidden sm:inline-flex text-sm lg:text-[13px] xl:text-sm text-muted-foreground hover:text-foreground transition-colors px-3 lg:px-1.5 xl:px-3 py-2"
              }
            >
              {t("Entrar")}
            </a>
            <button
              type="button"
              onClick={() => openModal("header-cta")}
              className={
                light
                  ? "hidden md:inline-flex items-center gap-1.5 whitespace-nowrap border-b border-foreground/60 pb-0.5 text-sm text-foreground transition hover:border-ember xl:text-[17px]"
                  : "hidden md:inline-flex items-center gap-2 whitespace-nowrap rounded-lg gradient-ember text-primary-foreground font-medium text-sm lg:text-[13px] xl:text-sm px-4 lg:px-3 xl:px-4 py-2.5 shadow-ember hover:brightness-110 transition"
              }
            >
              {t("Falar com a CerneOps")}
              {light ? (
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              ) : null}
            </button>
            <button
              type="button"
              aria-label={menuOpen ? t("Fechar menu") : t("Abrir menu")}
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center justify-center ${light ? "h-11 w-11 border-transparent" : "h-9 w-9 border-border bg-surface/50"} rounded-lg border text-foreground hover:border-ember/45 hover:text-ember transition`}
            >
              {light ? (
                menuOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )
              ) : menuOpen ? (
                "✕"
              ) : (
                "☰"
              )}
            </button>
          </div>
        </div>
      </div>

      {menuOpen ? (
        <div className="lg:hidden fixed inset-0 z-40">
          <button
            type="button"
            aria-label={t("Fechar menu")}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-background/75 backdrop-blur-sm"
          />
          <div className="absolute inset-y-0 right-0 w-[86%] max-w-sm overflow-y-auto border-l border-border bg-surface-elevated p-6 animate-in slide-in-from-right duration-200">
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
                <Fragment key={item.label}>
                  <a
                    href={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base text-foreground/90 hover:bg-background/50 hover:text-foreground transition"
                  >
                    {t(item.label)}
                  </a>
                  {item.to === "/#plataforma" ? (
                    <div>
                      <div className="px-3 pt-3 text-base font-semibold text-foreground">
                        {t("Produtos")}
                      </div>
                      <div className="my-1.5 ml-3 border-l border-border pl-1">
                        {visibleProducts.map((product) => (
                          <a
                            key={product.label}
                            href={product.to}
                            onClick={() => setMenuOpen(false)}
                            className="block rounded-lg px-3 py-2.5 hover:bg-background/50 transition"
                          >
                            <span className="block text-[15px] font-semibold text-foreground">
                              {product.label}
                            </span>
                            <span className="block text-sm leading-snug text-muted-foreground">
                              {t(product.description)}
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </Fragment>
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
