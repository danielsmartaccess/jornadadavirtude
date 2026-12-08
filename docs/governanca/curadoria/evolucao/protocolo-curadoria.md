# Protocolo permanente de curadoria

| Campo | Valor |
|---|---|
| Versão | 1.2 |
| Data | 2026-12-07 |
| Status | PROTOCOLO OPERACIONAL |
| Finalidade | Regras permanentes de pesquisa, evidência, revisão cruzada e governança para os agentes de curadoria do Conselho de Sabedoria. |
| Vale para | Os oito agentes em `.claude/agents/` e qualquer pessoa que faça curadoria no acervo. |

Este protocolo não cria decisão curatorial nova. Ele registra como as decisões já tomadas devem ser aplicadas.

## 1. Princípio

Preservar, verificar, corrigir e evoluir. Nesta ordem.

O repositório é a fonte operacional da verdade. Um prompt, um relatório anterior ou uma lembrança não substituem o que está nos arquivos. Quando um prompt afirmar um estado do Git, de uma PR, de um documento ou de um dado, confirme antes de usar e **relate a divergência** em vez de contorná-la.

Ausência de informação não é informação falsa. Hipótese não é fato. Fonte inacessível não é fonte inexistente.

## 2. As cinco escalas que não se confundem

| Escala | O que mede | Onde vive | Quem define |
|---|---|---|---|
| P1–P4 | tipo de relação | `relationType` em `thinker-virtues.json` | Documento 04 |
| 1º, 2º, 3º | posição do autor na lista da virtude | `priority` | Documento 04 |
| F1–F4 | fundamentação da evidência | `nivel` em `curadoria/evidencias.json` | Documento 14, §9.1 |
| alta, média, baixa | ordem de trabalho | só no inventário gerado | ADR-CUR-04 |
| proposta, em_revisao, validada, suspensa, rejeitada | estado | `status`, na relação e, separadamente, na evidência | Documento 14, §9.2 |

Nenhuma é conversível na outra. A escala P1–P4 da auditoria da Fase 3A é uma sexta coisa, e seus valores não entram no acervo.

Falta uma nesta tabela, e a omissão custou caro: **`tipoRelacao`** (`direta`, `conceitual`, `interpretacao-curatorial`), que vive na evidência. Ela mede **a espécie de ligação** entre a passagem e a virtude; `nivel` mede **quanto a fonte sustenta** a ligação. São perguntas diferentes e as respostas não se implicam: há passagem que define a disposição e é citada de longe (direta e mal sustentada) e há conceito central inferido com rigor a partir de contexto extenso (conceitual e bem sustentada).

### 2.1 Constatação do lote 1: os dois campos coincidiram em 49 de 49

**FATO MEDIDO (2026-12-07).** No lote 1 a correspondência é perfeita, sem nenhuma exceção: F1 ↔ `direta` 23; F2 ↔ `conceitual` 18; F3 ↔ `interpretacao-curatorial` 8.

O que isso significa, e o que **não** significa:

- **Significa** que, neste lote, `tipoRelacao` não constitui uma segunda classificação independente. Nenhum relatório pode citar "23 em F1" e "23 diretas" como duas medidas concordantes: é uma só decisão contada duas vezes.
- **Não significa** que a arquitetura de dados esteja errada. Redundância observada num lote não é equivalência conceitual entre os campos. Os 49 registros **não** são alterados por esta constatação, e ela não vira regra para os lotes seguintes.
- **A partir do lote 2**, os dois campos são atribuídos em passos separados e declarados: primeiro a espécie de ligação, lendo a passagem; depois o nível, pesando o que a fonte sustenta. Espera-se que apareçam F1 conceitual e F2 direta; se um lote voltar a fechar em correspondência perfeita, isso deve ser **relatado como suspeita de derivação**, não apresentado como coerência.

`em_revisao` numa evidência **não valida** a relação. Uma relação só consta como `validada` com evidência validada e consistente: obra, localização conferida, justificativa individualizada, nível F1–F3, revisor e data. `validacaoTemFonte` e `problemasDaEvidencia`, em `src/domain/curadoria.ts`, verificam isso, e há teste.

## 3. Escala de fundamentação

