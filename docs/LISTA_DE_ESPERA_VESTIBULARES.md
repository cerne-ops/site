# Lista de espera do Vestibulares

A página `/produtos/vestibulares` apresenta o produto. O botão "Entrar na lista de espera" abre um formulário que grava uma linha na planilha do Matheus no Google Drive e avisa `contato@cerneops.com.br`.

## Caminho do cadastro

1. `src/components/site/ListaEsperaModal.tsx` envia para `/api/contact/vestibulares`.
2. A rota confere os campos (`src/lib/lista-espera.ts`), recusa menor de 18 anos, descarta envio automático e aceita até 5 envios por endereço a cada 10 minutos.
3. O script da planilha (`execution/planilha_lista_espera.gs`) confere a chave e só acrescenta linha. Cadastro repetido (mesmo e-mail, ano escolar e "para quem") não entra de novo.
4. Se a planilha falhar, o e-mail sai com o assunto "cadastro FORA da planilha" e os dados para incluir à mão. A pessoa só vê erro se a planilha e o e-mail falharem.

Dados pessoais e chave nunca vão para o registro do servidor.

## Variáveis no `.env` de produção

- `VESTIBULARES_LISTA_URL`: endereço do app da Web do script.
- `VESTIBULARES_LISTA_CHAVE`: chave criada pela função `configurar`.

## Ligar a planilha (uma vez)

1. Criar no Google Drive a planilha "Lista de espera – Vestibulares".
2. Extensões > Apps Script: apagar o que vier, colar `execution/planilha_lista_espera.gs` e salvar.
3. Escolher a função `configurar`, clicar em Executar e autorizar. O script só enxerga esta planilha. A chave aparece no registro de execução.
4. Implantar > Nova implantação > App da Web, executar como "Eu", acesso "Qualquer pessoa". Copiar o endereço.
5. Gravar endereço e chave no `.env` do servidor, sem mostrar em conversa ou registro, e reiniciar o `cerne-site`.
6. Fazer um cadastro de teste no Site, conferir a linha e o e-mail, e apagar a linha.

Ao mudar o script, usar Implantar > Gerenciar implantações > Editar > Nova versão: assim o endereço continua o mesmo.

## Teste

`npm run build` e depois `npm run qa:lista-espera`. Usa planilha e e-mail simulados, sem rede.
