# Lista de espera do Vestibulares

A página `/produtos/vestibulares` apresenta o produto. O botão "Entrar na lista de espera" abre um formulário que inclui o pedido na lista do Vestibulares, atendida no Admin em Vestibulares > Lista de espera, e avisa `contato@cerneops.com.br`.

## Caminho do pedido

1. `src/components/site/ListaEsperaModal.tsx` envia para `/api/contact/vestibulares`.
2. A rota confere os campos (`src/lib/lista-espera.ts`), recusa menor de 18 anos, descarta envio automático e aceita até 5 envios por endereço a cada 10 minutos.
3. `src/lib/vestibulares-conexao.ts` inclui o pedido no produto, no mesmo servidor, com pedido assinado. Essa chave só serve para incluir: não lê nem apaga. Pedido repetido (mesmo e-mail, ano escolar e "para quem") não entra de novo.
4. Se o Vestibulares não responder, o e-mail sai com o assunto "cadastro FORA da lista" e os dados para atender à mão. A pessoa só vê erro se a lista e o e-mail falharem.

Dados pessoais e chave nunca vão para o registro do servidor. O contrato está em `docs/conexao-admin.md`, no repositório `cerne-vestibulares`.

## Variável no `.env` de produção

- `VESTIBULARES_CHAVE_SITE`: 32 caracteres ou mais, a mesma no `.env` do Vestibulares e diferente da chave do Admin.

## Teste

`npm run build` e depois `npm run qa:lista-espera`. Usa produto e e-mail simulados, sem rede.
