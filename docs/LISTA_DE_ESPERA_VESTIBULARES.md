# Lista de espera do Vestibulares

A página `/produtos/vestibulares` apresenta o produto. O botão "Entrar na lista de espera" abre um formulário que inclui o pedido na lista do Vestibulares, atendida no Admin em Vestibulares > Lista de espera, e avisa `contato@cerneops.com.br`.

## Caminho do pedido

1. `src/components/site/ListaEsperaModal.tsx` envia para `/api/contact/vestibulares`.
2. A rota confere os campos (`src/lib/lista-espera.ts`), recusa menor de 18 anos, descarta envio automático e aceita até 5 envios por endereço a cada 10 minutos.
3. `src/lib/vestibulares-conexao.ts` inclui o pedido no produto, no mesmo servidor, com pedido assinado. Essa chave só serve para incluir: não lê nem apaga. Pedido repetido (mesmo e-mail, ano escolar e "para quem") não entra de novo.
4. Se o Vestibulares não responder, o e-mail sai com o assunto "cadastro FORA da lista" e os dados para atender à mão. A pessoa só vê erro se a lista e o e-mail falharem.

Dados pessoais e chave nunca vão para o registro do servidor. O contrato está em `docs/conexao-admin.md`, no repositório `cerne-vestibulares`.

## Promoção de lançamento

Desde 30/12/2026 a página anuncia "Grátis por tempo limitado". Quem pedir o acesso durante a promoção tem gratuidade vitalícia, mesmo que o código saia depois; os demais pagarão mensalidade. Vale a data do pedido, guardada no Admin e na ficha do aluno.

A promoção termina quando o Matheus decidir. Para tirar: a faixa `Promocao`, a pergunta "É grátis mesmo?" e a frase do fim da página em `src/routes/produtos.vestibulares.tsx`, e a frase do formulário em `src/components/site/ListaEsperaModal.tsx`. Registrar aqui a data do fim: é ela que diz quem tem direito.

## Variável no `.env` de produção

- `VESTIBULARES_CHAVE_SITE`: 32 caracteres ou mais, a mesma no `.env` do Vestibulares e diferente da chave do Admin.

## Teste

`npm run build` e depois `npm run qa:lista-espera`. Usa produto e e-mail simulados, sem rede.