| Nível | Critério | Condição |
|---|---|---|
| F1 | a obra identificada trata explicitamente do **conceito ou virtude** | exige obra específica, localização conferida e revisor |
| F2 | decorre de conceito central da obra, com explicação contextual | exige obra específica |
| F3 | aplicação pedagógica plausível, declarada como interpretação | — |
| F4 | vaga, anacrônica, contraditória ou sem fonte adequada | retira a relação da seleção |

Regras de uso:

- **Sem trecho conferido, o teto é F2.**
- **Ausência de avaliação não é F4.** F4 é juízo depois de análise.
- **F4 só quando a conferência contradisser a relação**, e sempre como decisão humana, porque altera a seleção do Conselho.
- Uma obra associada ao autor **não** fundamenta cada virtude dele.
- Duas situações têm regra própria, e nenhuma delas é teto de nível: passagem compartilhada entre evidências, em §4.1; obra cujo autor não é a figura que a relação nomeia, em §4.2.
- **A régua é a do Documento 14, §9.1, literalmente: "conceito ou virtude".** Até 2026-12-07 este protocolo escrevia "da disposição", que é exigência mais estreita — pede uma *hexis*, um estado de caráter, onde a norma pede o conceito. A divergência foi medida: por ela, `EV-V10-aristoteles` e `EV-V27-aristoteles` seriam F2, e pelo Documento 14 são F1. Corrigido aqui porque um documento derivado não endurece a norma sem decisão (PEN-N-07). Quem quiser a régua mais estreita precisa emendar o Documento 14, não este arquivo.
- **F1 pede que a obra trate do conceito, não que a frase citada o defina.** Uma passagem que menciona o conceito de passagem, ou que o nomeia para excluí-lo do assunto em causa, não sustenta F1 — e pode não sustentar nem F3. O caso de referência é `EV-V40-aristoteles` (COR-17).

## 4. Campos mínimos de uma evidência

Documento 14, §9.3, e o schema real em `src/domain/curadoria.ts`: relação associada; obra do catálogo (`obraId`) ou descrita por extenso (`obraDescricao`); edição; tradutor; localização precisa; conceito relacionado; justificativa individualizada; tipo de relação (direta, conceitual, interpretação curatorial); nível F1–F4; limites; status; revisor; data.

Campo não conferido fica vazio ou com "a confirmar". Não preencher por presunção.

### 4.1 Passagens compartilhadas

Duas evidências compartilham passagem quando citam a mesma obra e seus trechos localizados estão na mesma região do texto. Compartilhar passagem **não é defeito**: uma passagem pode sustentar duas virtudes de maneira explícita e independente. Não existe regra de "uma passagem, uma virtude".

Cinco regras (decididas pelo responsável pelo produto, 2026-12-07):

1. **A passagem compartilhada deve ser declarada.**
2. **Cada relação apresenta justificativa própria.**
3. **A justificativa demonstra qual aspecto textual sustenta aquela virtude.**
4. **A mesma frase não é tratada como duas confirmações independentes.**
5. **F1 é atribuído individualmente, sem benefício automático por repetição.**

A regra 4 é regra de **contagem**, não de nível — a regra 5 já trata do nível. Duas evidências sobre a mesma frase valem como **uma** fonte em qualquer afirmação da forma "esta virtude está sustentada por N fontes", e nenhuma das duas pode invocar a outra como reforço na própria justificativa.

Faixas, por distância em caracteres entre os trechos localizados:

| Faixa | Critério | Exigências |
|---|---|---|
| Mesma frase | trechos sobrepostos ou a ≤ 60 caracteres | regras 1 a 5 integralmente. A regra 4 é vinculante |
| Adjacente | 61 a 699 caracteres | regras 1, 2, 3 e 5. A regra 4 só se aplica se o trecho que sustenta cada virtude for o mesmo |
| Mesma região | 700 a 3 000 caracteres | regra 1 apenas: declarar |
| Acima de 3 000 | — | nada a declarar |

Os três limiares são **convenções** escolhidas para separar os casos medidos no lote 1, não constantes derivadas. Quem quiser outros deve propô-los com medição.

