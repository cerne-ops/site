import { useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import conquistas from "@/assets/vestibulares/conquistas.webp";
import imagem from "@/assets/vestibulares/imagem.webp";
import inicio from "@/assets/vestibulares/inicio.webp";
import painel from "@/assets/vestibulares/painel.webp";
import questao from "@/assets/vestibulares/questao.webp";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ListaEsperaModal } from "@/components/site/ListaEsperaModal";
import { cn } from "@/lib/utils";

const APP_URL = "https://cerneops.com.br/vestibulares";
const PAGE_URL = "https://cerneops.com.br/produtos/vestibulares";
const TITLE = "CerneOps Vestibulares | 10 questões por dia para o ENEM";
const DESCRIPTION =
  "10 questões por dia, do ENEM e dos grandes vestibulares, com a resposta explicada na hora e no ritmo de cada aluno.";
const SOCIAL_IMAGE = "https://cerneops.com.br/vestibulares/a/link.png";

export const Route = createFileRoute("/produtos/vestibulares")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:title", content: "CerneOps Vestibulares" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CerneOps Vestibulares" },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: VestibularesPage,
});

const PASSOS = [
  {
    titulo: "Libere com o código",
    texto:
      "Um código de uso único libera o aparelho. Depois, é só contar o ano escolar, as universidades e os cursos que deseja.",
  },
  {
    titulo: "Responda as 10 do dia",
    texto:
      "Todo dia tem Matemática, Linguagens, Ciências da Natureza e Ciências Humanas, em questões que já caíram na prova.",
  },
  {
    titulo: "Veja a evolução",
    texto:
      "O painel mostra o nível em cada área, o que está firme e o que precisa de atenção.",
  },
];

const PROVAS = ["ENEM", "FUVEST", "UNICAMP", "ITA", "UERJ", "UFPR", "UFLA"];

const MOTIVOS = [
  {
    titulo: "Desafia sem desanimar",
    texto:
      "Vai bem em Matemática? A dificuldade sobe. Está difícil em Português? Entram questões mais acessíveis até firmar.",
  },
  {
    titulo: "O erro volta na hora certa",
    texto:
      "O assunto que o aluno errou reaparece alguns dias depois, até virar acerto.",
  },
  {
    titulo: "Nenhuma área fica para trás",
    texto:
      "As quatro áreas do ENEM aparecem todos os dias, mesmo quando o aluno tem uma preferida.",
  },
  {
    titulo: "Cada aluno tem o seu caminho",
    texto:
      "Dois irmãos com a mesma idade recebem questões diferentes, conforme o que cada um já sabe.",
  },
];

const PERGUNTAS = [
  {
    pergunta: "É grátis mesmo?",
    resposta:
      "Sim. Quem pedir o acesso durante a promoção de lançamento usa de graça para sempre, mesmo que o código chegue depois. Não pedimos cartão. Quando a promoção terminar, os novos alunos pagarão uma mensalidade.",
  },
  {
    pergunta: "Como consigo um código?",
    resposta:
      "Entre na lista de espera. Liberamos os acessos aos poucos e avisamos pelo contato que você deixar.",
  },
  {
    pergunta: "Para quem é?",
    resposta:
      "Para alunos do ensino médio e de cursinho que vão prestar o ENEM ou vestibulares.",
  },
  {
    pergunta: "Preciso instalar alguma coisa?",
    resposta:
      "Não. Abre no navegador, e dá para colocar o ícone na tela do celular, como um aplicativo.",
  },
  {
    pergunta: "Quanto tempo leva por dia?",
    resposta:
      "São 10 questões, no tempo do aluno. Dá para parar e continuar no mesmo dia; quem quiser pode pedir questões extras.",
  },
  {
    pergunta: "E se eu faltar um dia?",
    resposta:
      "Tudo bem. As próximas 10 chegam no dia seguinte, e os protetores guardados seguram a sequência.",
  },
  {
    pergunta: "Substitui a escola ou o cursinho?",
    resposta:
      "Não. É um apoio diário de prática e revisão, para somar ao que o aluno já estuda.",
  },
];

const H2 =
  "font-display text-3xl font-bold leading-[1.08] text-balance sm:text-4xl lg:text-[46px]";
const H3 = "font-display text-xl font-bold leading-tight";

