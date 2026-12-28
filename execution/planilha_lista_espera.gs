/**
 * Lista de espera do CerneOps Vestibulares.
 * Mora dentro da planilha (Extensões > Apps Script) e só enxerga ela.
 *
 * @OnlyCurrentDoc
 */

const ABA = "Lista de espera";
const COLUNAS = ["Data", "Nome", "E-mail", "WhatsApp", "Ano escolar", "Acesso para", "Situação"];
const SITUACOES = ["Novo", "Convidado", "Ativo", "Saiu da lista"];

/** Rodar uma vez, pelo botão Executar. Prepara a aba e mostra a chave no registro de execução. */
function configurar() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  planilha.setSpreadsheetTimeZone("America/Sao_Paulo");
  const aba = planilha.getSheetByName(ABA) || planilha.insertSheet(ABA, 0);
  if (aba.getLastRow() === 0) {
    aba.getRange(1, 1, 1, COLUNAS.length).setValues([COLUNAS]).setFontWeight("bold");
    aba.setFrozenRows(1);
    aba.getRange("A2:A").setNumberFormat("dd/MM/yyyy HH:mm");
    aba.getRange("G2:G").setDataValidation(
      SpreadsheetApp.newDataValidation().requireValueInList(SITUACOES, true).build(),
    );
  }
  const guarda = PropertiesService.getScriptProperties();
  if (!guarda.getProperty("CHAVE")) {
    guarda.setProperty("CHAVE", (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ""));
  }
  console.log("Chave: " + guarda.getProperty("CHAVE"));
}

/** Recebe um cadastro do Site. Só acrescenta linha; nunca muda nem apaga. */
function doPost(e) {
  const trava = LockService.getScriptLock();
  try {
    const dados = JSON.parse(e.postData.contents);
    const chave = PropertiesService.getScriptProperties().getProperty("CHAVE");
    if (!chave || dados.chave !== chave) return responder({ ok: false });

    trava.waitLock(10000);
    const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(ABA);
    const paraQuem = dados.para === "filho" ? "Filho ou filha" : "A própria pessoa";
    const ultima = aba.getLastRow();
    const linhas = ultima > 1 ? aba.getRange(2, 1, ultima - 1, COLUNAS.length).getValues() : [];
    const repetido = linhas.some(
      (linha) =>
        String(linha[2]).toLowerCase() === dados.email &&
        linha[4] === dados.ano &&
        linha[5] === paraQuem &&
        linha[6] !== "Saiu da lista",
    );
    if (repetido) return responder({ ok: true, repetido: true });

    // O apóstrofo faz a planilha tratar como texto, nunca como fórmula.
    const texto = (valor) => "'" + String(valor || "");
    aba
      .getRange(ultima + 1, 1, 1, COLUNAS.length)
      .setValues([
        [
          new Date(),
          texto(dados.nome),
          texto(dados.email),
          texto(dados.whatsapp),
          texto(dados.ano),
          paraQuem,
          "Novo",
        ],
      ]);
    SpreadsheetApp.flush();
    return responder({ ok: true });
  } catch (falha) {
    console.error(falha);
    return responder({ ok: false });
  } finally {
    trava.releaseLock();
  }
}

function responder(conteudo) {
  return ContentService.createTextOutput(JSON.stringify(conteudo)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