A declaração vai no campo `limites`, no formato: `Compartilha passagem com <ID> (mesma frase | adjacente | mesma região); o aspecto que sustenta esta virtude é <qual>.`

Medição e exemplos verificados: `fase-5/politica-passagens-compartilhadas-e-testemunhos.md`, partes A e §4. Script: `fase-5/medir-passagens.mjs`.

### 4.2 Testemunho, transmissão e atribuição

**F1–F4 mede o que a obra identificada sustenta. Não mede o que a pessoa histórica possuía.**

São duas perguntas distintas, e só a primeira tem nível:

| Pergunta | Como se responde |
|---|---|
| O texto atribui determinada disposição à figura? | pela passagem. É esta que a escala F1–F4 mede |
| A figura histórica possuía exatamente essa disposição? | por crítica histórica e testemunhos independentes. **Não tem nível: é declarada** |

Consequências:

- **Não há teto de nível por mediação.** Uma evidência sobre Sócrates pode ser F1 se a obra tratar explicitamente do conceito, porque a Apologia é obra de Platão e o critério de §3 mede o que a obra sustenta.
- **A mediação é declarada obrigatoriamente.** Quando o autor da obra não é a figura que a relação nomeia, a evidência diz quem escreveu, quem é retratado, e que o nível se refere ao que o texto sustenta.
- **A segunda pergunta é declarada em `limites`**, com um dos rótulos de §6.

**Convenção de leitura da relação.** Uma relação pensador–virtude significa *"esta virtude está documentada no corpus atribuído a, ou sobre, esta figura"* — **não** *"esta figura possuía esta virtude"*.

Fórmulas por categoria:

| Categoria | O que `limites` declara |
|---|---|
| Testemunho de terceiros | quem registrou, que não há escritos da figura, e que os registros têm propósitos e perspectivas distintos |
| Transmissão por discípulos | que o corpus é compilação posterior, por quem, e a divergência acadêmica sobre a extensão da mediação quando houver |
| Atribuição tradicional com historicidade debatida | que a historicidade da figura e a atribuição do corpus são debatidas, com rótulo **CONTESTADO**, e que o texto é de formação compósita |
| Corpus ou escola | nada de atribuição individual: não há indivíduo a quem atribuir, o corpus é o sujeito. `papelDoTipo()` já trata o papel como `contextual_corpus`, e esses registros não ocupam vaga (DEC-CUR-02) |

**As categorias não se confundem.** Lao-Tsé não é caso de testemunho: ali a questão é a historicidade da figura e a atribuição do corpus, não quem registrou a fala. Aplicar-lhe a fórmula de Sócrates é erro.

Isto não autoriza apresentar afirmação de fé como fato histórico nem o contrário — §6 continua valendo. E não autoriza apresentar as alegações de experiência e origem tibetanas na obra de Lobsang Rampa como fatos comprovados: a distinção entre Cyril Henry Hoskin, autor contemporâneo, e as alegações presentes na obra permanece.

Escopo medido no acervo: 57 de 189 relações têm autoria ou transmissão mediada. Detalhe por categoria em `fase-5/politica-passagens-compartilhadas-e-testemunhos.md` §5.

## 5. Fontes

Ordem de preferência: fonte primária; edição crítica ou tradução reconhecida; enciclopédia acadêmica e universidade; artigo e livro acadêmicos; instituição cultural e biblioteca; fonte secundária confiável.

Fonte comercial de livraria identifica metadados editoriais e nada mais.

**Wikipédia (decidido pelo responsável pelo produto, 2026-12-07).** Entra na hierarquia no mesmo patamar de fonte secundária confiável, no fim da ordem de preferência, quando não houver fonte oficial ou acadêmica disponível. Limites:

- **Teto F2.** Relação apoiada em Wikipédia não sustenta F1.
- **Não substitui o texto primário** para localizar trecho: localização conferida exige a obra, não o verbete.
- Citar sempre com **link permanente** (`?oldid=`), **edição de língua** e **data de acesso**, porque o verbete muda.
- Verbete não assinado e sem referência própria não fundamenta afirmação contestada: nesse caso vale como pista a confirmar, não como apoio.
- Não usar Wikipédia para datar, paginar, atribuir tradução ou nomear edição crítica — isso continua vedado pela regra de não inventar metadados.