function VestibularesPage() {
  const [listaAberta, setListaAberta] = useState(false);
  const botoes = (className?: string) => (
    <div className={cn("mt-8 flex flex-wrap gap-3", className)}>
      <button
        type="button"
        onClick={() => setListaAberta(true)}
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl gradient-ember px-6 font-semibold text-primary-foreground shadow-ember transition hover:brightness-110 sm:w-auto"
      >
        Entrar na lista de espera
      </button>
      <a
        href={APP_URL}
        className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border border-border bg-surface/70 px-6 font-semibold transition hover:bg-surface-elevated sm:w-auto"
      >
        Já tenho o código
      </a>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main data-i18n-frozen="true" className="pt-24">
        <Promocao />
        <section
          className="overflow-hidden pt-8 pb-10 lg:pt-6 lg:pb-16"
          style={{
            background:
              "radial-gradient(ellipse at 82% 35%, oklch(0.71 0.2 42 / 0.3), transparent 46%), radial-gradient(ellipse at 5% 100%, oklch(0.55 0.18 245 / 0.3), transparent 50%)",
          }}
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="mb-3.5 font-mono text-[13px] font-medium text-ember">
                CerneOps Vestibulares
              </div>
              <h1 className="font-display text-[clamp(40px,5.6vw,68px)] font-bold leading-[1.08] text-balance">
                <span className="mb-3.5 -ml-1.5 block font-[Bebas_Neue] text-[clamp(150px,20vw,250px)] font-normal leading-[0.8] tracking-normal text-ember">
                  10{" "}
                </span>
                questões por dia, no ritmo de cada aluno
              </h1>
              <p className="mt-6 max-w-[33em] text-lg leading-relaxed text-muted-foreground lg:text-xl lg:leading-relaxed">
                Questões reais do ENEM e dos grandes vestibulares, com a
                resposta explicada na hora e uma dificuldade que acompanha a
                evolução.
              </p>
              {botoes()}
              <p className="mt-4 text-sm text-muted-foreground">
                Funciona no celular, no tablet e no computador. Por enquanto, o
                acesso é por convite.
              </p>
            </div>
            <div className="relative mx-auto h-[480px] w-full max-w-[460px] sm:h-[600px] lg:max-w-none">
              <Telefone
                src={painel}
                alt="Painel do aluno com o nível em cada área do ENEM"
                className="absolute top-0 right-0 w-[212px] rotate-[5deg] sm:w-[270px]"
              />
              <Telefone
                src={inicio}
                alt="Tela inicial com 14 dias seguidos e a missão do dia concluída"
                className="absolute top-[42px] left-0 w-[212px] -rotate-[4deg] sm:left-[6%] sm:w-[270px]"
              />
            </div>
          </div>
        </section>

        <Faixa clara>
          <Titulo texto="O aluno abre, responde e segue a vida. A escolha das questões fica por nossa conta.">
            Um pouco todo dia, sem decidir o que estudar
          </Titulo>
          <div className="grid gap-8 md:grid-cols-3">
            {PASSOS.map((passo) => (
              <div key={passo.titulo} className="border-t-2 border-ember pt-5">
                <h3 className={H3}>{passo.titulo}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {passo.texto}
                </p>
              </div>
            ))}
          </div>
        </Faixa>

        <Faixa>
          <div className="mx-auto max-w-[980px] space-y-20">
            <Tela
              titulo="Errou ou acertou, entende o porquê na hora"
              texto="Depois de cada resposta vem a solução passo a passo, o motivo de as outras alternativas não servirem e um resumo para lembrar."
              src={questao}
              alt="Questão do ENEM 2021 respondida, com a explicação passo a passo"
              credito={
                <>
                  Questão da tela: Inep / ENEM 2021,{" "}
                  <a
                    href="https://creativecommons.org/licenses/by-nd/3.0/deed.pt-br"
                    className="underline hover:text-foreground"
                  >
                    licença CC BY-ND 3.0
                  </a>
                  .
                </>
              }
            />
            <Tela
              invertida
              titulo="Constância que dá para ver"
              texto="Dias seguidos, marcos e selos valorizam quem volta todo dia. Protetores seguram a sequência quando a vida atrapalha."
              src={conquistas}
              alt="Tela de conquistas com sequência, marcos e selos"
            />
            <Tela
              titulo="Uma conquista para compartilhar"
              texto="Ao fechar a missão, o aluno monta a imagem do dia com os selos que ganhou e manda para quem quiser."
              src={imagem}
              alt="Imagem do dia com o resultado 8 de 10 pronta para compartilhar"
            />
          </div>
          <p className="mt-11 text-center text-[13px] text-muted-foreground">
            Telas reais do produto, com uma aluna fictícia.
          </p>
        </Faixa>

        <Faixa clara>
          <Titulo texto="Cada uma traz a prova e o ano. Nenhuma questão é inventada.">
            Questões que já caíram de verdade
          </Titulo>
          <ul className="mb-10 flex flex-wrap gap-2.5">
            {PROVAS.map((prova) => (
              <li
                key={prova}
                className="rounded-[10px] bg-circuit/15 px-4 py-2 font-mono text-[15px] font-medium text-circuit sm:text-lg"
              >
                [{prova}]
              </li>
            ))}
          </ul>
          <div className="grid gap-x-14 gap-y-8 md:grid-cols-2">
            {MOTIVOS.map((motivo) => (
              <div key={motivo.titulo}>
                <h3 className={H3}>{motivo.titulo}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  {motivo.texto}
                </p>
              </div>
            ))}
          </div>
        </Faixa>

        <Faixa>
          <div className="grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <h2 className={H2}>Para mães, pais e responsáveis</h2>
            <ul className="divide-y divide-border border-t border-border">
              <Garantia titulo="Pedimos só o necessário">
                Nome, idade, ano escolar, língua estrangeira, universidades e
                cursos desejados. Nada de documento ou foto.
              </Garantia>
              <Garantia titulo="Sem anúncios e sem conversa com estranhos">
                Não há propaganda, bate-papo nem ranking entre alunos. O aluno
                só compartilha a imagem se quiser.
              </Garantia>
              <Garantia titulo="Você pode ver, corrigir ou excluir">
                Os responsáveis podem pedir os dados a qualquer momento.{" "}
                <a
                  href={`${APP_URL}/privacidade`}
                  className="underline hover:text-foreground"
                >
                  Ler a privacidade do Vestibulares
                </a>
              </Garantia>
            </ul>
          </div>
        </Faixa>

        <Faixa clara>
          <Titulo>Perguntas frequentes</Titulo>
          <div className="divide-y divide-border border-y border-border">
            {PERGUNTAS.map((item, indice) => (
              <details key={item.pergunta} open={indice === 0}>
                <summary className="cursor-pointer py-4 text-[17px] font-semibold">
                  {item.pergunta}
                </summary>
                <p className="max-w-3xl pb-5 leading-relaxed text-muted-foreground">
                  {item.resposta}
                </p>
              </details>
            ))}
          </div>
        </Faixa>

        <section
          className="py-16 text-center lg:py-24"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, oklch(0.71 0.2 42 / 0.32), transparent 65%)",
          }}
        >
          <div className="mx-auto max-w-7xl px-6">
            <h2 className={H2}>As próximas 10 questões podem ser as suas</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Entre durante o lançamento e use de graça para sempre.
            </p>
            {botoes("justify-center")}
          </div>
        </section>
      </main>
      <Footer />
      <ListaEsperaModal open={listaAberta} onOpenChange={setListaAberta} />
    </div>
  );
}

