/* eslint-disable prettier/prettier */
/*
 * Exemplos de entrada da Demo, mantidos e revisados no próprio Site.
 * Dados fictícios. Depois de editar, rode `npm run qa:demo-results`.
 */

export const DEMO_SCENARIOS = [
  {
    "agentCode": "adaptador_receitas_inteligente",
    "title": "Adaptador de Receitas Inteligente",
    "fields": [
      {
        "key": "originalRecipe",
        "label": "Receita original",
        "rows": "10",
        "placeholder": "Ingredientes, quantidades, rendimento atual, modo de preparo e observações relevantes."
      },
      {
        "key": "adaptationGoal",
        "label": "Objetivo da adaptação",
        "rows": "5",
        "placeholder": "Ex.: aumentar para 80 porções, reduzir açúcar, substituir leite, manter textura e custo-alvo."
      },
      {
        "key": "constraints",
        "label": "Restrições e premissas",
        "rows": "4",
        "placeholder": "Ex.: equipamentos, ingredientes indisponíveis, alergênicos, perdas esperadas e arredondamentos."
      }
    ],
    "values": {
      "originalRecipe": "Bolo de cenoura para 12 fatias: 300 g de cenoura, 3 ovos, 240 ml de óleo, 360 g de açúcar, 300 g de farinha, 15 g de fermento. Forno 180 °C por 40 min.",
      "adaptationGoal": "Adaptar para 48 fatias, reduzir açúcar em 15%, manter massa úmida e indicar arredondamentos práticos por ingrediente.",
      "constraints": "Produção em assadeira retangular, balança com precisão de 5 g, evitar leite e sinalizar alergênicos comuns."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_acidentes",
    "title": "Analisador de Acidentes",
    "fields": [
      {
        "key": "incidentReport",
        "label": "Relato do incidente",
        "rows": 8
      },
      {
        "key": "contextData",
        "label": "Dados de contexto",
        "rows": 8
      },
      {
        "key": "investigationScope",
        "label": "Escopo da investigação",
        "rows": 8
      },
      {
        "key": "internalRules",
        "label": "Regras internas",
        "rows": 8
      }
    ],
    "values": {
      "incidentReport": "Incidente informado: técnico de manutenção sofreu corte superficial na mão esquerda durante ajuste de proteção em uma máquina de embalagem.\nData/hora: 14/05/2026, aproximadamente 10h20.\nLocal: linha 2 de embalagem.\nRelato inicial: a máquina estava parada, mas a proteção removível estava apoiada em bancada estreita. Ao reposicionar a peça, o técnico encostou em borda metálica sem acabamento.\nConsequência: atendimento ambulatorial interno, sem afastamento informado no relato.",
      "contextData": "Informações adicionais:\n- técnico usava óculos e calçado, mas luva anticorte não estava disponível no carrinho;\n- a ordem de serviço mencionava ajuste mecânico, sem detalhar bordas cortantes;\n- não havia registro recente de inspeção da proteção removível;\n- supervisor interrompeu a atividade e isolou a peça para avaliação.",
      "investigationScope": "Organizar hipóteses de causa, fatores contribuintes, lacunas, perguntas para investigação e ações preventivas. Não concluir culpa nem emitir laudo.",
      "internalRules": "Usar o relato como única fonte. Qualquer recomendação deve ser validada por SESMT/CIPA/responsável habilitado antes de virar ação formal."
    },
    "kind": "custom"
  },
  {
    "agentCode": "analisador_ciclo_vendas",
    "title": "Analisador de Ciclo de Vendas",
    "fields": [
      {
        "key": "pipelineContext",
        "label": "Contexto do funil",
        "rows": "6",
        "placeholder": "Ex.: segmento, ticket médio, etapas do funil, período analisado, meta e principais canais."
      },
      {
        "key": "pipelineData",
        "label": "Dados estruturados do ciclo",
        "rows": "10",
        "placeholder": "Ex.: leads por etapa, conversões, tempo médio em cada etapa, perdas por motivo, oportunidades paradas e observações do CRM."
      },
      {
        "key": "analysisLimits",
        "label": "Limites e premissas",
        "rows": "4",
        "placeholder": "Ex.: dados incompletos em uma etapa, sazonalidade, mudança de campanha, meta apenas referencial."
      }
    ],
    "values": {
      "pipelineContext": "Empresa B2B fictícia com ticket médio de R$ 18 mil, ciclo consultivo e período analisado de 90 dias. Etapas: lead, diagnóstico, proposta, negociação e ganho/perdido.",
      "pipelineData": "Leads: 180; diagnóstico: 92; proposta: 46; negociação: 21; ganhos: 9. Tempo médio: lead 3 dias, diagnóstico 8 dias, proposta 12 dias, negociação 18 dias. Perdas recorrentes: timing, preço percebido e falta de decisor.",
      "analysisLimits": "Não tratar forecast como garantia. Considerar dados de CRM incompletos em origem de lead e registrar incertezas antes de recomendar ações."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_clima_organizacional",
    "title": "Analisador de Clima Organizacional",
    "fields": [
      {
        "key": "surveyContext",
        "label": "Contexto da pesquisa",
        "rows": "6",
        "placeholder": "Ex.: pesquisa de clima do 1º semestre, áreas avaliadas, escala usada, taxa de resposta e objetivo da análise."
      },
      {
        "key": "surveyData",
        "label": "Dados agregados e comentários anonimizados",
        "rows": "10",
        "placeholder": "Ex.: médias por tema, distribuições por área sem identificar pessoas, comentários anonimizados e temas recorrentes."
      },
      {
        "key": "analysisFocus",
        "label": "Foco, limites e cuidados",
        "rows": "4",
        "placeholder": "Ex.: focar liderança e comunicação; evitar citações identificáveis; considerar grupos pequenos como sensíveis."
      }
    ],
    "values": {
      "surveyContext": "Pesquisa fictícia de clima do 1º semestre de 2026 com 118 respostas anonimizadas. Escala de 1 a 5 para liderança, comunicação, carreira, ferramentas e bem-estar.",
      "surveyData": "Média geral 3,3/5. Liderança 3,2; comunicação 3,1; carreira 2,9; ferramentas 3,8; bem-estar 3,6. Comentários anonimizados indicam dúvidas sobre plano de carreira, elogios ao suporte entre pares e preocupação com sobrecarga em dois times.",
      "analysisFocus": "Gerar leitura agregada por tema, evitar identificação de pessoas, destacar riscos de viés e sugerir ações revisáveis por RH e lideranças."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_contratos",
    "title": "Analisador de Contratos (Extrator de Cláusulas Críticas)",
    "fields": [
      {
        "key": "contractText",
        "label": "Texto do contrato",
        "rows": 8
      },
      {
        "key": "keyClauses",
        "label": "Cláusulas-chave",
        "rows": 8
      },
      {
        "key": "contractType",
        "label": "Tipo de contrato",
        "rows": 8
      }
    ],
    "values": {
      "contractText": "CONTRATO DE PRESTAÇÃO DE SERVIÇOS DE SUPORTE OPERACIONAL\n\nPartes: Alfa Comércio Ltda. (contratante) e Beta Serviços Administrativos Ltda. (contratada).\n\nVigência: 12 meses, com início em 01/06/2026 e renovação automática por igual período se nenhuma das partes notificar a outra com 30 dias de antecedência.\n\nPagamento: mensalidade de R$ 8.500,00 com vencimento todo dia 10. Atrasos superiores a 10 dias geram multa de 2% e juros de 1% ao mês.\n\nRescisão: qualquer parte poderá rescindir mediante aviso prévio de 45 dias. Rescisão sem aviso implica multa equivalente a 2 mensalidades.\n\nConfidencialidade: as partes manterão sigilo por 5 anos após o encerramento do contrato.\n\nDados pessoais: a contratada poderá tratar dados de colaboradores da contratante para execução do serviço, mas o contrato não detalha base legal, operadores, incidentes ou descarte.\n\nSLA: atendimento em até 4 horas úteis para chamados críticos. O contrato não define penalidades por descumprimento.\n\nForo: comarca de São Paulo/SP.",
      "keyClauses": "rescisão sem justa causa, renovação automática, LGPD e tratamento de dados, SLA sem penalidade, multa por atraso e multa rescisória",
      "contractType": "Prestação de serviços B2B"
    },
    "kind": "custom"
  },
  {
    "agentCode": "analisador_curva_abc_estoque",
    "title": "Analisador de Curva ABC de Estoque",
    "fields": [
      {
        "key": "period",
        "label": "Período da análise",
        "rows": 8
      },
      {
        "key": "manualData",
        "label": "Dados informados manualmente",
        "rows": 8
      }
    ],
    "values": {
      "period": "Últimos 6 meses",
      "manualData": "item_id,nome_produto,custo_unitario,quantidade\n001,Parafuso M8,1.50,1000\n002,Tinta Branca 18L,250.00,10\n003,Placa de Circuito,150.00,100\n004,Cabo HDMI,25.00,120\n005,Embalagem Papel Kraft,2.30,1500\n006,Fonte 12V,48.00,80"
    },
    "kind": "custom"
  },
  {
    "agentCode": "analisador_desvio_cronograma",
    "title": "Analisador de Desvio de Cronograma",
    "fields": [
      {
        "key": "baselineSchedule",
        "label": "Cronograma base informado",
        "rows": "7",
        "placeholder": "Ex.: atividades previstas, datas planejadas, durações, marcos e dependências relevantes."
      },
      {
        "key": "actualProgress",
        "label": "Avanço real e fatos ocorridos",
        "rows": "8",
        "placeholder": "Ex.: atividades concluídas, atrasos, frentes paradas, materiais pendentes, restrições e evidências textuais."
      },
      {
        "key": "analysisOptions",
        "label": "Foco da análise",
        "rows": "4",
        "placeholder": "Ex.: apontar desvios por atividade, separar causa provável de evidência, sugerir plano de recuperação preliminar."
      }
    ],
    "values": {
      "baselineSchedule": "Cronograma fictício previa demolição semana 1, drywall semanas 2 e 3, elétrica semana 3, pintura semana 4 e piso semana 5. Marco de entrega: fim da semana 5.",
      "actualProgress": "No fim da semana 3, drywall da sala 401 concluído, sala 402 pendente por falta de liberação elétrica. Material de piso atrasado 5 dias. Pintura não iniciou.",
      "analysisOptions": "Comparar planejado versus realizado, listar desvios, indicar evidências textuais e sugerir ações preliminares sem pleito oficial."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_fluxo_caixa",
    "title": "Analisador de Fluxo de Caixa",
    "fields": [
      {
        "key": "cashContext",
        "label": "Contexto financeiro",
        "rows": "5",
        "placeholder": "Ex.: empresa fictícia, moeda, período analisado, saldo inicial, sazonalidade e objetivo da projeção."
      },
      {
        "key": "cashData",
        "label": "Dados de entradas, saídas e provisões",
        "rows": "11",
        "placeholder": "Ex.: saldo inicial R$ 120.000; receitas previstas por semana; despesas fixas, fornecedores, folha, impostos e vencimentos relevantes."
      },
      {
        "key": "projectionRules",
        "label": "Premissas e limites",
        "rows": "4",
        "placeholder": "Ex.: considerar 60 dias, despesas variáveis por média histórica, dados incompletos em recebíveis."
      }
    ],
    "values": {
      "cashContext": "Empresa fictícia de serviços B2B, moeda BRL, saldo inicial de R$ 120.000 em 01/06/2026 e horizonte desejado de 60 dias.",
      "cashData": "Receitas previstas: semana 1 R$ 45.000, semana 2 R$ 32.000, semana 3 R$ 58.000, semana 4 R$ 40.000. Saídas: folha R$ 70.000 dia 05, fornecedores R$ 38.000 dia 10, impostos R$ 22.000 dia 20, aluguel R$ 12.000 dia 07. Contas a receber com risco de atraso: cliente Alfa R$ 25.000.",
      "projectionRules": "Não tratar como previsão definitiva. Registrar premissas de recebimento, possíveis atrasos e necessidade de conferência antes de antecipar recebíveis ou renegociar pagamentos."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_glosas",
    "title": "Analisador de Glosas",
    "fields": [
      {
        "key": "denialStatement",
        "label": "Demonstrativo ou motivo da glosa",
        "rows": "10",
        "placeholder": "Cole convênio, lote, itens glosados, códigos/motivos, valores e observações recebidas."
      },
      {
        "key": "evidenceData",
        "label": "Evidências informadas pela clínica",
        "rows": "8",
        "placeholder": "Cole trechos de guia, evolução, pedido, justificativa, autorização ou comprovantes já disponíveis em texto."
      },
      {
        "key": "appealRules",
        "label": "Regras internas ou prazo de recurso",
        "rows": "4",
        "placeholder": "Ex.: prazo de recurso, tabela TUSS/CBHPM usada, política interna e formato desejado."
      }
    ],
    "values": {
      "denialStatement": "Convênio fictício VidaSaúde. Lote 45890. Item glosado: taxa de sala R$ 400,00 por motivo ausência de justificativa. Item glosado: material cirúrgico R$ 150,00 por quantidade divergente.",
      "evidenceData": "Evidência textual: guia assinada informa procedimento ambulatorial. Evolução descreve observação por 4 horas. Registro de enfermagem está completo para primeira e segunda hora, mas incompleto nas horas finais.",
      "appealRules": "Prazo de recurso: 30 dias. Usar linguagem administrativa objetiva. Separar glosa devida, indevida e pendente de evidência."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_incentivos_fiscais",
    "title": "Analisador de Incentivos Fiscais",
    "fields": [
      {
        "key": "companyTaxProfile",
        "label": "Perfil fiscal da empresa",
        "rows": "7",
        "placeholder": "Ex.: CNAE principal/secundários, regime tributário, UF, município, faturamento aproximado e atividades."
      },
      {
        "key": "productsServices",
        "label": "Produtos, serviços e NCMs informados",
        "rows": "8",
        "placeholder": "Ex.: lista textual de NCMs, serviços, origem/destino, principais receitas e observações de cadastro."
      },
      {
        "key": "taxFocus",
        "label": "Foco, perfil de risco e limites",
        "rows": "5",
        "placeholder": "Ex.: ICMS e PIS/COFINS, perfil conservador, sem afirmar enquadramento definitivo ou economia garantida."
      }
    ],
    "values": {
      "companyTaxProfile": "Empresa fictícia de software e equipamentos para agronegócio, CNAE principal 62.01-5-01, CNAE secundário 28.33-0-00, Lucro Real, SP, atua com desenvolvimento sob encomenda e venda de equipamentos.",
      "productsServices": "Produtos informados: máquinas agrícolas NCM 8432.80.00, sensores para irrigação, serviços de desenvolvimento de software e manutenção. Parte do cadastro usa NCM genérico a revisar.",
      "taxFocus": "Foco em oportunidades federais e estaduais, perfil conservador, listar apenas hipóteses para avaliação da contabilidade e não prometer economia."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_kpis",
    "title": "Analisador de KPIs",
    "fields": [
      {
        "key": "kpiData",
        "label": "KPIs e metas",
        "rows": "10",
        "placeholder": "Ex.: NPS, TME, conversão, churn, margem, SLA, metas, períodos e variação."
      },
      {
        "key": "businessContext",
        "label": "Contexto e eventos",
        "rows": "6",
        "placeholder": "Ex.: mudanças de equipe, campanha, sazonalidade, incidentes, alteração de processo ou dados faltantes."
      },
      {
        "key": "analysisFocus",
        "label": "Foco da análise",
        "rows": "4",
        "placeholder": "Ex.: priorizar desvios de meta, correlações prováveis, riscos de dados incompletos e próximos passos."
      }
    ],
    "values": {
      "kpiData": "NPS caiu de 72 para 61 em abril. Tempo médio de espera subiu de 3 para 8 minutos. Conversão comercial caiu de 18% para 14%. Churn mensal subiu de 2,1% para 3,4%. Meta de SLA era 90%, realizado 82%.",
      "businessContext": "Em abril houve troca de ferramenta de atendimento, aumento de tickets e ausência de dois analistas. Parte dos dados de atendimento do dia 12 não foi consolidada.",
      "analysisFocus": "Evitar causalidade definitiva. Separar hipóteses, evidências, riscos de dados incompletos e ações revisáveis para gestores."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_objecoes_vendas",
    "title": "Analisador de Objeções de Vendas",
    "fields": [
      {
        "key": "interactionText",
        "label": "Conteúdo das interações",
        "rows": 8
      },
      {
        "key": "catalogText",
        "label": "Conteúdo do catálogo",
        "rows": 8
      }
    ],
    "values": {
      "interactionText": "Vendedor: Temos um plano que automatiza follow-up comercial e reduz perda de oportunidades.\nCliente: Parece bom, mas está muito caro para o meu momento.\nVendedor: Entendo. Hoje qual faixa de investimento você considera viável?\nCliente: Outra empresa me ofereceu algo parecido por um valor menor.\nVendedor: Perfeito, podemos comparar os escopos para garantir equivalência.\nCliente: Também não sei se preciso disso agora, talvez no próximo trimestre.",
      "catalogText": "Preço: enfatizar retorno em produtividade e redução de perda de oportunidades.\nConcorrência: comparar escopo, suporte e resultados entregues.\nTiming: propor piloto curto com meta mensurável em 30 dias."
    },
    "kind": "custom"
  },
  {
    "agentCode": "analisador_precos_concorrentes",
    "title": "Analisador de Preços de Concorrentes",
    "fields": [
      {
        "key": "ownPrices",
        "label": "Preços próprios",
        "rows": "7",
        "placeholder": "Produto, tamanho/gramatura, preço, canal, custo, margem desejada e data."
      },
      {
        "key": "competitorPrices",
        "label": "Preços de concorrentes permitidos",
        "rows": "9",
        "placeholder": "Concorrente, produto, tamanho, preço, canal, data da coleta e observações de comparabilidade."
      },
      {
        "key": "pricingPolicy",
        "label": "Política e limites",
        "rows": "4",
        "placeholder": "Ex.: não reduzir abaixo de margem mínima, manter posicionamento premium, considerar delivery."
      }
    ],
    "values": {
      "ownPrices": "Hambúrguer artesanal 180 g R$ 32, custo estimado R$ 14, margem alvo 55%. Combo hambúrguer + batata R$ 45.",
      "competitorPrices": "Concorrente A: hambúrguer 160 g R$ 29 no salão em 20/06/2026. Concorrente B: hambúrguer 180 g R$ 36 no delivery, taxa separada. Concorrente C: combo similar R$ 42.",
      "pricingPolicy": "Não recomendar preço abaixo de margem de contribuição de 45%. Considerar posicionamento artesanal premium."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_relatorios_inspecao",
    "title": "Analisador de Relatórios de Inspeção",
    "fields": [
      {
        "key": "unit",
        "label": "Unidade",
        "rows": 8
      },
      {
        "key": "inspectionType",
        "label": "Tipo de inspeção",
        "rows": 8
      },
      {
        "key": "referenceDate",
        "label": "Data de referência",
        "rows": 8
      },
      {
        "key": "criteria",
        "label": "Critérios",
        "rows": 8
      },
      {
        "key": "reportText",
        "label": "Conteúdo do relatório",
        "rows": 8
      }
    ],
    "values": {
      "unit": "CD Campinas - almoxarifado e doca",
      "inspectionType": "Inspeção preventiva mensal",
      "referenceDate": "18/05/2026",
      "criteria": "Política interna de circulação, acesso a equipamentos de emergência, uso de EPI e registros de checklist.",
      "reportText": "Relatório de inspeção interna - Almoxarifado e doca de recebimento\nData: 18/05/2026\nUnidade: CD Campinas\nTipo: inspeção preventiva mensal\nObservações:\n- Corredor B com paletes fora da faixa demarcada, reduzindo área de circulação.\n- Extintor próximo a doca 2 com acesso parcialmente obstruído por carrinho de separação.\n- Dois colaboradores relataram uso irregular de protetor auricular durante descarga.\n- Checklist de empilhadeira preenchido, mas sem assinatura do operador no turno da manhã.\n- Piso da doca 1 com ponto de óleo sinalizado pela equipe, aguardando limpeza definitiva.\nEvidências textuais: fotos foram mencionadas no relatório original, mas não estão coladas aqui."
    },
    "kind": "custom"
  },
  {
    "agentCode": "analisador_sazonalidade",
    "title": "Analisador de Sazonalidade",
    "fields": [
      {
        "key": "salesHistory",
        "label": "Histórico de vendas estruturado",
        "rows": "11",
        "placeholder": "Ex.: vendas mensais por categoria nos últimos 24 meses, picos, vales, campanhas e eventos relevantes."
      },
      {
        "key": "eventsContext",
        "label": "Eventos, campanhas e contexto",
        "rows": "5",
        "placeholder": "Ex.: Black Friday, feriados locais, sazonalidade climática, ruptura de estoque ou vendas B2B atípicas."
      },
      {
        "key": "analysisSettings",
        "label": "Nível de agregação e limites",
        "rows": "4",
        "placeholder": "Ex.: analisar por categoria, sensibilidade média, remover outliers conhecidos e sinalizar dados insuficientes."
      }
    ],
    "values": {
      "salesHistory": "Categoria Eletrônicos, média mensal de 2024 e 2025 em unidades: Jan 70, Fev 74, Mar 92, Abr 95, Mai 110, Jun 96, Jul 90, Ago 106, Set 97, Out 101, Nov 138, Dez 142. Categoria Climatização tem pico em Jan/Fev e queda em Jun/Jul.",
      "eventsContext": "Eventos conhecidos: Dia das Mães em maio, Dia dos Pais em agosto, Black Friday em novembro, Natal em dezembro. Houve ruptura parcial de estoque em novembro de 2025 para notebooks.",
      "analysisSettings": "Agrupar por categoria, sensibilidade média, tratar eventos como hipóteses e evitar conclusões definitivas sobre compras futuras."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_sentimento_reviews",
    "title": "Analisador de Sentimento de Avaliações (Reviews)",
    "fields": [
      {
        "key": "reviewsInput",
        "label": "Avaliações",
        "rows": 8
      },
      {
        "key": "criteriaInput",
        "label": "Critérios de análise",
        "rows": 8
      }
    ],
    "values": {
      "reviewsInput": "Entrega super rápida e produto excelente. Recomendo demais.\nO atendimento foi educado, mas meu problema não foi resolvido.\nAchei o preço acima do esperado para a qualidade entregue.\nInterface intuitiva e fácil de usar no dia a dia.\nDemorou para responder no suporte e fiquei sem retorno por 2 dias.",
      "criteriaInput": "atendimento ao cliente, tempo de entrega, qualidade do produto, preço"
    },
    "kind": "custom"
  },
  {
    "agentCode": "analisador_tempo_resposta",
    "title": "Analisador de Tempo de Resposta",
    "fields": [
      {
        "key": "slaContext",
        "label": "Contexto de SLA e atendimento",
        "rows": "6",
        "placeholder": "Ex.: canais, horários úteis, regras de SLA, fila, período e tipo de cliente."
      },
      {
        "key": "responseData",
        "label": "Dados de tempos e tickets",
        "rows": "10",
        "placeholder": "Ex.: tickets por canal, primeira resposta, tempo de resolução, backlog, casos fora do SLA e observações de escala."
      },
      {
        "key": "dataLimits",
        "label": "Premissas e dados incompletos",
        "rows": "4",
        "placeholder": "Ex.: fuso horário, tickets sem data de encerramento, mudança de equipe, feriados não tratados."
      }
    ],
    "values": {
      "slaContext": "Operação fictícia de suporte B2B com atendimento em dias úteis das 8h às 18h. SLA de primeira resposta em até 4h e resolução em até 48h para tickets padrão.",
      "responseData": "Período de 30 dias: 420 tickets. Primeira resposta média 3h20, p90 7h10. Resolução média 34h, p90 72h. Backlog atual 38 tickets. Canais: email 60%, chat 30%, telefone 10%. Casos fora do SLA concentrados em segunda-feira e fila técnica.",
      "dataLimits": "Alguns tickets não possuem encerramento, feriados não foram normalizados e horários fora do expediente podem distorcer média simples."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analisador_turnover",
    "title": "Analisador de Turnover",
    "fields": [
      {
        "key": "turnoverContext",
        "label": "Contexto e período analisado",
        "rows": "6",
        "placeholder": "Ex.: período, efetivo médio, total de desligamentos, meta interna e recortes autorizados."
      },
      {
        "key": "turnoverData",
        "label": "Dados agregados de desligamentos e efetivo",
        "rows": "10",
        "placeholder": "Ex.: desligamentos por área/cargo/tempo de casa, motivos agregados, efetivo médio e dados anonimizados."
      },
      {
        "key": "analysisLimits",
        "label": "Foco, limites e cuidados",
        "rows": "4",
        "placeholder": "Ex.: foco em turnover voluntário, grupos pequenos devem ser mascarados, conclusões como hipóteses revisáveis."
      }
    ],
    "values": {
      "turnoverContext": "Análise fictícia de turnover dos últimos 12 meses. Efetivo médio de 240 pessoas, 42 desligamentos, meta interna de turnover anual até 12%.",
      "turnoverData": "Dados agregados: Vendas 18 desligamentos, Atendimento 10, Tecnologia 6, Administrativo 8. Motivos anonimizados: remuneração 32%, liderança 24%, carreira 21%, sobrecarga 18%, outros 5%. Grupos com menos de 5 casos devem ser tratados como sensíveis.",
      "analysisLimits": "Analisar tendências agregadas, destacar incertezas e evitar causalidade definitiva. Não gerar ranking individual nem recomendação de demissão ou punição."
    },
    "kind": "definition"
  },
  {
    "agentCode": "analista_enquadramento_tributario_simples",
    "title": "Analista de Enquadramento Tributário Simples",
    "fields": [
      {
        "key": "companyProfile",
        "label": "Perfil da empresa",
        "rows": 8
      },
      {
        "key": "revenue",
        "label": "Receita",
        "rows": 8
      },
      {
        "key": "expenses",
        "label": "Despesas",
        "rows": 8
      },
      {
        "key": "payroll",
        "label": "Folha de pagamento",
        "rows": 8
      },
      {
        "key": "currentRegime",
        "label": "Regime atual",
        "rows": 8
      },
      {
        "key": "regimes",
        "label": "Regimes a comparar",
        "rows": 8
      },
      {
        "key": "constraints",
        "label": "Restrições",
        "rows": 8
      }
    ],
    "values": {
      "companyProfile": "Empresa de serviços de tecnologia em SP, CNAE 6201-5/01, 18 colaboradores e dois sócios.",
      "revenue": "Receita bruta dos últimos 12 meses: R$ 2.180.000,00. Projeção próximo ano: R$ 2.650.000,00.",
      "expenses": "Despesas operacionais anuais informadas, sem a folha: R$ 940.400,00. Margem operacional: 22% antes de impostos.",
      "payroll": "Folha anual informada: R$ 760.000,00, incluindo encargos estimados conforme dados internos.",
      "currentRegime": "Regime atual: Simples Nacional. A empresa quer avaliar se deve permanecer ou comparar com Lucro Presumido.",
      "regimes": "Comparar Simples Nacional, Lucro Presumido e Lucro Real apenas como simulação preliminar. Premissas informadas para a conta: Simples com limite anual de R$ 4.800.000,00, Anexo III quando o Fator R é de pelo menos 28% e faixa de R$ 1.800.000,01 a R$ 3.600.000,00 com alíquota de 21% e dedução de R$ 125.640,00. Presumido com base de 32%, IRPJ de 15%, adicional de 10% sobre a base anual acima de R$ 240.000,00, CSLL de 9%, PIS de 0,65% e COFINS de 3%. Lucro Real com IRPJ, adicional e CSLL iguais sobre o lucro, PIS/COFINS de 9,25% sem créditos. ISS de 5% no Presumido e no Real. Contribuição previdenciária patronal fora da conta.",
      "constraints": "Não emitir parecer definitivo. Indicar lacunas para contador revisar fator R, anexos, sublimites e atividades vedadas."
    },
    "kind": "custom"
  },
  {
    "agentCode": "auditor_boas_praticas_fabricacao",
    "title": "Auditor de Boas Práticas de Fabricação (BPF)",
    "fields": [
      {
        "key": "bpfEvidence",
        "label": "Evidências observadas",
        "rows": "10",
        "placeholder": "Descrição textual de área, manipulação, higiene, armazenamento, temperatura, pragas, EPIs e registros."
      },
      {
        "key": "checklistCriteria",
        "label": "Critérios/checklist interno",
        "rows": "6",
        "placeholder": "Critérios internos, POPs, frequência, responsáveis e requisitos informados pela empresa."
      },
      {
        "key": "auditGoal",
        "label": "Objetivo da auditoria",
        "rows": "4",
        "placeholder": "Ex.: priorizar não conformidades, criar plano de ação e separar evidência de hipótese."
      }
    ],
    "values": {
      "bpfEvidence": "Área de manipulação com pia exclusiva, sabonete disponível, lixeira com pedal. Registro de temperatura da câmara incompleto em 3 dias. Ingredientes secos em prateleira alta, dois potes sem etiqueta de abertura.",
      "checklistCriteria": "Checklist interno exige identificação de lote/data de abertura, registro diário de temperatura, uniforme completo e limpeza registrada por turno.",
      "auditGoal": "Classificar riscos por severidade, listar evidências, perguntas de confirmação e ações corretivas revisáveis."
    },
    "kind": "definition"
  },
  {
    "agentCode": "auditor_conformidade",
    "title": "Auditor de Conformidade",
    "fields": [
      {
        "key": "documentContent",
        "label": "Conteúdo ou processo a auditar",
        "rows": "11",
        "placeholder": "Ex.: política, procedimento, controles, cláusulas ou processo descrito em texto."
      },
      {
        "key": "referenceRules",
        "label": "Norma, política ou critério de referência",
        "rows": "7",
        "placeholder": "Ex.: LGPD, ISO, política interna, checklist regulatório ou critérios de auditoria informados pelo usuário."
      },
      {
        "key": "auditSettings",
        "label": "Rigor, escopo e limites",
        "rows": "4",
        "placeholder": "Ex.: rigor moderado, foco em riscos altos, sem concluir conformidade legal definitiva."
      }
    ],
    "values": {
      "documentContent": "Política interna de privacidade informa coleta de nome, e-mail e telefone para atendimento. Não descreve prazo de retenção, canal do titular ou rotina de exclusão. Equipe comercial exporta listas para planilha compartilhada.",
      "referenceRules": "Referencial informado pelo usuário: princípios de finalidade, transparência, minimização, segurança, retenção limitada e canal para exercício de direitos.",
      "auditSettings": "Rigor moderado, priorizar riscos altos e sugestões revisáveis. Não emitir laudo final nem afirmar conformidade legal definitiva."
    },
    "kind": "definition"
  },
  {
    "agentCode": "auditor_conformidade_imagens",
    "title": "Auditor de Conformidade de Imagens (Controle de Qualidade)",
    "fields": [
      {
        "key": "rules",
        "label": "Regras",
        "rows": 8
      },
      {
        "key": "context",
        "label": "Contexto",
        "rows": 8
      }
    ],
    "values": {
      "rules": "Toda oferta deve informar prazo de validade e condição principal.\nNão usar promessa de resultado garantido.\nDepoimentos exigem registro de autorização.\nQuando a regra depender de leitura visual real, marcar como \"não avaliável\" e pedir revisão humana.",
      "context": "Campanha B2B para redes sociais em junho. Público: gestores de pequenas empresas. Revisão final será feita por marketing e jurídico.\n\nArquivos enviados, com descrição e observação da equipe:\n1) banner_lancamento_1080x1080.png | Instagram Feed | Banner de lançamento com desconto de 20%. Observação: texto promocional precisa incluir validade da oferta.\n2) story_depoimento_cliente.png | Instagram Stories | Depoimento de cliente com nome e cargo. Observação: revisar autorização de uso de imagem e depoimento.\n3) capa_linkedin_relatorio.png | LinkedIn | Capa com o título \"Relatório executivo de produtividade\". Observação: manter tom consultivo e evitar promessa de resultado garantido."
    },
    "kind": "custom"
  },
  {
    "agentCode": "auditor_duplicidade_pagamentos",
    "title": "Auditor de Duplicidade de Pagamentos",
    "fields": [
      {
        "key": "auditContext",
        "label": "Contexto da auditoria",
        "rows": "5",
        "placeholder": "Ex.: período, origem dos dados, moeda, janela de comparação e tolerância de valor."
      },
      {
        "key": "paymentData",
        "label": "Lista de pagamentos",
        "rows": "11",
        "placeholder": "Ex.: 10/04 Fornecedor A NF 123 R$ 4.500 boleto; 12/04 Fornecedor A NF 123 R$ 4.500 PIX; inclua observações conhecidas."
      },
      {
        "key": "auditRules",
        "label": "Regras, tolerâncias e exceções",
        "rows": "4",
        "placeholder": "Ex.: tolerância R$ 0,05; janela 30 dias; pagamentos recorrentes de aluguel não devem ser marcados como duplicidade sem evidência."
      }
    ],
    "values": {
      "auditContext": "Auditoria fictícia de pagamentos em BRL, período abril/2026, janela de 30 dias e tolerância de R$ 0,05 para arredondamento.",
      "paymentData": "10/04/2026 Tech Equipamentos NF 987 R$ 7.500 boleto; 10/04/2026 Tech Equipamentos transferência PIX R$ 7.500 doc 987; 15/04/2026 Limpeza Brilho NF 1452 R$ 4.500; 18/04/2026 Limpeza Brilho NF 1452 R$ 4.500; 05/04/2026 Papelaria Central recibo R$ 850; 25/04/2026 Papelaria Central recibo R$ 850.",
      "auditRules": "Classificar apenas como suspeita, considerar pagamentos recorrentes e exigir conferência humana antes de qualquer contato com fornecedor."
    },
    "kind": "definition"
  },
  {
    "agentCode": "calculador_margem_lucro",
    "title": "Calculador de Margem de Lucro",
    "fields": [
      {
        "key": "marginContext",
        "label": "Contexto da análise",
        "rows": "5",
        "placeholder": "Ex.: período, moeda, tipo de produto/serviço, critério de margem e objetivo da análise."
      },
      {
        "key": "salesCostData",
        "label": "Dados de vendas, custos e despesas",
        "rows": "11",
        "placeholder": "Ex.: Produto A: preço R$ 150, custo direto R$ 95, qtd 120; Produto B: preço R$ 80, custo R$ 76, qtd 300; despesas fixas R$ 45.000."
      },
      {
        "key": "calculationRules",
        "label": "Premissas, rateio e limites",
        "rows": "4",
        "placeholder": "Ex.: margem alvo 30%, rateio por faturamento, impostos fora da base, arredondamento em duas casas."
      }
    ],
    "values": {
      "marginContext": "Análise fictícia de rentabilidade mensal em BRL para portfólio de produtos e serviços, período abril/2026.",
      "salesCostData": "Produto Alpha: preço unitário R$ 150, custo direto R$ 95, quantidade 120. Produto Beta: preço R$ 80, custo direto R$ 76, quantidade 300. Serviço Premium: preço R$ 5.000, custo direto R$ 700, quantidade 8. Despesas fixas do período: R$ 42.000.",
      "calculationRules": "Calcular margem bruta e contribuição estimada. Ratear despesas por faturamento quando aplicável. Não considerar impostos se não informados."
    },
    "kind": "definition"
  },
  {
    "agentCode": "calculador_perdas_sobras",
    "title": "Calculador de Perdas e Sobras",
    "fields": [
      {
        "key": "productionSalesData",
        "label": "Produção, vendas e sobras",
        "rows": "10",
        "placeholder": "Ex.: item, produzido, vendido, sobra, descarte, custo unitário, período e turno."
      },
      {
        "key": "lossContext",
        "label": "Contexto das perdas",
        "rows": "5",
        "placeholder": "Ex.: clima, evento, erro de previsão, validade, ruptura, devolução ou falha de processo."
      },
      {
        "key": "analysisGoal",
        "label": "Objetivo da análise",
        "rows": "4",
        "placeholder": "Ex.: reduzir desperdício, ajustar produção, identificar itens críticos e priorizar ações."
      }
    ],
    "values": {
      "productionSalesData": "Segunda: sanduíche natural produzido 120, vendido 87, sobra 25, descarte 8, custo R$ 5,80. Salada pote produzido 90, vendido 72, sobra 12, descarte 6, custo R$ 7,20.",
      "lossContext": "Chuva forte reduziu fluxo no almoço. Houve pedido corporativo cancelado às 10h. Validade dos sanduíches era o mesmo dia.",
      "analysisGoal": "Calcular perdas estimadas, separar hipóteses de evidências e sugerir ajustes revisáveis para próxima semana."
    },
    "kind": "definition"
  },
  {
    "agentCode": "classificador_roteador_tickets",
    "title": "Classificador e Roteador de E-mails/Tickets",
    "fields": [
      {
        "key": "ticketsInput",
        "label": "Tickets e e-mails",
        "rows": 8
      },
      {
        "key": "rulesInput",
        "label": "Regras de classificação e roteamento",
        "rows": 8
      }
    ],
    "values": {
      "ticketsInput": "ID: joao@empresa.com | Assunto: Cobrança duplicada | Mensagem: Fui cobrado duas vezes no cartão este mês. Preciso estorno hoje.\nID: maria@empresa.com | Assunto: Erro no acesso | Mensagem: Não consigo entrar no sistema desde as 14h. Aparece erro 500 urgente.\nID: paulo@empresa.com | Assunto: Dúvida comercial | Mensagem: Gostaria de cotação para plano anual com 25 usuários.",
      "rulesInput": "Cobrança, nota fiscal e boleto -> Financeiro.\nErro de login, indisponibilidade e bug -> Suporte.\nCotação, proposta e upgrade -> Vendas.\nCliente VIP ou sistema fora do ar -> prioridade alta."
    },
    "kind": "custom"
  },
  {
    "agentCode": "comparador_orcamentos_fornecedores",
    "title": "Comparador de Orçamentos de Fornecedores",
    "fields": [
      {
        "key": "criteria",
        "label": "Critérios",
        "rows": 8
      },
      {
        "key": "manualInput",
        "label": "Entrada manual",
        "rows": 8
      }
    ],
    "values": {
      "criteria": "Priorizar menor preço total com prazo de entrega até 7 dias.\nConsiderar impostos e frete no custo final. Os preços informados já incluem impostos.\nPreferir condição de pagamento mínima de 30 dias.",
      "manualInput": "Fornecedor A\n- Item: Caixa organizadora 50L\n- Quantidade: 20\n- Preço unitário: R$ 115,00\n- Frete: R$ 0,00\n- Prazo entrega: 5 dias\n- Pagamento: 30 dias\n\nFornecedor B\n- Item: Caixa organizadora 50L\n- Quantidade: 20\n- Preço unitário: R$ 109,00\n- Frete: R$ 180,00\n- Prazo entrega: 3 dias\n- Pagamento: 15 dias\n\nFornecedor C\n- Item: Caixa organizadora 50L\n- Quantidade: 20\n- Preço unitário: R$ 112,00\n- Frete: R$ 50,00\n- Prazo entrega: 7 dias\n- Pagamento: 45 dias"
    },
    "kind": "custom"
  },
  {
    "agentCode": "conciliador_extrato_bancario",
    "title": "Conciliador de Extrato Bancário Simples",
    "fields": [
      {
        "key": "manualStatement",
        "label": "Extrato informado manualmente",
        "rows": 8
      },
      {
        "key": "manualRules",
        "label": "Regras informadas manualmente",
        "rows": 8
      },
      {
        "key": "suggestCategories",
        "label": "Sugerir categorias",
        "rows": 8
      },
      {
        "key": "ignoreLowValue",
        "label": "Ignorar valores baixos",
        "rows": 8
      }
    ],
    "values": {
      "manualStatement": "Saldo inicial em 20/04/2026: R$ 3.200,00\n2026-04-20;PIX CLIENTE ALFA;2500.00;crédito\n2026-04-20;PAGAMENTO FORNECEDOR XPTO;-1500.00;débito\n2026-04-21;SAQUE 24H AG 1234;-200.00;débito",
      "manualRules": "PIX CLIENTE=Recebimentos\nFORNECEDOR=Fornecedores\nSAQUE=Retirada de Caixa",
      "suggestCategories": "Sim",
      "ignoreLowValue": "Sim"
    },
    "kind": "custom"
  },
  {
    "agentCode": "conferente_documentacao_admissao",
    "title": "Conferente de Documentação de Admissão",
    "fields": [
      {
        "key": "admissionType",
        "label": "Tipo de admissão",
        "rows": 8
      },
      {
        "key": "validationRigor",
        "label": "Rigor da validação",
        "rows": 8
      },
      {
        "key": "nationality",
        "label": "Nacionalidade",
        "rows": 8
      },
      {
        "key": "candidateName",
        "label": "Nome do candidato",
        "rows": 8
      },
      {
        "key": "candidateCpf",
        "label": "CPF do candidato",
        "rows": 8
      },
      {
        "key": "birthDate",
        "label": "Data de nascimento",
        "rows": 8
      },
      {
        "key": "expectedStartDate",
        "label": "Data prevista de início",
        "rows": 8
      },
      {
        "key": "role",
        "label": "Cargo",
        "rows": 8
      },
      {
        "key": "candidateEmail",
        "label": "E-mail do candidato",
        "rows": 8
      },
      {
        "key": "documentsText",
        "label": "Conteúdo dos documentos",
        "rows": 8
      },
      {
        "key": "customRequirements",
        "label": "Requisitos personalizados",
        "rows": 8
      }
    ],
    "values": {
      "admissionType": "CLT",
      "validationRigor": "Médio",
      "nationality": "Brasileira",
      "candidateName": "Maria Eduarda Almeida Santos",
      "candidateCpf": "000.000.000-00",
      "birthDate": "17/08/1994",
      "expectedStartDate": "20/05/2026",
      "role": "Assistente Administrativo",
      "candidateEmail": "maria.eduarda.exemplo@empresa.com.br",
      "documentsText": "DOCUMENTO: RG / Documento de identificação com foto\nNome: Maria Eduarda Almeida Santos\nRG: 45.789.123-4 SSP/SP\nCPF: 000.000.000-00\nData de nascimento: 17/08/1994\nData de emissão: 12/03/2022\nValidade: indeterminada\n\nDOCUMENTO: CPF\nNome: Maria Eduarda Almeida Santos\nCPF: 000.000.000-00\nSituação cadastral: regular\n\nDOCUMENTO: Comprovante de residência\nTitular: Maria Eduarda Almeida Santos\nEndereço: Rua das Acácias, 120, Apto 42, São Paulo/SP\nCompetência: 04/2026\nData de emissão: 18/04/2026\n\nDOCUMENTO: ASO - Exame admissional\nNome: Maria Eduarda Almeida Santos\nCPF: 000.000.000-00\nCargo: Assistente Administrativo\nResultado: apta\nData do exame: 30/04/2026\n\nDOCUMENTO: Dados bancários\nNome: Maria Eduarda Almeida Santos\nBanco: 000 - Banco Exemplo\nAgência: 1234\nConta: 98765-4",
      "customRequirements": "Checklist obrigatório para admissão CLT:\n- Documento de identificação com foto (RG, CNH ou RNE)\n- CPF regular\n- Comprovante de residência emitido nos últimos 3 meses\n- ASO admissional com resultado apto\n- Dados bancários em nome do candidato\n\nCritérios de aceite:\n- Todos os documentos devem pertencer à mesma pessoa.\n- Comprovante de residência deve ter emissão/competência dentro de 3 meses.\n- ASO deve estar apto e coerente com o cargo informado."
    },
    "kind": "custom"
  },
  {
    "agentCode": "estruturador_prontuarios_evolucao_clinica",
    "title": "Estruturador de Prontuários e Evolução Clínica",
    "fields": [
      {
        "key": "patientContext",
        "label": "Dados do paciente e atendimento",
        "rows": "6",
        "placeholder": "Ex.: iniciais, idade, prontuário, especialidade, data, profissional e tipo de atendimento. Evite dados pessoais desnecessários."
      },
      {
        "key": "clinicalNotes",
        "label": "Anotações clínicas fornecidas",
        "rows": "12",
        "placeholder": "Cole queixa, evolução, exame, achados, conduta informada e orientações registradas pelo profissional."
      },
      {
        "key": "preferences",
        "label": "Preferências de estruturação",
        "rows": "4",
        "placeholder": "Ex.: SOAP completo, simplificado, incluir prescrições mencionadas, incluir próxima consulta mencionada."
      }
    ],
    "values": {
      "patientContext": "Paciente fictício: iniciais J.S., 42 anos, atendimento ambulatorial em ortopedia, consulta de retorno, prontuário interno 12345.",
      "clinicalNotes": "Paciente relata dor lombar há 7 dias após esforço físico. Nega febre e perda de força. Exame informado: dor à palpação lombar baixa, Lasègue negativo, marcha preservada. Profissional registrou conduta de analgesia conforme critério médico, orientação postural, fisioterapia e retorno em 14 dias.",
      "preferences": "Gerar evolução SOAP completa, separar informações subjetivas, objetivas, avaliação informada e plano informado. Não criar diagnóstico novo."
    },
    "kind": "definition"
  },
  {
    "agentCode": "extrator_prazos_intimacoes",
    "title": "Extrator de Prazos e Intimações",
    "fields": [
      {
        "key": "caseInfo",
        "label": "Dados do processo",
        "rows": 8
      },
      {
        "key": "intimationText",
        "label": "Texto da intimação",
        "rows": 8
      },
      {
        "key": "baseDates",
        "label": "Datas de referência",
        "rows": 8
      },
      {
        "key": "rules",
        "label": "Regras",
        "rows": 8
      },
      {
        "key": "constraints",
        "label": "Restrições",
        "rows": 8
      }
    ],
    "values": {
      "caseInfo": "Processo fictício 0001234-56.2026.8.26.0000, ação de cobrança, parte autora Empresa Alfa e parte ré Beta.",
      "intimationText": "Intimação fictícia: fica a parte ré intimada para apresentar manifestação sobre documentos juntados pela parte autora, no prazo de 15 dias. Publicação considerada em 20/05/2026. O texto não informa feriados locais nem suspensões processuais.",
      "baseDates": "Data de publicação informada pelo usuário: 20/05/2026. Ciência efetiva ainda pendente de confirmação no sistema do tribunal.",
      "rules": "Considerar apenas prazos informados no texto. Não calcular data fatal definitiva sem calendário oficial, feriados locais e confirmação de ciência.",
      "constraints": "Resultado deve servir como triagem operacional. Revisão humana obrigatória antes de cadastrar ou cumprir qualquer prazo."
    },
    "kind": "custom"
  },
  {
    "agentCode": "extrator_precedentes",
    "title": "Extrator de Precedentes",
    "fields": [
      {
        "key": "theme",
        "label": "Tema ou tese buscada",
        "rows": 8
      },
      {
        "key": "caseContext",
        "label": "Contexto do caso",
        "rows": 8
      },
      {
        "key": "precedentMaterial",
        "label": "Material de precedentes fornecido",
        "rows": 8
      },
      {
        "key": "relevanceCriteria",
        "label": "Critérios de relevância e cautelas",
        "rows": 8
      }
    ],
    "values": {
      "theme": "Rescisão contratual por inadimplemento substancial em contrato empresarial de serviços recorrentes",
      "caseContext": "Empresa contratante avalia rescisão motivada após atrasos sucessivos. O objetivo é organizar precedentes informados pela equipe para revisão da tese antes de peça ou parecer.",
      "precedentMaterial": "Material fornecido pelo usuário para organização:\n1) TJSP, Apelação 1000000-00.2024.8.26.0100, ementa informada: rescisão contratual por inadimplemento substancial exige prova de descumprimento relevante e oportunidade de saneamento.\n2) STJ, número informado pelo usuário REsp 0000000/UF, trecho informado: multa de rescisão pode ser afastada ou modulada quando a ruptura decorre de descumprimento da parte contrária.\n3) TJRJ, Apelação 2000000-00.2023.8.19.0001, nota interna: atraso reiterado em entregas essenciais autorizou tutela para continuidade operacional.\nObservação: números e trechos acima são fictícios para exemplo e exigem verificação oficial antes de uso.",
      "relevanceCriteria": "Separar tese, aderência, cautelas de verificação e lacunas. Não pesquisar bases externas. Marcar todo número, trecho e ementa como material informado pelo usuário ou pendente de verificação oficial."
    },
    "kind": "custom"
  },
  {
    "agentCode": "extrator_quantitativos_projetos",
    "title": "Extrator de Quantitativos de Projetos",
    "fields": [
      {
        "key": "projectScope",
        "label": "Escopo e contexto do projeto",
        "rows": "6",
        "placeholder": "Ex.: reforma de pavimento comercial, disciplinas consideradas, etapa do projeto e objetivo do levantamento."
      },
      {
        "key": "sourceData",
        "label": "Dados textuais/estruturados de origem",
        "rows": "10",
        "placeholder": "Ex.: ambientes, dimensões, itens, unidades, materiais e trechos já transcritos de projeto ou memorial."
      },
      {
        "key": "extractionOptions",
        "label": "Critérios de agrupamento",
        "rows": "4",
        "placeholder": "Ex.: separar por ambiente, disciplina e unidade; destacar dados ausentes e premissas de cálculo."
      }
    ],
    "values": {
      "projectScope": "Levantamento preliminar fictício de quantitativos para reforma de escritório corporativo. Escopo textual cobre drywall, pintura e piso vinílico, sem leitura automática de pranchas.",
      "sourceData": "Sala reunião A: parede drywall 3,20m x 2,70m, duas faces. Sala reunião B: pintura paredes 42 m² informados. Área open space: piso vinílico 86 m² informados. Circulação: rodapé 38 m lineares informados.",
      "extractionOptions": "Agrupar por ambiente e serviço, preservar unidade original, indicar quando o dado vem informado pelo usuário e quando dependeria de conferência técnica."
    },
    "kind": "definition"
  },
  {
    "agentCode": "extrator_tabulador_notas_recibos",
    "title": "Extrator e Tabulador de Notas Fiscais/Recibos",
    "fields": [
      {
        "key": "customRules",
        "label": "Regras personalizadas",
        "rows": 8
      }
    ],
    "values": {
      "customRules": "Extrair campos: data_emissao, cnpj_cpf_emissor, nome_emissor, valor_total, impostos_total, itens.\nNormalizar valores em BRL.\nClassificar categoria da despesa por contexto (material, serviço, transporte, utilidades, tributos, outros).\nSinalizar confiança baixa (< 0.85) em inconsistências.\n\nConteúdo legível dos documentos enviados (dados fictícios):\n\nDocumento 1: NF_001.pdf\nNota fiscal nº 001 | Emissão: 14/04/2026\nEmissor: Papelaria Modelo Fictícia Ltda. | CNPJ: 00.000.000/0001-00 (fictício)\n10 resmas de papel A4 a R$ 28,50 = R$ 285,00\n2 cartuchos de toner a R$ 189,90 = R$ 379,80\nImpostos informados na nota: R$ 119,66\nValor total: R$ 664,80\n\nDocumento 2: Recibo_Transporte_abril.jpg\nRecibo nº 045 | Data: 22/04/2026\nEmissor: Transportes Exemplo Fictícia | CNPJ: 11.111.111/0001-00 (fictício, últimos dígitos pouco nítidos)\nServiço: entrega de materiais em 22/04/2026\nValor total: R$ 180,00\nImpostos: não informados no recibo"
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_argumentario_vendas",
    "title": "Gerador de Argumentário de Vendas",
    "fields": [
      {
        "key": "offerContext",
        "label": "Oferta, público e canal",
        "rows": "6",
        "placeholder": "Ex.: produto/serviço, ICP, etapa da venda, canal e tom permitido."
      },
      {
        "key": "objections",
        "label": "Objeções e evidências permitidas",
        "rows": "9",
        "placeholder": "Ex.: objeções frequentes, provas sociais autorizadas, diferenciais reais, limites de desconto e promessas proibidas."
      },
      {
        "key": "policyLimits",
        "label": "Políticas e limites comerciais",
        "rows": "4",
        "placeholder": "Ex.: desconto máximo depende de aprovação; não prometer prazo sem estoque; evitar linguagem de urgência artificial."
      }
    ],
    "values": {
      "offerContext": "Serviço B2B fictício de automação operacional para pequenas empresas, venda consultiva por WhatsApp e reunião online, tom claro, educado e direto.",
      "objections": "Objeções: preço alto, medo de implantação demorada, dúvida sobre suporte e preferência por planilha atual. Evidências autorizadas: redução de retrabalho em pilotos internos e suporte assistido no onboarding.",
      "policyLimits": "Não prometer resultado financeiro garantido, não oferecer desconto sem aprovação e evitar pressão artificial. Argumentos devem ser consultivos e verificáveis."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_cardapios_eventos",
    "title": "Gerador de Cardápios para Eventos",
    "fields": [
      {
        "key": "eventProfile",
        "label": "Perfil do evento",
        "rows": "6",
        "placeholder": "Quantidade de pessoas, horário, duração, tipo de serviço, ocasião e perfil do público."
      },
      {
        "key": "budgetAndRestrictions",
        "label": "Orçamento e restrições",
        "rows": "6",
        "placeholder": "Valor por pessoa, restrições alimentares, alergênicos, preferências e itens proibidos."
      },
      {
        "key": "operationContext",
        "label": "Estrutura operacional",
        "rows": "4",
        "placeholder": "Equipe, equipamentos, logística, armazenamento, montagem, reposição e limitações."
      }
    ],
    "values": {
      "eventProfile": "Evento corporativo para 80 pessoas, coffee break das 15h às 17h, público misto, serviço em buffet, duração de 2 horas.",
      "budgetAndRestrictions": "Orçamento de R$ 48 por pessoa. Incluir opções vegetarianas, sem castanhas, sinalizar lactose e glúten.",
      "operationContext": "Cozinha compacta, montagem 1 hora antes, equipe de 4 pessoas, sem fritura no local e reposição em duas ondas."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_checklist_estoque",
    "title": "Gerador de Checklist de Estoque",
    "fields": [
      {
        "key": "inventoryContext",
        "label": "Categoria e ambiente",
        "rows": "5",
        "placeholder": "Ex.: alimentos perecíveis em câmara fria, eletrônicos em prateleira seca ou peças automotivas em paletes."
      },
      {
        "key": "qualityCriteria",
        "label": "Critérios de qualidade e riscos",
        "rows": "9",
        "placeholder": "Ex.: temperatura entre 2 e 6 graus, PVPS, embalagem íntegra, produtos afastados do piso, identificação visível, ações corretivas."
      },
      {
        "key": "checklistRules",
        "label": "Frequência, tamanho e formato",
        "rows": "4",
        "placeholder": "Ex.: inspeção diária, checklist médio com até 18 itens, campos para responsável, prazo e visto do supervisor."
      }
    ],
    "values": {
      "inventoryContext": "Checklist fictício para alimentos perecíveis armazenados em câmara fria de uma unidade de distribuição.",
      "qualityCriteria": "Verificar temperatura entre 2 e 6 graus, porta vedando, piso limpo, produtos afastados do piso e paredes, PVPS, validade visível, embalagem íntegra e separação de crus e prontos.",
      "checklistRules": "Frequência diária, tamanho médio, formato para impressão e espaço para não conformidade, ação corretiva, responsável e prazo."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_cronograma_obra",
    "title": "Gerador de Cronograma de Obra",
    "fields": [
      {
        "key": "workScope",
        "label": "Escopo da obra e entregáveis",
        "rows": "7",
        "placeholder": "Ex.: tipo de obra, principais frentes, entregáveis, marco inicial e marco desejado."
      },
      {
        "key": "constraints",
        "label": "Restrições, dependências e recursos",
        "rows": "8",
        "placeholder": "Ex.: equipes disponíveis, lead time de materiais, dependências entre serviços, janelas de trabalho e riscos conhecidos."
      },
      {
        "key": "budgetData",
        "label": "Premissas de duração e prioridade",
        "rows": "5",
        "placeholder": "Ex.: durações estimadas por etapa, prioridade de frentes, calendário de trabalho e folgas desejadas."
      }
    ],
    "values": {
      "workScope": "Obra fictícia de retrofit de pavimento comercial com demolição leve, drywall, instalações elétricas, pintura e piso vinílico. Marco inicial previsto: semana 1.",
      "constraints": "Equipe drywall disponível a partir da semana 2. Material elétrico depende de entrega em 10 dias. Pintura só inicia após liberação de paredes. Trabalho permitido de segunda a sexta.",
      "budgetData": "Durações estimadas: demolição 3 dias, drywall 8 dias, elétrica 6 dias, pintura 5 dias, piso 4 dias. Priorizar liberação de salas de reunião antes do open space."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_diario_obra",
    "title": "Gerador de Diário de Obra",
    "fields": [
      {
        "key": "workInfo",
        "label": "Identificação da obra e data",
        "rows": "5",
        "placeholder": "Ex.: obra, frente, data, clima informado, equipe presente, contratadas e responsável pelo registro."
      },
      {
        "key": "dailyNotes",
        "label": "Ocorrências e atividades do dia",
        "rows": "10",
        "placeholder": "Ex.: atividades executadas, materiais recebidos, interferências, pendências, segurança, qualidade e fotos descritas em texto."
      },
      {
        "key": "nextDayPlanning",
        "label": "Planejamento e pendências",
        "rows": "4",
        "placeholder": "Ex.: atividades previstas para o próximo dia, restrições, materiais pendentes e pontos que exigem conferência."
      }
    ],
    "values": {
      "workInfo": "Obra fictícia Torre Norte, pavimento 4, data 26/05/2026. Equipe informada: 6 instaladores drywall, 2 eletricistas, 1 encarregado. Clima sem impacto informado.",
      "dailyNotes": "Executada montagem de guias e montantes na sala 401. Recebidas 120 chapas de drywall, conferir nota fiscal. Interferência: passagem elétrica pendente no corredor. Sem acidente informado. Foto 1 descrita: estrutura sala 401 iniciada.",
      "nextDayPlanning": "Planejar fechamento parcial de paredes após liberação elétrica. Conferir estoque de parafusos e fita. Registrar pendência da passagem elétrica antes de avançar."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_escalas_trabalho",
    "title": "Gerador de Escalas de Trabalho",
    "fields": [
      {
        "key": "employees",
        "label": "Colaboradores",
        "rows": 8
      },
      {
        "key": "rules",
        "label": "Regras",
        "rows": 8
      },
      {
        "key": "startDate",
        "label": "Data inicial",
        "rows": 8
      },
      {
        "key": "endDate",
        "label": "Data final",
        "rows": 8
      },
      {
        "key": "coverage",
        "label": "Cobertura por turno",
        "rows": 8
      }
    ],
    "values": {
      "employees": "Nome,Cargo,Departamento,Carga semanal,Disponibilidade,Restrições\nAna Ribeiro,Atendente,Loja,36h,segunda a sábado 08:00-14:00,não trabalha domingos\nBruno Lima,Atendente,Loja,36h,segunda a domingo 14:00-20:00,folga preferencial quarta\nCarla Mendes,Supervisora,Loja,40h,segunda a sexta 09:00-18:00 com 1h de intervalo,pode cobrir sábado pela manhã\nDiego Santos,Atendente,Loja,30h,terça a domingo 16:00-22:00,indisponível quinta\nElisa Rocha,Atendente,Loja,30h,quarta a domingo 10:00-22:00,preferência por finais de semana\nFábio Nunes,Atendente,Loja,36h,terça a domingo 08:00-14:00,não trabalha segundas\nGabriela Costa,Atendente,Loja,36h,segunda a domingo 08:00-20:00,folga preferencial quinta\nHugo Martins,Atendente,Loja,36h,segunda a domingo 14:00-22:00,folga preferencial quinta",
      "rules": "Período de maior movimento: sexta a domingo.\nCobertura mínima: 2 atendentes por turno e 1 supervisão em horário comercial (segunda a sexta, 09:00-18:00).\nEvitar alocar colaborador em dois turnos no mesmo dia.\nSinalizar qualquer descanso insuficiente, hora extra potencial ou restrição não atendida.\nPrioridade: cobertura e distribuição equilibrada, com validação final do RH/DP.",
      "startDate": "01/06/2026",
      "endDate": "07/06/2026",
      "coverage": "Manhã 08:00-14:00 e Tarde 14:00-20:00 todos os dias. Noite 16:00-22:00 quando houver demanda: terça, quarta e de sexta a domingo."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_fichas_tecnicas_produtos",
    "title": "Gerador de Fichas Técnicas de Produtos",
    "fields": [
      {
        "key": "productRecipe",
        "label": "Produto e formulação",
        "rows": "10",
        "placeholder": "Nome do produto, ingredientes, quantidades, rendimento, perdas, preparo e embalagem."
      },
      {
        "key": "costAndProcess",
        "label": "Custos e processo",
        "rows": "6",
        "placeholder": "Custos por ingrediente, mão de obra, embalagem, tempo, equipamentos e pontos críticos."
      },
      {
        "key": "reviewNotes",
        "label": "Validade, alérgenos e revisão",
        "rows": "5",
        "placeholder": "Validade estimada, armazenamento, alergênicos, informações ausentes e responsável por revisão."
      }
    ],
    "values": {
      "productRecipe": "Cookie de chocolate 80 g. Farinha 1 kg, manteiga 600 g, açúcar mascavo 500 g, açúcar refinado 300 g, ovos 6 un, chocolate 700 g, fermento 20 g. Rendimento estimado 38 unidades.",
      "costAndProcess": "Custo farinha R$ 5/kg, manteiga R$ 42/kg, chocolate R$ 38/kg. Mistura 20 min, descanso 30 min, forno 180 °C por 14 min.",
      "reviewNotes": "Contém glúten, leite e ovos. Pode conter soja. Validade sugerida precisa validação interna; armazenamento em pote fechado."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_guia_recolhimento",
    "title": "Gerador de Guia de Recolhimento",
    "fields": [
      {
        "key": "taxType",
        "label": "Tipo de tributo",
        "rows": 8
      },
      {
        "key": "period",
        "label": "Período de apuração",
        "rows": 8
      },
      {
        "key": "companyInfo",
        "label": "Dados da empresa",
        "rows": 8
      },
      {
        "key": "calculationData",
        "label": "Dados de cálculo",
        "rows": 8
      },
      {
        "key": "reviewRules",
        "label": "Regras de revisão",
        "rows": 8
      }
    ],
    "values": {
      "taxType": "IRPJ estimado",
      "period": "05/2026",
      "companyInfo": "Cerne Comércio Ltda | CNPJ 12.345.678/0001-90 | Lucro Real, estimativa mensal | SP",
      "calculationData": "Empresa: Cerne Comércio Ltda\nCNPJ: 12.345.678/0001-90\nRegime informado: Lucro Real, com estimativa mensal\nPeríodo de apuração: 05/2026\nTributo: IRPJ estimado para conferência\nBase de cálculo estimada do mês: R$ 185.000,00\nAlíquota informada pela contabilidade: 15%\nAdicional informado: R$ 16.500,00 (10% sobre a parcela da base acima de R$ 20.000,00 no mês)\nVencimento informado: 30/06/2026\nMulta: R$ 0,00\nJuros: R$ 0,00\nObservação: validar código de receita e vencimento no sistema oficial antes de preencher a guia.",
      "reviewRules": "Conferir código de receita, vencimento e valores no sistema oficial antes do preenchimento. Revisão obrigatória por contador responsável."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_matriz_risco_simplificada",
    "title": "Gerador de Matriz de Risco Simplificada",
    "fields": [
      {
        "key": "activity",
        "label": "Atividade",
        "rows": 8
      },
      {
        "key": "exposed",
        "label": "Pessoas expostas",
        "rows": 8
      },
      {
        "key": "criteria",
        "label": "Critérios",
        "rows": 8
      },
      {
        "key": "existingControls",
        "label": "Controles existentes",
        "rows": 8
      },
      {
        "key": "context",
        "label": "Contexto",
        "rows": 8
      }
    ],
    "values": {
      "activity": "Descarga de caminhões com empilhadeira e movimentação manual na doca",
      "exposed": "Operadores de empilhadeira, auxiliares de recebimento, conferente e motoristas terceiros.",
      "criteria": "Escala qualitativa simples: probabilidade baixa/média/alta e impacto baixo/médio/alto; nível final baixo/médio/alto/crítico.",
      "existingControls": "Faixa pintada no piso, cones, checklist diário de empilhadeira, EPI básico e supervisor de turno.",
      "context": "Atividade: descarga de caminhões com empilhadeira e movimentação manual de volumes na doca.\nExpostos: operadores de empilhadeira, auxiliares de recebimento, conferente e motoristas terceiros.\nFrequência: diária, dois turnos, pico entre 8h e 11h.\nPerigos observados:\n- Cruzamento de pedestres com rota de empilhadeira.\n- Paletes temporariamente posicionados fora da faixa demarcada.\n- Ruído elevado durante descarga simultânea de dois veículos.\n- Piso com risco de escorregamento quando há vazamento de óleo ou chuva na doca.\nControles existentes: faixa pintada no piso, cones, checklist diário de empilhadeira, EPI básico e supervisor de turno.\nLacunas conhecidas: sem medição recente de ruído; treinamento de reciclagem planejado mas não concluído."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_parecer_juridico",
    "title": "Gerador de Parecer Jurídico",
    "fields": [
      {
        "key": "area",
        "label": "Área",
        "rows": 8
      },
      {
        "key": "legalQuestion",
        "label": "Questão jurídica",
        "rows": 8
      },
      {
        "key": "caseFacts",
        "label": "Fatos do caso",
        "rows": 8
      },
      {
        "key": "providedMaterial",
        "label": "Material fornecido",
        "rows": 8
      },
      {
        "key": "reviewConstraints",
        "label": "Restrições para revisão",
        "rows": 8
      }
    ],
    "values": {
      "area": "Contratos empresariais",
      "legalQuestion": "Quais são os fundamentos e riscos para rescisão motivada de contrato de serviços recorrentes diante de atrasos sucessivos?",
      "caseFacts": "Cliente: empresa de tecnologia contratante de serviços recorrentes.\nContrato assinado em 10/02/2025 com prazo inicial de 24 meses.\nCláusula de rescisão prevê aviso prévio de 60 dias e multa proporcional de 20% sobre parcelas vincendas.\nFornecedor atrasou entregas críticas em março, abril e maio de 2026.\nHouve notificação extrajudicial enviada em 08/05/2026 com pedido de saneamento em 10 dias.\nO fornecedor respondeu reconhecendo atraso, mas atribuiu à dependência de informações do cliente.\nObjetivo: avaliar caminhos de rescisão motivada, riscos de multa e documentos adicionais para decisão.",
      "providedMaterial": "Trecho contratual informado pelo usuário:\n- Cláusula 8.2: descumprimento material não sanado em 10 dias permite rescisão por justa causa.\n- Cláusula 9.1: multa por rescisão imotivada será proporcional ao saldo contratual.\nMaterial de apoio informado pelo usuário:\n- Notificação extrajudicial de 08/05/2026.\n- E-mails de acompanhamento com cronograma revisado.\n- Ata de reunião de 15/05/2026 com reconhecimento de pendências.",
      "reviewConstraints": "Não usar bases externas. Tratar citações como material informado pelo usuário. Destacar lacunas documentais e revisar com advogado responsável antes de qualquer notificação ou decisão."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_pdi",
    "title": "Gerador de PDI",
    "fields": [
      {
        "key": "employeeContext",
        "label": "Dados do colaborador e objetivo",
        "rows": "6",
        "placeholder": "Ex.: cargo atual, tempo de empresa, objetivo de desenvolvimento, cargo-alvo opcional e contexto da área."
      },
      {
        "key": "performanceFeedback",
        "label": "Feedbacks, competências e gaps",
        "rows": "10",
        "placeholder": "Ex.: pontos fortes, oportunidades, competências avaliadas, feedback do gestor e evidências comportamentais."
      },
      {
        "key": "planPreferences",
        "label": "Preferências do PDI",
        "rows": "4",
        "placeholder": "Ex.: duração de 6 meses, metodologia 70/20/10, foco em liderança, dados e comunicação."
      }
    ],
    "values": {
      "employeeContext": "Caso fictício: Analista de Marketing Pleno há 2 anos na empresa, com objetivo de preparar evolução para coordenação em 12 meses, sem decisão automatizada de promoção.",
      "performanceFeedback": "Pontos fortes: criatividade, relacionamento com pares e execução de campanhas. Oportunidades: liderança de projetos complexos, análise de indicadores e priorização. Feedbacks indicam necessidade de mais autonomia e comunicação com stakeholders.",
      "planPreferences": "PDI de 6 meses, metodologia 70/20/10, foco equilibrado entre comportamento e técnica, metas revisáveis mensalmente por gestor, RH e colaborador."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_plano_acao",
    "title": "Gerador de Plano de Ação",
    "fields": [
      {
        "key": "goal",
        "label": "Objetivo",
        "rows": 8
      },
      {
        "key": "owner",
        "label": "Responsável",
        "rows": 8
      },
      {
        "key": "targetDate",
        "label": "Data-alvo",
        "rows": 8
      },
      {
        "key": "constraints",
        "label": "Restrições",
        "rows": 8
      },
      {
        "key": "context",
        "label": "Contexto",
        "rows": 8
      }
    ],
    "values": {
      "goal": "Recuperar SLA crítico do suporte B2B para 95% até o fim de junho.",
      "owner": "Coordenação de suporte",
      "targetDate": "30/06/2026",
      "constraints": "Sem contratação imediata; limite de R$ 6 mil mensais para automação e treinamento.",
      "context": "Problema: aumento do tempo médio de resposta no suporte B2B.\nMeta atual: responder 95% dos chamados críticos em até 4 horas úteis.\nResultado atual: 84% dentro do SLA nas últimas 4 semanas.\nCausas levantadas: triagem manual, falta de base de conhecimento atualizada e fila concentrada em dois analistas seniores.\nRestrições: sem contratação imediata; orçamento mensal disponível de R$ 6 mil para automação e treinamento.\nPrazo alvo: recuperar SLA até o fim de junho.\nRecursos: coordenador de suporte, dois analistas seniores, três analistas juniores e apoio parcial de produto."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_plano_seguranca",
    "title": "Gerador de Plano de Segurança",
    "fields": [
      {
        "key": "activityContext",
        "label": "Contexto da atividade",
        "rows": 8
      },
      {
        "key": "riskData",
        "label": "Dados de risco",
        "rows": 8
      },
      {
        "key": "legalContext",
        "label": "Contexto legal e normativo",
        "rows": 8
      },
      {
        "key": "objectives",
        "label": "Objetivos",
        "rows": 8
      }
    ],
    "values": {
      "activityContext": "Atividade: manutenção preventiva em esteiras transportadoras de uma indústria alimentícia.\nAmbiente: área produtiva com circulação de operadores, energia elétrica, pontos de esmagamento e limpeza úmida.\nEquipe: manutenção própria com 4 técnicos e apoio do supervisor de produção.\nRotina: paradas programadas quinzenais, com necessidade de bloqueio, sinalização e liberação da área.",
      "riskData": "Riscos informados:\n- choque elétrico em painéis e motores;\n- aprisionamento ou esmagamento em partes móveis;\n- escorregamento por piso úmido;\n- interferência de operadores durante a manutenção;\n- falha de comunicação na liberação da máquina.\n\nControles atuais: bloqueio elétrico com cadeado, permissão de trabalho simples, treinamento anual e uso de luvas, óculos e calçado de segurança.",
      "legalContext": "Considerar revisão interna alinhada a procedimentos de segurança aplicáveis, sem declarar conformidade legal definitiva. Exigir validação por responsável habilitado antes de uso formal.",
      "objectives": "Gerar minuta operacional com riscos prioritários, controles, plano de ação, treinamentos, EPIs/EPCs, indicadores, lacunas e próximos passos."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_propostas_comerciais",
    "title": "Gerador de Propostas Comerciais Personalizadas",
    "fields": [
      {
        "key": "clientName",
        "label": "Nome do cliente",
        "rows": 8
      },
      {
        "key": "companyName",
        "label": "Nome da empresa",
        "rows": 8
      },
      {
        "key": "clientContext",
        "label": "Contexto do cliente",
        "rows": 8
      },
      {
        "key": "offerDetails",
        "label": "Detalhes da oferta",
        "rows": 8
      },
      {
        "key": "itemsText",
        "label": "Dados dos itens",
        "rows": 8
      },
      {
        "key": "templateText",
        "label": "Conteúdo do modelo",
        "rows": 8
      }
    ],
    "values": {
      "clientName": "Mariana Ribeiro",
      "companyName": "Clínica Vida Plena",
      "clientContext": "A Clínica Vida Plena possui duas unidades em Belo Horizonte e quer reduzir faltas em consultas, melhorar o acompanhamento de pacientes recorrentes e organizar campanhas de retorno.\n\nHoje a equipe comercial e recepção usam WhatsApp, planilhas e lembretes manuais, o que gera retrabalho e perda de oportunidades.\n\nA decisão será tomada pela diretora administrativa e pelo sócio médico, com foco em implantação rápida, segurança dos dados e clareza no retorno esperado.",
      "offerDetails": "Implantação de uma solução de CRM e automação de relacionamento para clínicas, incluindo funil de atendimento, lembretes automatizados, campanhas de reativação e painel gerencial.\n\nA proposta deve destacar redução de faltas, padronização do atendimento, visão de indicadores e ganho de produtividade da equipe.\n\nCondições comerciais: contrato anual, implantação em até 21 dias corridos após a assinatura, treinamento remoto e suporte mensal incluso.\n\nInvestimento: implantação de R$ 6.900,00, paga na assinatura, e 12 mensalidades de R$ 1.800,00. A primeira mensalidade vence 30 dias após a assinatura. Proposta válida por 30 dias corridos.\n\nSegurança dos dados: acesso por perfil de usuário e regras de tratamento de dados conforme a LGPD descritas no contrato.",
      "itemsText": "Diagnóstico operacional - Mapeamento dos fluxos atuais de atendimento, agenda, retorno e reativação de pacientes.\nConfiguração do CRM - Cadastro de etapas, responsáveis, campos personalizados, automações e modelos de comunicação.\nCampanhas de reativação - Segmentação de pacientes inativos e criação de jornadas de contato por perfil.\nTreinamento da equipe - Duas sessões remotas para recepção, coordenação e gestão.\nSuporte mensal - Acompanhamento de indicadores, ajustes finos e apoio operacional por 12 meses.",
      "templateText": "Modelo padrão da empresa:\n1. Abertura consultiva com contexto do cliente.\n2. Objetivos do projeto e desafios identificados.\n3. Solução proposta em linguagem simples e comercial.\n4. Escopo, investimento, condições de pagamento e validade.\n5. Próximos passos claros, com convite para aprovação e início do projeto.\nTom de voz: profissional, próximo, objetivo e persuasivo, sem exageros."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_receita_medica",
    "title": "Gerador de Receita Médica",
    "fields": [
      {
        "key": "prescriptionNotes",
        "label": "Prescrição ou ditado do profissional",
        "rows": "10",
        "placeholder": "Ex.: medicamento, apresentação, posologia, duração, orientações, exames ou atestado informados pelo profissional."
      },
      {
        "key": "patientData",
        "label": "Dados clínicos contextuais",
        "rows": "5",
        "placeholder": "Ex.: iniciais, idade, peso se informado, alergias mencionadas e observações relevantes. Evite dados pessoais desnecessários."
      },
      {
        "key": "documentOptions",
        "label": "Tipo de documento desejado",
        "rows": "4",
        "placeholder": "Ex.: receita simples, pedido de exame, atestado, orientações de uso. Não gerar assinatura ou envio."
      }
    ],
    "values": {
      "prescriptionNotes": "Profissional informou: amoxicilina 500mg de 8 em 8 horas por 7 dias; dipirona 500mg se dor ou febre; soro fisiológico nasal 4 vezes ao dia; retorno se piora clínica.",
      "patientData": "Paciente fictício adulto, sem peso informado. Alergia não informada. Registro para rascunho interno antes de revisão e assinatura do médico.",
      "documentOptions": "Organizar como rascunho de receita simples e orientações gerais. Não incluir assinatura, carimbo, envio externo ou decisão autônoma."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_relatorio_executivo",
    "title": "Gerador de Relatório Executivo",
    "fields": [
      {
        "key": "objective",
        "label": "Objetivo",
        "rows": 8
      },
      {
        "key": "period",
        "label": "Período do relatório",
        "rows": 8
      },
      {
        "key": "audience",
        "label": "Público do relatório",
        "rows": 8
      },
      {
        "key": "detailLevel",
        "label": "Nível de detalhe",
        "rows": 8
      },
      {
        "key": "inputs",
        "label": "Dados informados",
        "rows": 8
      }
    ],
    "values": {
      "objective": "Gerar relatório executivo mensal de performance operacional para decisão da diretoria.",
      "period": "Maio/2026",
      "audience": "Diretoria executiva e líderes de operação",
      "detailLevel": "Executivo completo",
      "inputs": "Período: Maio/2026\nObjetivo: consolidar desempenho operacional para diretoria.\nReceita recorrente: R$ 428 mil, crescimento de 8% contra abril.\nChurn: 2,1%, queda de 0,4 p.p. no mês.\nSLA de atendimento: 91% dentro do prazo, abaixo da meta de 95%.\nBacklog crítico: 18 tickets, concentrados nos clientes Alfa, Bento e Norte.\nEquipe: duas vagas abertas em suporte nível 2; absenteísmo operacional de 3,8%.\nRisco principal: crescimento do backlog pode comprometer renovações enterprise em junho.\nOportunidade: automação de triagem reduziu 14 horas semanais na operação piloto."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_respostas_faq",
    "title": "Gerador de Respostas para Dúvidas Frequentes (FAQ)",
    "fields": [
      {
        "key": "supportBase",
        "label": "Base de atendimento",
        "rows": 8
      },
      {
        "key": "sourceUrls",
        "label": "Fontes e URLs",
        "rows": 8
      },
      {
        "key": "existingQuestions",
        "label": "Perguntas existentes",
        "rows": 8
      }
    ],
    "values": {
      "supportBase": "Política de trocas: Troca em até 7 dias corridos com nota fiscal e produto sem sinais de uso.\nPrazo de entrega: Capitais em até 3 dias úteis. Interior em até 7 dias úteis.\nAtendimento: Segunda a sexta, 9h às 18h, exceto feriados nacionais.\nGarantia: 12 meses contra defeitos de fabricação.",
      "sourceUrls": "https://empresa.com/politica-de-troca\nhttps://empresa.com/faq",
      "existingQuestions": "Como funciona a troca?\nQual o prazo de entrega?\nQual o horário de atendimento?"
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_resumo_obrigacoes_acessorias",
    "title": "Gerador de Resumo de Obrigações Acessórias",
    "fields": [
      {
        "key": "obligationType",
        "label": "Tipo de obrigação",
        "rows": 8
      },
      {
        "key": "period",
        "label": "Período de apuração",
        "rows": 8
      },
      {
        "key": "taxRegime",
        "label": "Regime tributário",
        "rows": 8
      },
      {
        "key": "sources",
        "label": "Fontes",
        "rows": 8
      },
      {
        "key": "financialData",
        "label": "Dados financeiros",
        "rows": 8
      },
      {
        "key": "taxParameters",
        "label": "Parâmetros fiscais",
        "rows": 8
      },
      {
        "key": "notes",
        "label": "Observações",
        "rows": 8
      }
    ],
    "values": {
      "obligationType": "EFD Contribuições",
      "period": "Abril/2026",
      "taxRegime": "Lucro Presumido, empresa de serviços em SP.",
      "sources": "Relatório mensal de faturamento, resumo de compras, relatório de retenções e conciliação de notas emitidas.",
      "financialData": "Receita bruta informada: R$ 185.000,00.\nServiços tributados: R$ 172.000,00.\nCancelamentos: R$ 3.500,00.\nRetenções informadas: PIS R$ 1.100,00, COFINS R$ 5.080,00, CSLL R$ 1.850,00.\nCompras e despesas com documentos pendentes: R$ 24.700,00.",
      "taxParameters": "CNAE informado: 6201-5/01. Parâmetros e alíquotas devem ser conferidos pela contabilidade antes de entrega oficial. Premissas informadas para a estimativa: regime cumulativo, PIS 0,65%, COFINS 3,00%, CSLL retida 1,00%; entrega até o 10º dia útil do 2º mês subsequente.",
      "notes": "Não transmitir declaração. Preparar checklist de revisão e campos ausentes para o responsável fiscal."
    },
    "kind": "custom"
  },
  {
    "agentCode": "gerador_rotulos_nutricionais",
    "title": "Gerador de Rótulos Nutricionais",
    "fields": [
      {
        "key": "formulaAndPortion",
        "label": "Formulação e porção",
        "rows": "10",
        "placeholder": "Ingredientes, quantidades, rendimento, porção, perdas e modo de preparo."
      },
      {
        "key": "nutritionData",
        "label": "Dados nutricionais disponíveis",
        "rows": "7",
        "placeholder": "Valores por ingrediente, laudos, bases usadas, energia, macros, sódio, fibras e dados ausentes."
      },
      {
        "key": "labelWarnings",
        "label": "Alérgenos e avisos",
        "rows": "5",
        "placeholder": "Alérgenos, contém/pode conter, glúten, lactose, público-alvo e revisão técnica necessária."
      }
    ],
    "values": {
      "formulaAndPortion": "Granola 1 kg: aveia 500 g, mel 180 g, castanha 120 g, uva passa 100 g, coco 60 g, óleo 40 g. Rendimento final 920 g. Porção pretendida 40 g. Processo informado: tostagem, sem adição de conservantes.",
      "nutritionData": "Estimativas internas por porção de 40 g: carboidratos 23 g, açúcares totais 11 g, açúcares adicionados 6,4 g (mel), proteínas 4,2 g, gorduras totais 7,8 g, saturadas 2,4 g, trans 0 g, fibras 3,1 g, sódio 8 mg. Não há laudo laboratorial; energia e macros precisam de revisão.\nPremissas de cálculo informadas (conferir com nutricionista): 4 kcal/g para carboidratos e proteínas, 9 kcal/g para gorduras, 2 kcal/g para fibras; 1 kcal = 4,2 kJ. Valores diários: 2.000 kcal, carboidratos 300 g, açúcares adicionados 50 g, proteínas 50 g, gorduras totais 65 g, saturadas 20 g, fibras 25 g, sódio 2.000 mg. Limites para alerta frontal, por 100 g: açúcares adicionados 15 g e saturadas 6 g.",
      "labelWarnings": "Contém aveia e castanhas. Pode conter amendoim. Avaliar glúten conforme fornecedor. Revisão por nutricionista obrigatória."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerador_script_atendimento",
    "title": "Gerador de Script de Atendimento",
    "fields": [
      {
        "key": "serviceContext",
        "label": "Contexto do atendimento",
        "rows": "6",
        "placeholder": "Ex.: tipo de solicitação, canal, perfil do cliente, tom desejado e objetivo do contato."
      },
      {
        "key": "policyAndFlow",
        "label": "Políticas, fluxo e limites de alçada",
        "rows": "9",
        "placeholder": "Ex.: o que o atendente pode resolver, quando escalar, prazos oficiais e informações que não devem ser prometidas."
      },
      {
        "key": "variationNeeds",
        "label": "Variações desejadas",
        "rows": "4",
        "placeholder": "Ex.: abertura, sondagem, resposta para cliente irritado, encerramento e follow-up."
      }
    ],
    "values": {
      "serviceContext": "Atendimento fictício via chat para cliente que pergunta sobre atraso de entrega. Tom empático, objetivo e sem prometer prazo não confirmado.",
      "policyAndFlow": "Atendente pode consultar status interno informado pelo cliente, registrar protocolo e escalar casos acima de 48h. Não prometer reembolso, prioridade ou data exata sem aprovação.",
      "variationNeeds": "Incluir abertura, perguntas de identificação mínima, resposta empática, caminhos de escalonamento e encerramento com protocolo."
    },
    "kind": "definition"
  },
  {
    "agentCode": "gerenciador_validade_estoque_perecivel",
    "title": "Gerenciador de Validade e Estoque Perecível",
    "fields": [
      {
        "key": "inventoryValidity",
        "label": "Estoque e validade",
        "rows": "10",
        "placeholder": "Item, lote, quantidade, validade, data de abertura, armazenamento, custo e giro."
      },
      {
        "key": "salesAndProductionPlan",
        "label": "Vendas e produção planejadas",
        "rows": "6",
        "placeholder": "Pedidos, produção, promoções permitidas, consumo previsto e restrições."
      },
      {
        "key": "validityRules",
        "label": "Regras sanitárias e internas",
        "rows": "5",
        "placeholder": "Ex.: bloquear vencidos, priorizar FEFO, limites de desconto, descarte e responsáveis."
      }
    ],
    "values": {
      "inventoryValidity": "Data de referência: 28/06/2026, estoque no início do dia. Iogurte lote A: 48 un, validade 02/07/2026, custo R$ 3,20, giro 12 un/dia. Frango desfiado lote B: 8 kg, validade 30/06/2026, custo R$ 28,00/kg, aberto em 27/06, uso médio 3 kg/dia.",
      "salesAndProductionPlan": "Produção de wraps amanhã usa 5 kg de frango. Promoção permitida para itens com 2 dias de validade, desde que não estejam vencidos.",
      "validityRules": "FEFO obrigatório. Produto vencido não pode ser vendido. Descarte precisa registro e aprovação do gerente."
    },
    "kind": "definition"
  },
  {
    "agentCode": "limpador_padronizador_banco_dados",
    "title": "Limpador e Padronizador de Banco de Dados",
    "fields": [
      {
        "key": "dataInput",
        "label": "Dados de entrada",
        "rows": 8
      },
      {
        "key": "rulesInput",
        "label": "Regras de padronização",
        "rows": 8
      },
      {
        "key": "removeDuplicates",
        "label": "Remover duplicados",
        "rows": 8
      },
      {
        "key": "fixDates",
        "label": "Padronizar datas",
        "rows": 8
      },
      {
        "key": "capitalizeNames",
        "label": "Padronizar nomes",
        "rows": 8
      },
      {
        "key": "normalizeEmails",
        "label": "Padronizar e-mails",
        "rows": 8
      }
    ],
    "values": {
      "dataInput": "id,nome,email,cpf,data_nascimento,cidade\n1, joao silva ,JOAO@EXEMPLO.COM,123.456.789-01,15/01/1980,Sao paulo\n2,MARIA  SOUZA,maria.souza@exemplo.com,98765432109,1992-05-20,Rio de janeiro\n3,Joao Silva,joao@exemplo.com,12345678901,1980/01/15,Sao Paulo\n4,Ana Lima,,111.222.333-44,,Curitiba",
      "rulesInput": "Remover espaços extras em nomes.\nPadronizar e-mails em minúsculas.\nCPF deve conter apenas números.\nDatas devem ficar no formato YYYY-MM-DD.\nSinalizar duplicatas por CPF e email.",
      "removeDuplicates": "Sim",
      "fixDates": "Sim",
      "capitalizeNames": "Sim",
      "normalizeEmails": "Sim"
    },
    "kind": "custom"
  },
  {
    "agentCode": "otimizador_compras_ingredientes",
    "title": "Otimizador de Compras de Ingredientes",
    "fields": [
      {
        "key": "inventoryAndDemand",
        "label": "Estoque, consumo e produção planejada",
        "rows": "10",
        "placeholder": "Ingredientes, estoque atual, consumo médio, receitas/eventos, demanda prevista e unidade de medida."
      },
      {
        "key": "validitySuppliers",
        "label": "Validade, fornecedores e lead time",
        "rows": "5",
        "placeholder": "Validade atual, prazo de entrega, lote mínimo, preço, capacidade de armazenamento e restrições."
      },
      {
        "key": "purchaseRules",
        "label": "Regras de compra",
        "rows": "4",
        "placeholder": "Ex.: priorizar perecíveis, estoque de segurança, limite de orçamento, evitar compras com validade curta."
      }
    ],
    "values": {
      "inventoryAndDemand": "Farinha 35 kg em estoque, consumo médio 8 kg/dia, produção planejada 420 pães e 60 bolos. Ovos 14 dúzias, consumo 4 dúzias/dia. Leite 24 L, consumo 9 L/dia. Premissas informadas: a produção planejada é o total da semana (7 dias) e substitui o consumo médio de farinha; 100 g de farinha por pão e 300 g por bolo.",
      "validitySuppliers": "Fornecedor A entrega farinha, ovos e leite em 2 dias, lote mínimo farinha 25 kg. Leite vence em 5 dias. Ovos vencem em 12 dias. Orçamento semanal R$ 1.800. Leite novo também chega com 5 dias de validade. Preços informados: farinha R$ 8,00/kg, leite R$ 6,00/L, ovos R$ 16,00/dúzia.",
      "purchaseRules": "Manter estoque de segurança de 2 dias, reduzir perda por validade e sinalizar itens críticos antes de recomendar compra."
    },
    "kind": "definition"
  },
  {
    "agentCode": "otimizador_rotas",
    "title": "Otimizador de Rotas de Entrega/Visitas",
    "fields": [
      {
        "key": "pointsInput",
        "label": "Dados dos pontos",
        "rows": 8
      },
      {
        "key": "fleetInput",
        "label": "Dados da frota",
        "rows": 8
      },
      {
        "key": "rulesInput",
        "label": "Regras de roteirização",
        "rows": 8
      }
    ],
    "values": {
      "pointsInput": "Rua A, 120 - Centro - Curitiba/PR | janela: 09:00-10:00 | prioridade: alta | carga: 120 kg\nAv. B, 455 - Batel - Curitiba/PR | janela: 10:30-12:00 | prioridade: média | carga: 90 kg\nRua C, 88 - Água Verde - Curitiba/PR | janela: 13:00-15:00 | prioridade: alta | carga: 150 kg\nRua D, 1020 - Portão - Curitiba/PR | janela: 15:30-17:30 | prioridade: baixa | carga: 60 kg",
      "fleetInput": "VAN_01 | capacidade: 900kg | início: 08:00 | fim: 18:00 | depósito: Rua X, 10 - Curitiba/PR\nMOTO_03 | capacidade: 80kg | início: 08:00 | fim: 17:00 | depósito: Rua X, 10 - Curitiba/PR",
      "rulesInput": "Evitar vias com restrição para caminhões.\nPriorizar entregas de alta prioridade no período da manhã.\nTempo médio de parada por ponto: 15 minutos.\nData da rota: 10/06/2026.\nEstimativas informadas por trecho: depósito até Rua A 8,3 km e 42 min; Rua A até Av. B 4,2 km e 17 min; Av. B até Rua C 3,8 km e 18 min; Rua C até Rua D 5,6 km e 23 min; Rua D até depósito 7,1 km e 32 min.\nCustos informados: R$ 1,50 por km e R$ 30,00 por hora."
    },
    "kind": "custom"
  },
  {
    "agentCode": "planejador_conteudo_redes_sociais",
    "title": "Planejador de Conteúdo para Redes Sociais",
    "fields": [
      {
        "key": "objective",
        "label": "Objetivo",
        "rows": 8
      },
      {
        "key": "audience",
        "label": "Público-alvo",
        "rows": 8
      },
      {
        "key": "channels",
        "label": "Canais",
        "rows": 8
      },
      {
        "key": "period",
        "label": "Período da campanha",
        "rows": 8
      },
      {
        "key": "tone",
        "label": "Tom de voz",
        "rows": 8
      },
      {
        "key": "pillars",
        "label": "Pilares de conteúdo",
        "rows": 8
      },
      {
        "key": "constraints",
        "label": "Restrições",
        "rows": 8
      }
    ],
    "values": {
      "objective": "Planejar duas semanas de conteúdo para divulgar o Plano Pro e gerar conversas qualificadas sem prometer retorno garantido.",
      "audience": "Donos e gestores de pequenas empresas de serviços que precisam organizar atendimento, vendas e rotina operacional.",
      "channels": "Instagram Feed, Instagram Stories, LinkedIn",
      "period": "01/06/2026 a 14/06/2026, com 3 publicações por semana e stories de apoio.",
      "tone": "Consultivo, direto, prático e confiável.",
      "pillars": "Educação: dicas práticas de produtividade para pequenas empresas.\nProva social: bastidores, depoimentos autorizados e aprendizados de clientes sem promessa garantida.\nOferta: apresentar o Plano Pro com foco em rotina operacional (centralização de informações, automação de rotinas repetitivas e visibilidade de pendências).\nRelacionamento: perguntas para gerar conversa com gestores.",
      "constraints": "Evitar promessas absolutas. Toda oferta deve incluir condição principal e convite para diagnóstico. Condição principal: Plano Pro para empresas com equipe de 3 a 15 pessoas, após diagnóstico gratuito de 30 minutos."
    },
    "kind": "custom"
  },
  {
    "agentCode": "planejador_producao_diaria",
    "title": "Planejador de Produção Diária",
    "fields": [
      {
        "key": "dailyDemand",
        "label": "Demanda e pedidos do dia",
        "rows": "8",
        "placeholder": "Pedidos, previsão, itens prioritários, horários de entrega, quantidades e restrições."
      },
      {
        "key": "capacityStock",
        "label": "Capacidade, equipe e estoque",
        "rows": "7",
        "placeholder": "Equipe disponível, equipamentos, tempos, estoque, validade e gargalos."
      },
      {
        "key": "planningRules",
        "label": "Regras de priorização",
        "rows": "4",
        "placeholder": "Ex.: priorizar validade curta, entregas B2B, limpeza entre alergênicos e pausas da equipe."
      }
    ],
    "values": {
      "dailyDemand": "Produzir 180 marmitas até 11h, 60 saladas até 10h, 40 bolos individuais até 15h. Pedido corporativo de 80 marmitas, incluído nas 180, sai às 10h30. Dos 40 bolos, 8 são sem glúten.",
      "capacityStock": "Equipe: 3 cozinheiros e 2 auxiliares. Forno comporta 8 formas por ciclo. Arroz suficiente para 220 porções, frango vence amanhã, salada tem validade de 1 dia. Premissas informadas: turno das 6h às 15h, montagem de 2 marmitas por minuto com a equipe completa, 1 bolo por forma e 30 minutos por ciclo de forno.",
      "planningRules": "Priorizar itens com entrega cedo e ingredientes com validade curta. Separar preparo com glúten e sem glúten."
    },
    "kind": "definition"
  },
  {
    "agentCode": "previsao_demanda",
    "title": "Previsão de Demanda",
    "fields": [
      {
        "key": "demandHistory",
        "label": "Histórico de demanda e vendas",
        "rows": "10",
        "placeholder": "Ex.: vendas mensais por SKU/categoria, tendência, sazonalidade, rupturas conhecidas e eventos."
      },
      {
        "key": "stockPosition",
        "label": "Estoque, lead time e restrições",
        "rows": "7",
        "placeholder": "Ex.: estoque atual por item, prazo de reposição, pedidos em aberto, lote mínimo e restrições de fornecedor."
      },
      {
        "key": "forecastSettings",
        "label": "Horizonte e objetivo",
        "rows": "4",
        "placeholder": "Ex.: horizonte 60 dias, nível de serviço 95%, priorizar alertas de ruptura sem prometer compra ideal."
      }
    ],
    "values": {
      "demandHistory": "SKU A vendeu 120, 130, 125, 160 e 190 unidades nos últimos meses, com pico em campanhas. SKU B vendeu 80 unidades mensais, mas teve ruptura em dois períodos. Categoria acessórios fica estável entre 95 e 105 unidades.",
      "stockPosition": "SKU A tem 70 unidades em estoque e lead time de 20 dias. SKU B tem 15 unidades, pedido em aberto de 50 unidades e lead time de 30 dias. SKU C tem 500 unidades com giro baixo.",
      "forecastSettings": "Horizonte de 60 dias, nível de serviço desejado 95%, sinalizar risco e sugestões revisáveis sem ordem automática de compra."
    },
    "kind": "definition"
  },
  {
    "agentCode": "qualificador_leads",
    "title": "Qualificador de Leads (Lead Scoring)",
    "fields": [
      {
        "key": "criteriaText",
        "label": "Critérios de análise",
        "rows": 8
      },
      {
        "key": "freeText",
        "label": "Texto livre",
        "rows": 8
      }
    ],
    "values": {
      "criteriaText": "ICP prioritário: empresas B2B de tecnologia, logística ou serviços profissionais com 50 a 500 colaboradores.\nDar mais peso para decisores comerciais, financeiros e operacionais com dor clara de automação, redução de retrabalho ou aumento de produtividade.\nPriorizar leads vindos de indicação, formulário do site, demo solicitada ou interação recente com materiais comerciais.\nReduzir prioridade quando houver apenas curiosidade inicial, cargo sem poder de decisão ou ausência de urgência declarada.",
      "freeText": "Lead 1\nNome: Ana Beatriz Rocha\nE-mail: ana.rocha@alphatech.exemplo.com.br\nTelefone: (11) 98877-1122\nEmpresa: AlphaTech Sistemas\nCargo: Diretora Comercial\nSetor: Tecnologia B2B\nOrigem: Solicitou demo no site\nObservações: Empresa com 180 colaboradores, equipe comercial em expansão e necessidade declarada de priorizar oportunidades com IA ainda neste trimestre.\n\nLead 2\nNome: Marcos Vinicius Prado\nE-mail: marcos.prado@varejomax.exemplo.com.br\nTelefone: (21) 97766-4421\nEmpresa: VarejoMax\nCargo: Coordenador de Marketing\nSetor: Varejo\nOrigem: Baixou material educativo\nObservações: Demonstrou interesse inicial, mas ainda está comparando soluções e não informou prazo de contratação.\n\nLead 3\nNome: Camila Souza\nE-mail: camila.souza@email.com\nTelefone: (31) 96655-7788\nEmpresa: Autônoma\nCargo: Consultora independente\nSetor: Consultoria\nOrigem: Mensagem em rede social\nObservações: Busca entender preços para uso individual e não possui equipe comercial estruturada."
    },
    "kind": "custom"
  },
  {
    "agentCode": "selecionador_ranqueador_curriculos",
    "title": "Selecionador e Ranqueador de Currículos",
    "fields": [
      {
        "key": "jobTitle",
        "label": "Cargo",
        "rows": 8
      },
      {
        "key": "jobDescription",
        "label": "Descrição da vaga",
        "rows": 8
      },
      {
        "key": "required",
        "label": "Requisitos obrigatórios",
        "rows": 8
      },
      {
        "key": "desired",
        "label": "Requisitos desejáveis",
        "rows": 8
      },
      {
        "key": "resumes",
        "label": "Currículos",
        "rows": 8
      },
      {
        "key": "weightsMode",
        "label": "Pesos dos critérios",
        "rows": 8
      },
      {
        "key": "minExperience",
        "label": "Experiência mínima (anos)",
        "rows": 8
      },
      {
        "key": "expectedEducation",
        "label": "Formação esperada",
        "rows": 8
      },
      {
        "key": "minScore",
        "label": "Pontuação mínima",
        "rows": 8
      },
      {
        "key": "recommendedCount",
        "label": "Quantidade de recomendados",
        "rows": 8
      },
      {
        "key": "reportStyle",
        "label": "Estilo do relatório",
        "rows": 8
      }
    ],
    "values": {
      "jobTitle": "Analista de Departamento Pessoal",
      "jobDescription": "Empresa de serviços B2B em crescimento busca Analista de Departamento Pessoal para atuar em admissão, rescisão, férias, ponto eletrônico, benefícios e suporte aos gestores. A pessoa será responsável por conferir documentos admissionais, alimentar sistemas de folha, acompanhar prazos legais e apoiar a comunicação com colaboradores. A vaga exige rotina híbrida, organização, sigilo com dados sensíveis e boa comunicação com áreas internas.",
      "required": "Experiência comprovada em Departamento Pessoal.\nConhecimento em admissão, rescisão, férias, folha de pagamento e controle de ponto.\nDomínio de Excel ou Google Sheets para controles operacionais.\nConhecimento básico de eSocial, DCTFWeb e prazos trabalhistas.\nBoa comunicação, organização e atenção a detalhes.",
      "desired": "Experiência com sistema Domínio, Sênior ou similar.\nVivência em empresas de serviços ou consultorias.\nConhecimento em benefícios corporativos e atendimento a colaboradores.\nNoções de indicadores de RH e auditoria documental.",
      "resumes": "CURRÍCULO 1 - Mariana Lopes\nE-mail: mariana.lopes@email.com\nExperiência: 4 anos em Departamento Pessoal, atuando com admissões, rescisões, férias, folha mensal, benefícios e controle de ponto para empresa com 180 colaboradores. Utiliza Excel avançado, sistema Domínio e acompanha eventos do eSocial. Formação: Tecnóloga em Gestão de Recursos Humanos. Pontos fortes: organizada, boa comunicação com colaboradores e histórico de redução de pendências documentais.\n\n---\n\nCURRÍCULO 2 - Bruno Almeida\nE-mail: bruno.almeida@email.com\nExperiência: 2 anos como assistente administrativo com apoio ao RH. Realizou controle de ponto, arquivo de documentos, atendimento a colaboradores e lançamentos simples de benefícios. Pouca experiência com rescisão e folha. Formação: cursando Administração. Pontos fortes: disponibilidade imediata, perfil analítico e facilidade com planilhas.\n\n---\n\nCURRÍCULO 3 - Camila Ferreira\nE-mail: camila.ferreira@email.com\nExperiência: 6 anos em Departamento Pessoal em consultoria contábil, atendendo múltiplos clientes. Forte vivência em admissão, rescisão, férias, folha, eSocial, DCTFWeb e atendimento a fiscalizações. Conhece sistemas Sênior e Domínio. Formação: Bacharel em Ciências Contábeis. Pontos fortes: autonomia, profundidade técnica e experiência em alto volume.",
      "weightsMode": "Padrão: experiência 40%, habilidades técnicas 30%, formação 20%, aderência ao perfil 10%",
      "minExperience": "3",
      "expectedEducation": "Graduação",
      "minScore": "70",
      "recommendedCount": "3",
      "reportStyle": "Executivo"
    },
    "kind": "custom"
  },
  {
    "agentCode": "sintetizador_jurisprudencia",
    "title": "Sintetizador de Jurisprudência",
    "fields": [
      {
        "key": "legalQuestion",
        "label": "Questão jurídica",
        "rows": 8
      },
      {
        "key": "precedentText",
        "label": "Material de precedentes",
        "rows": 8
      },
      {
        "key": "context",
        "label": "Contexto",
        "rows": 8
      },
      {
        "key": "criteria",
        "label": "Critérios",
        "rows": 8
      },
      {
        "key": "constraints",
        "label": "Restrições",
        "rows": 8
      }
    ],
    "values": {
      "legalQuestion": "Sintetizar entendimentos sobre multa contratual em atraso de entrega de serviço B2B, usando apenas os trechos fictícios abaixo.",
      "precedentText": "Trecho fictício 1: TJ/SP, Apelação 0000001-00.2025.8.26.0000, ementa informada pelo usuário indica redução equitativa de multa quando há excesso manifesto. Trecho fictício 2: STJ, referência informada pelo usuário, menciona necessidade de observar proporcionalidade e prova do prejuízo. Trecho fictício 3: TJ/MG, ementa informada aponta manutenção da multa quando pactuada entre empresas e sem abusividade demonstrada.",
      "context": "Caso interno: contrato de prestação de serviços entre empresas, atraso de 18 dias e cláusula penal de 20% sobre valor mensal.",
      "criteria": "Separar convergências, divergências e riscos. Não assumir que as referências foram consultadas em base oficial.",
      "constraints": "Resultado deve apoiar revisão de advogado. Não declarar pesquisa completa, atualizada ou oficial."
    },
    "kind": "custom"
  },
  {
    "agentCode": "sintetizador_reunioes_atas",
    "title": "Sintetizador de Reuniões e Gerador de Atas",
    "fields": [
      {
        "key": "title",
        "label": "Título",
        "rows": 8
      },
      {
        "key": "meetingDate",
        "label": "Data da reunião",
        "rows": 8
      },
      {
        "key": "place",
        "label": "Local",
        "rows": 8
      },
      {
        "key": "participants",
        "label": "Participantes",
        "rows": 8
      },
      {
        "key": "agenda",
        "label": "Pauta",
        "rows": 8
      },
      {
        "key": "transcript",
        "label": "Transcrição",
        "rows": 8
      }
    ],
    "values": {
      "title": "Reunião semanal de operações",
      "meetingDate": "22/05/2026",
      "place": "Sala online - Operações",
      "participants": "Marina Costa, Rafael Lima, Camila Torres",
      "agenda": "1. Revisar atraso do cliente Alfa\n2. Definir responsáveis por comunicação e estoque\n3. Registrar próximos passos e prazo de acompanhamento",
      "transcript": "Reunião semanal de operações - 22/05/2026\nMarina abriu a reunião revisando o atraso de 12 pedidos do cliente Alfa.\nRafael explicou que o gargalo principal foi a conferência manual de estoque.\nDecidiu-se migrar a conferência do lote Alfa para o painel de ruptura até sexta-feira, 29/05.\nCamila ficará responsável por enviar comunicado ao cliente com novo prazo até segunda-feira, 25/05.\nA equipe também alinhou que toda divergência acima de 3 itens deve virar chamado no mesmo dia.\nPróxima reunião sugerida para 29/05/2026 às 10h."
    },
    "kind": "custom"
  },
  {
    "agentCode": "tradutor_manuais_pops",
    "title": "Tradutor de Manuais Técnicos e POPs",
    "fields": [
      {
        "key": "targetLanguage",
        "label": "Idioma de destino",
        "rows": 8
      },
      {
        "key": "manualText",
        "label": "Texto informado manualmente",
        "rows": 8
      },
      {
        "key": "glossary",
        "label": "Glossário",
        "rows": 8
      }
    ],
    "values": {
      "targetLanguage": "Inglês",
      "manualText": "MANUAL TÉCNICO - TROCA DO FILTRO PRINCIPAL\nEquipamento: Unidade de filtragem industrial UF-300\nAntes de iniciar o procedimento, desligue a alimentação elétrica no painel principal e confirme ausência de pressão na linha.\n1. Feche a válvula de entrada.\n2. Aguarde 3 minutos para alívio de pressão residual.\n3. Remova a tampa superior utilizando chave Allen 6 mm.\n4. Substitua o elemento filtrante e confira se a vedação O-ring está corretamente posicionada.\n5. Reinstale a tampa e abra lentamente a válvula de entrada.\nCritério de aceite: não deve haver vazamento visível durante 5 minutos de operação.",
      "glossary": "Unidade de filtragem = filtration unit\nVálvula de entrada = inlet valve\nAlívio de pressão residual = residual pressure relief\nElemento filtrante = filter element\nCritério de aceite = acceptance criterion"
    },
    "kind": "custom"
  },
  {
    "agentCode": "triador_guias_convenio",
    "title": "Triador de Guias de Convênio",
    "fields": [
      {
        "key": "guideData",
        "label": "Dados da guia",
        "rows": "10",
        "placeholder": "Cole número da guia, paciente, convênio, plano, procedimento, datas, valores e campos preenchidos."
      },
      {
        "key": "clinicalJustification",
        "label": "Justificativa clínica informada",
        "rows": "7",
        "placeholder": "Cole diagnóstico, indicação, laudo ou observações fornecidas pelo profissional."
      },
      {
        "key": "payerRules",
        "label": "Regras conhecidas do convênio",
        "rows": "4",
        "placeholder": "Ex.: cobertura conhecida, autorizações necessárias, limites, exigências documentais ou observações internas."
      }
    ],
    "values": {
      "guideData": "Guia fictícia 98765. Convênio Saúde Plus, plano executivo. Procedimento solicitado: ressonância de coluna lombar. Diagnóstico informado: lombalgia persistente. Data da guia 20/05/2026. Valor informado R$ 620,00. Número de autorização pendente.",
      "clinicalJustification": "Paciente com dor lombar persistente há 6 semanas, sem melhora com medidas iniciais. Profissional informa necessidade de exame para avaliação complementar.",
      "payerRules": "Regra interna conhecida: exames de imagem exigem autorização prévia, pedido médico com indicação clínica e justificativa do profissional. Conferir carência e frequência."
    },
    "kind": "definition"
  },
  {
    "agentCode": "validador_nfe",
    "title": "Validador de NFe",
    "fields": [
      {
        "key": "nfeData",
        "label": "Dados da NFe",
        "rows": 8
      },
      {
        "key": "orderData",
        "label": "Dados do pedido",
        "rows": 8
      },
      {
        "key": "toleranceRules",
        "label": "Regras de tolerância",
        "rows": 8
      },
      {
        "key": "reviewContext",
        "label": "Contexto da revisão",
        "rows": 8
      }
    ],
    "values": {
      "nfeData": "NFe: 55890\nEmissor: Distribuidora Alfa Ltda\nCNPJ emissor: 23.456.789/0001-10 (fictício)\nValor produtos: R$ 15.250,00\nFrete: R$ 200,00\nValor total: R$ 15.450,00\nItens:\n- Notebook Pro 14 | 10 un | R$ 800,00 | total R$ 8.000,00\n- Monitor 27 | 50 un | R$ 105,00 | total R$ 5.250,00\n- Cabo USB-C | 40 un | R$ 50,00 | total R$ 2.000,00",
      "orderData": "Pedido: PC-1045\nFornecedor negociado: Distribuidora Alfa Ltda\nFrete negociado: CIF por conta do fornecedor\nValor total negociado: R$ 14.500,00\nItens:\n- Notebook Pro 14 | 10 un | R$ 800,00 | total R$ 8.000,00\n- Monitor 27 | 50 un | R$ 100,00 | total R$ 5.000,00\n- Cabo USB-C | 30 un | R$ 50,00 | total R$ 1.500,00",
      "toleranceRules": "Divergências de valor acima de R$ 50,00 ou quantidade diferente devem ir para revisão humana. Frete divergente exige validação do comprador.",
      "reviewContext": "Conferência antes de liberar pagamento ao fornecedor. Não tomar decisão automática; registrar recomendação para financeiro e compras."
    },
    "kind": "custom"
  }
] as const;