Registre o que tentou abrir e não conseguiu, com o código de erro. **Não contorne bloqueio** com cabeçalho de navegador falso: a leitura obtida assim conta como verificação fraca e deve ser reaberta manualmente.

Nunca invente paginação, edição, ano, tradutor, ISBN, DOI, capítulo, passagem ou citação.

## 6. Rótulos epistemológicos

Toda afirmação relevante leva um: **FATO DOCUMENTADO**, **INTERPRETAÇÃO ACADÊMICA**, **INFERÊNCIA**, **HIPÓTESE**, **NÃO CONFIRMADO**, **CONTESTADO**.

Afirmação de fé não é confirmada nem refutada pela historiografia. Diga o que a fonte sustenta e pare.

## 7. Naturezas de registro

O acervo distingue cinco tipos de participação (`TipoParticipacao`): `pensador-individual`, `perspectiva-cientifica-profissional`, `voz-literaria-artistica`, `tradicao-corpus`, `escola-corrente`. Os três primeiros são vozes; os dois últimos são corpus de apoio e **não ocupam vaga** (DEC-CUR-02, ADR-CUR-02).

**Não há tipo para divindade, figura mítica ou figura religiosa objeto de culto.** Registrar uma delas como `pensador-individual` é erro de categoria. Propor um tipo novo é decisão humana, com impacto em schema, interface, seleção e testes.

## 8. Revisão cruzada

Todo resultado passa por contestação independente (`curation-red-team`) antes de virar recomendação.

Divergência entre especialistas é registrada, não votada. Maioria não resolve: só fonte reaberta resolve. Quando ninguém reabriu, a divergência fica aberta em `registro-divergencias.md`.

"Sem objeção" em trecho que não foi reverificado não é prova de nada, e deve ser declarado como tal.

## 9. Histórico de alteração

Toda correção proposta registra: ID; campo; valor anterior; valor proposto; motivo; evidência; fonte; data; agente; revisão independente; decisão humana necessária; estado. O histórico tem de permitir recuperar o valor anterior e entender por que a mudança foi proposta.

Nunca apagar registro: marcar como substituído.

## 10. Invariantes técnicos

Não alterar sem autorização expressa do responsável pelo produto: pesos e critérios de seleção; regras de diversidade; snapshots v1, v2 e v2.1; IDs; relações e seus status; flags `council`; schema e migrações do Supabase; persistência local; gate de crise; regras de segurança; contratos de domínio; comportamento da seleção.

Evidência curatorial **não** é mecanismo para mudar a seleção por via indireta. F4 e mudança de status alteram o que o Conselho convoca: são decisões humanas, isoladas e declaradas.

Não regravar snapshot para fazer teste passar. Não introduzir dependência desnecessária. Nenhuma credencial no frontend.

## 11. Antes de concluir qualquer trabalho técnico

Executar e relatar, com números medidos: testes unitários (`npm test`); typecheck (`npm run typecheck`); build (`npm run build`); E2E quando aplicável (`npx playwright test`); diff revisado arquivo por arquivo; snapshots comparados; e verificação de que nenhum arquivo protegido mudou.

Teste que falha é investigado. Não classificar falha como instabilidade de ambiente sem apuração: nomear o teste, a mensagem, se reproduz e o que mudou. Rodada que passa não explica rodada que falhou.

Falhas e limitações entram no relatório. Não se escondem.

## 12. Autonomia

Commit, push, PR, merge e deploy exigem autorização explícita do responsável pelo produto, pedida a cada operação. Autorização para pesquisar não é autorização para alterar dados.

Os agentes podem: pesquisar, auditar, comparar, documentar, identificar erro, propor complementação, preparar patch, criar teste de proteção, produzir relatório, recomendar decisão.

Os agentes não podem, sem decisão humana específica: excluir registro; fundir ou substituir pessoas; fundir tradições; renomear ID; habilitar candidato; alterar relação; validar, suspender ou rejeitar relação; alterar peso, critério ou snapshot; alterar schema, persistência, gate de crise ou segurança; mudar o comportamento do Conselho.