// No ar até o Matheus mandar tirar. Regra em docs/LISTA_DE_ESPERA_VESTIBULARES.md.
function Promocao() {
  return (
    <section
      aria-label="Promoção de lançamento"
      className="gradient-ember text-primary-foreground"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-x-8 gap-y-2 px-6 py-4 md:flex-row md:items-center">
        <p className="shrink-0 font-[Bebas_Neue] text-[44px] leading-[0.9] sm:text-[56px]">
          Grátis por tempo limitado
        </p>
        <p className="max-w-[36em] text-base leading-snug font-medium sm:text-lg sm:leading-snug">
          <strong className="font-bold">Promoção de lançamento:</strong> quem
          entrar neste período ganha gratuidade vitalícia. Depois, o acesso será
          por mensalidade.
        </p>
      </div>
    </section>
  );
}

function Faixa({ clara, children }: { clara?: boolean; children: ReactNode }) {
  return (
    <section className={cn("py-16 lg:py-24", clara && "bg-surface")}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

function Titulo({ texto, children }: { texto?: string; children: ReactNode }) {
  return (
    <div className="mb-11 max-w-[720px]">
      <h2 className={H2}>{children}</h2>
      {texto ? (
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          {texto}
        </p>
      ) : null}
    </div>
  );
}

function Telefone({
  src,
  alt,
  className,
  lazy,
}: {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
}) {
  return (
    <div
      className={cn(
        "aspect-[585/1200] overflow-hidden rounded-[36px] border-[9px] border-[#05070b] bg-surface shadow-2xl outline-1 outline-white/20 sm:rounded-[44px]",
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        width={585}
        height={1200}
        loading={lazy ? "lazy" : undefined}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function Tela({
  titulo,
  texto,
  credito,
  src,
  alt,
  invertida,
}: {
  titulo: string;
  texto: string;
  credito?: ReactNode;
  src: string;
  alt: string;
  invertida?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid items-center gap-8 md:gap-[clamp(30px,8vw,120px)]",
        invertida ? "md:grid-cols-[290px_1fr]" : "md:grid-cols-[1fr_290px]",
      )}
    >
      <div className={invertida ? "md:order-2" : undefined}>
        <h3 className="font-display text-[clamp(25px,3vw,34px)] font-bold leading-[1.12] text-balance">
          {titulo}
        </h3>
        <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">
          {texto}
        </p>
        {credito ? (
          <p className="mt-4 text-[13px] text-muted-foreground">{credito}</p>
        ) : null}
      </div>
      <Telefone
        lazy
        src={src}
        alt={alt}
        className="mx-auto w-[264px] md:w-full"
      />
    </div>
  );
}

function Garantia({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <li className="py-4">
      <h3 className={H3}>{titulo}</h3>
      <p className="mt-1 leading-relaxed text-muted-foreground">{children}</p>
    </li>
  );
}
