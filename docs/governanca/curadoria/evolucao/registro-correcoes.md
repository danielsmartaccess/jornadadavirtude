# Registro de correções da curadoria

| Campo | Valor |
|---|---|
| Versão | 1.4 |
| Data | 2026-12-07 |
| Finalidade | Guardar o histórico de cada correção aplicada ao acervo, de modo que o valor anterior possa ser recuperado e o motivo compreendido. |
| Regra | Nunca apagar linha. Uma correção superada é marcada como substituída, com o ID que a substituiu. |

## Como registrar

Cada correção aplicada recebe uma linha na seção 2, com: ID do registro afetado; campo; valor anterior; valor novo; motivo; evidência e fonte; data; quem propôs; se houve revisão independente; a decisão humana que a autorizou; e o estado.

Uma correção **proposta e não aprovada** não entra aqui: vai para `decisoes-pendentes.md`. Aqui só entra o que foi efetivamente aplicado ao acervo, com autorização.

## 1. Fonte deste registro

As correções abaixo foram reconstruídas a partir de `docs/governanca/decisoes/historico-decisoes.md`, dos ADR-CUR-01 a 05, dos commits da `main` e das PRs #4 a #9 do repositório. Este arquivo passa a ser o lugar canônico a partir de 2026-12-07; o histórico anterior continua válido onde está.

## 2. Correções aplicadas

| # | Registro | Campo | Valor anterior | Valor novo | Motivo | Evidência | Data | Decisão | Estado |
|---|---|---|---|---|---|---|---|---|---|
| COR-01 | as 11 relações de `tradicoes-budistas` | `justification` | "Campo de contribuição registrado no Documento 04: …" | "Campo de contribuição registrado no Documento 03, §2.5: …" | A frase atribuía ao Documento 04 um texto que vem do Documento 03, §2.5. Erro visível ao usuário na página de cada virtude. | Auditoria da Fase 3A, achado P0-1, confirmado por `grep` em `docs/`: a expressão só ocorre no Documento 03, linha 130 | 2026-11-25 | DH-T-05, aprovada pelo responsável pelo produto; **sem DEC-CUR correspondente** (ver PEN-N-01 em `decisoes-pendentes.md`) | aplicada, PR #4 |
| COR-02 | rótulos da interface do Conselho | texto de interface | "Página consultada na conferência", fixo; vocabulário de pessoa para tradições | rótulo condicional e vocabulário por tipo de registro | A interface afirmava consulta que não ocorreu (REF-FEY-02 e REF-FRA-01 deram HTTP 403) e tratava tradição como pessoa. | Dados do próprio acervo; `CouncilPages.tsx` l. 781 na época | 2026-11-25 | DH-T-12, aprovada pelo responsável pelo produto; **sem DEC-CUR correspondente** (ver PEN-N-01) | aplicada, PR #5 |
| COR-03 | `classificacao.json`: Sócrates, Confúcio, Lao-Tsé, Epicteto | `nota` | ausente | nota curatorial de transmissão | Os quatro não têm corpus autoral próprio identificável, o que contraria a definição de `pensador-individual` do Documento 14, §5. Optou-se por nota, sem mudar o tipo. | Documento 14, §5; SEP e IEP para cada caso | 2026-11-25 | DEC-CUR-11 (DH-T-01) | aplicada, PR #6 |
| COR-04 | tradições duplicadas entre `thinkers.json` e `tradicoes.json`; agregados genéricos | `tradicoes.json`, notas | 4 pares sem remissão; "Humanismo" e "Diversas" sem escopo | dois cartões com remissão mútua; nota de agregado legado | O acervo contava o mesmo pensamento duas vezes e exibia guarda-chuvas sem recorte. Nada foi fundido nem excluído. | Auditoria da Fase 3A, achado P1 | 2026-11-25 | DEC-CUR-12 (DH-T-02) | aplicada, PR #7 |
| COR-05 | `tradicoes.json`: `corpus-bhagavad-gita` | `conflito` | ausente | ponto em aberto: o texto integra o sexto livro do *Mahābhārata*; esta curadoria não lhe atribui autor individual | O recorte descrevia a Gita como obra independente. A obra W11 e o registro foram preservados. | Internet Encyclopedia of Philosophy, verbete "The Bhagavad Gita" | 2026-11-25 | DEC-CUR-13 (DH-T-03) | aplicada, PR #8 |
| COR-06 | `classificacao.json`: `tradicoes-budistas` | `nota` | ausente | nota distinguindo as seis *pāramitā* mahāyāna das dez *pāramī* theravāda e dos quatro *brahmavihāra*; W12 declarada rubrica bibliográfica | A lista de qualidades do campo misturava escolas, e W12 não é obra identificada. | SEP, verbete "Śāntideva"; Bodhi, *The Buddhist Publication Society*, roda 409; Buddhavaṃsa | 2026-11-25 | DEC-CUR-13 (DH-T-03) | aplicada, PR #8 |
| COR-07 | `works.json`: W08 | `title` | "Tratado das Virtudes" | "Tratado das Virtudes (Suma Teológica, I-II, qq. 49–67)" | O título editorial sugeria obra autônoma de Tomás de Aquino. A obra não foi removida e as dez relações não mudaram. | Sumário do volume no Project MUSE, livro 45466, cobrindo as questões XLIX–LXVII | 2026-11-25 | DEC-CUR-14 (DH-T-04) | aplicada, PR #8 |
| COR-08 | `classificacao.json`: `tomas-de-aquino` | `nota` | ausente | nota de identidade bibliográfica de W08, declarando que a identificação não é confirmação da intenção do Documento 03 | Registrar a identidade provável sem transformar inferência em fato. | A mesma de COR-07 | 2026-11-25 | DEC-CUR-14 (DH-T-04) | aplicada, PR #8 |
| COR-09 | `curadoria/evidencias.json` | `evidencias` | lista vazia | 49 evidências para Aristóteles, Platão e Sócrates: 23 F1, 18 F2, 8 F3, todas `em_revisao` | Primeiro lote da revisão individual das 189 relações. Nenhuma relação mudou de status. | Traduções inglesas de domínio público de W. D. Ross e B. Jowett, The Internet Classics Archive; trecho de cada evidência conferido por busca textual | 2026-12-07 | DEC-CUR-15, método e lote aprovados pelo responsável pelo produto | aplicada, PR #9 |
| COR-10 | `CouncilPages.tsx`, página do pensador | texto de interface | "N de N relações têm evidência registrada pela curadoria." | acrescenta "em revisão: nenhuma foi validada por especialista" e a legenda de F1 a F3 | Sem o acréscimo, a ressalva da DH-T-12 ("referência cadastrada não é relação validada") desapareceria das páginas que receberam evidência. | Decisão do responsável pelo produto em 07/12/2026 | 2026-12-07 | DEC-CUR-15 | aplicada, PR #9 |

## 3. Correções propostas pela auditoria e **não** aplicadas

Continuam pendentes e estão descritas em `decisoes-pendentes.md`. As principais, por afetarem informação exibida ao usuário:

| Proposta | Onde | Pendência |
|---|---|---|
| Créditos de REF-FEY-01: Leighton consta como organizador, quando é "as told to Ralph Leighton; edited by Edward Hutchings" | `referencias-base.json` | DH-H-02 |
| Fusão ou anotação definitiva de W07 e W08, que contam o mesmo texto em dez relações | `thinker-virtues.json` | DH-T-04, parte não resolvida |
| Corpus explícito em lugar da rubrica W12, em onze relações | `works.json`, `thinker-virtues.json` | DH-T-03, parte não resolvida |
| Crédito a Kapstein em VIN-DAL-08, cujas palavras citadas são dele, citado por Dewey | `vinculos.json` | DH-T-14 |
| Rótulo de REF-POP-01: "2nd Edition" é da série Routledge Classics, não da obra | `referencias-base.json` | DH-H, errata |
| Notas de mediação de autoria para W04, W09, W10, W15, W18, W20 e REF-WEI-01 | `works.json`, `referencias-base.json` | DH-T-14 |
| Errata do Documento 12, §4, sobre Edith Stein no núcleo judaico | documento oficial | DH-T-07 |

Nenhuma dessas correções deve ser aplicada por conveniência técnica junto com outro trabalho. Cada uma exige decisão própria.


## 4. Correções nos próprios documentos desta fase (2026-12-07)

Encontradas pela contestação independente (`curation-red-team`) sobre a Frente A, **não** pelo autor dos documentos. Atingem os documentos de trabalho desta fase, não o acervo: nenhum dado de `src/data/` foi alterado.

| ID | Onde | Valor anterior | Valor novo | Motivo |
|---|---|---|---|---|
| COR-11 | `matriz-fontes.md` §2, coluna ID | `undefined` em 12 de 12 linhas | o valor de `workId` (`REF-SOC-01`…`REF-DAL-01`) | O gerador lia `r.id`, campo que não existe em `referencias-base.json`. Os identificadores estão em `workId`. |
| COR-12 | `matriz-relacoes.md` §4 | duas linhas distintas com o valor **23** e sem indicação de que se sobrepõem | linhas nomeadas (A) e (B), mais as linhas **A ∩ B = 12** e **A ∪ B = 34** | As duas linhas eram somáveis à vista do leitor e não são: 12 relações estão nas duas, e as 11 restantes de (B) são de `tradicoes-budistas`, o único corpus habilitado. Quem somasse erraria por 12. A soma correta contradizia `matriz-pensadores.md` §3. |
| COR-13 | `matriz-relacoes.md` §4 | "justificativa genérica 23" + "campo do autor 161" apresentadas como partição de 189, somando **184** | quatro padrões somando **189**, com a linha do Documento 04 §3.2 (5 relações) | Cinco relações têm um terceiro padrão de justificativa e não apareciam em nenhuma linha. |
| COR-14 | `matriz-relacoes.md` §1 | "Com evidência registrada \| 49", medido por `EV.length` | "Com ao menos uma evidência \| 49", medido por relações distintas, mais linha própria para a contagem de evidências | Contava evidências sob rótulo de relações. Coincide hoje só porque nenhuma relação tem duas evidências; deixaria de coincidir no primeiro caso de segunda evidência. |
| COR-15 | `matriz-relacoes.md` §3 | coluna "Com evidência" medindo todas as relações da virtude, sob cabeçalho que anunciava as vozes | duas colunas separadas, "todas" e "só vozes" | Mesmo defeito latente: coincide hoje em 48 de 48 virtudes, por acidente dos dados. |
| COR-16 | `decisoes-pendentes.md`, PEN-N-01, campo **Evidência** | "encontra as duas em código, testes e ADR-CUR-04" | redação corrigida; ver a ficha | `DH-T-05` ocorre **zero** vezes em `ADR-CUR-04`; só `DH-T-12` está lá. A afirmação juntava duas situações diferentes. |

Nenhuma dessas correções mudou um número do acervo. COR-11 a COR-15 foram aplicadas regerando as matrizes com o gerador corrigido; os quatro arquivos são determinísticos e reproduzíveis.


## 5. As três intervenções autorizadas em 2026-12-07

Autorizadas pelo responsável pelo produto como **três alterações independentes**, com evidência e teste próprios. Nenhuma foi commitada.

### COR-17 — `EV-V40-aristoteles`: trecho recortado de uma negação

| Campo | Valor anterior | Valor novo |
|---|---|---|
| `localizacao` | `EN IV.7: “who keeps faith in his agreements”` | `EN IV.7, cláusula de exclusão: “We are not speaking of the man who keeps faith in his agreements, i.e. in the things that pertain to justice or injustice (for this would belong to another virtue), but the man who in the matters in which nothing of this sort is at stake is true both in word and in life”` |
| `justificativa` | "Cumprir acordos é mencionado como matéria da justiça." | redação que diz que Aristóteles nomeia o cumprimento de acordos **para excluí-lo** da veracidade, remetendo-o ao domínio da justiça e chamando a virtude responsável apenas de "another virtue", sem nomeá-la |
| `limites` | "Menção de passagem." | limite curatorial próprio: Aristóteles não nomeia esta virtude na obra, a passagem a exclui da veracidade e a remete à justiça, a busca negativa nos dez livros está declarada, e a evidência vale "como remissão, não como fundamento". O histórico da correção fica **aqui**, não dentro do campo de dados |
| `nivel` | F3 | **F3, inalterado** |
| `status` | em_revisao | **em_revisao, inalterado** |
| `obraId`, `relacaoId`, `tipoRelacao`, `revisor`, `dataRevisao` | — | **inalterados** |

**Evidência primária, recuperada da fonte.** EN IV.7 trata da **veracidade** como meio entre a jactância e a falsa modéstia. O período completo é: *"Let us discuss them both, but first of all the truthful man. **We are not speaking of** the man who keeps faith in his agreements, i.e. in the things that pertain to justice or injustice (for this would belong to another virtue), **but** the man who in the matters in which nothing of this sort is at stake is true both in word and in life because his character is such."* O contexto anterior estabelece o campo do capítulo ("those who pursue truth or falsehood alike in words and deeds"); o posterior desenvolve o homem veraz ("He inclines rather to understate the truth").

**Como o recorte anterior comprometia o sentido.** A evidência citava seis palavras tiradas de dentro da oração negativa, apresentando como apoio de V40 Compromisso exatamente aquilo que Aristóteles exclui do assunto. O leitor da interface veria uma citação afirmativa onde o texto diz o contrário.

**Busca negativa, medida nesta mesma edição.** Os termos `agreement` e `contract` foram buscados nos dez livros. Resultado: a única ocorrência que trata de cumprir o que se assumiu é esta, no livro IV, e é a exclusão; as do livro VIII e IX tratam de queixas em amizades por termos combinados; a do livro V trata da moeda como unidade fixada por convenção; a do livro X menciona contratos ao enumerar atos humanos. **Aristóteles não nomeia a virtude do compromisso em nenhum ponto desta obra.**

**O que não foi feito, de propósito.** A relação `TV-V40-aristoteles` não foi reescrita: segue com `workIds: ["W01"]`, `priority: 3`, `status: proposta`. O livro V, que seria a referência apropriada se o compromisso pertence à justiça, **não foi conferido para este fim** — é hipótese a abrir, não localização pronta. E o rebaixamento a F4 **não** foi aplicado, porque altera a seleção do Conselho e é decisão humana: fica em PEN-N-24.

**Efeito em teste.** `impressao(evidencias)` passou de `77b60e1c` para `a316c921` em `tests/unit/conselho-relacoes-lote1.test.ts`, com o valor anterior registrado em comentário. A contagem de níveis `[23, 18, 8, 0]` é a mesma, porque o nível não mudou. Nenhum snapshot foi regravado.

### COR-18 — critério de F1 de volta ao texto do Documento 14

| Onde | Valor anterior | Valor novo |
|---|---|---|
| `protocolo-curadoria.md` §3, linha de F1 | "a obra identificada trata explicitamente **da disposição**" | "a obra identificada trata explicitamente **do conceito ou virtude**" |
| `.claude/agents/virtue-ethics-scholar.md` | idem | idem, com a advertência de não exigir *hexis* nem aceitar menção de passagem |

**Motivo.** O Documento 14, §9.1, é a norma e diz "conceito ou virtude". O protocolo, derivado dele, havia escrito "disposição", exigência mais estreita. Um documento derivado não endurece a norma sem decisão (PEN-N-07). Efeito medido da ambiguidade: por "disposição", `EV-V10-aristoteles` e `EV-V27-aristoteles` seriam F2; pelo Documento 14, são F1. **Os 49 registros não foram alterados** — a correção é da régua, não dos dados.

### COR-19 — `nivel` e `tipoRelacao` declarados como escalas distintas, com a constatação do lote 1

| Onde | O que mudou |
|---|---|
| `protocolo-curadoria.md` §2 | `tipoRelacao` acrescentado à tabela de escalas, que o omitia, com a distinção explicitada: espécie de ligação versus quanto a fonte sustenta |
| `protocolo-curadoria.md` §2.1 (nova) | a constatação medida do lote 1 — F1↔`direta` 23, F2↔`conceitual` 18, F3↔`interpretacao-curatorial` 8, **49 de 49** — declarada como constatação **deste lote**, não como prova de que a arquitetura de dados esteja errada |
| `.claude/agents/relationship-auditor.md` | os dois campos passam a ser atribuídos em **dois passos separados e declarados**, e correspondência perfeita num lote futuro deve ser relatada como **suspeita de derivação** |

**O que ficou escrito, e importa.** Que `tipoRelacao` **não constitui segunda evidência independente de classificação no lote 1**, de modo que nenhum relatório pode citar "23 em F1" e "23 diretas" como duas medidas concordantes. E que a redundância observada **não vira regra** para os próximos lotes: a partir do lote 2 espera-se que apareçam F1 conceitual e F2 direta.

### Minuta de política (sem ID de correção)

`politica-figuras-fundadoras-e-de-culto.md`, versão 1.0, **minuta para deliberação, não vigente**. Os oito princípios do responsável pelo produto, as quatro situações que distingue, a consequência técnica de voz versus corpus medida em `papelDoTipo`, e a aplicação aos seis nomes. Nenhum registro foi criado, alterado ou habilitado sob ela.

## 6. Correções de medição na Fase 5 (2026-12-07)

Encontradas pela medição reproduzível de F5.2, que corrigiu números anotados em medição preliminar do próprio autor. Atingem documentos de trabalho, não o acervo: nenhum dado de `src/data/` foi alterado.

| ID | Onde | Valor anterior | Valor novo | Motivo |
|---|---|---|---|---|
| COR-20 | `decisoes-pendentes.md`, PEN-N-11, campo **Questão** | "seis casos medidos" de passagem compartilhada | **18 pares, envolvendo 27 das 49 evidências** — 3 na mesma frase, 7 adjacentes, 8 na mesma região | O parecer da Fase 4 contou só os casos na mesma oração ou no mesmo capítulo citado. A medição por posição em caracteres, com os 49 de 49 trechos localizados, cobre todos os pares da mesma obra até 3 000 caracteres. |
| COR-21 | `decisoes-pendentes.md`, PEN-N-11, campo **Agravante** | "quatro desses casos", em medição que eu havia anotado como cinco pares | **4 pares** com `priority` 1 nas duas relações, nomeados: `EV-V33/V44-socrates`, `EV-V02/V36-socrates`, `EV-V06/V10-platao`, `EV-V38/V39-aristoteles` | Medição preliminar minha dizia cinco. São quatro. O número do parecer estava certo; o meu, não. |
| COR-22 | `decisoes-pendentes.md`, PEN-N-11, campo **Questão** | "Apologia 21d sustenta V33 e V44 a 48 caracteres de distância" | a distância medida pelo script é **2**; as duas medidas descrevem a mesma frase | Convenção de recorte do trecho diferente. Registrado em vez de corrigido no texto da ficha, porque o fato descrito — mesma frase — não muda. |
| COR-23 | anotação preliminar de F5.2, não publicada | `priority: null` em `TV-V20-socrates` tratado como possível defeito de dado | `priority: null` é o valor correto de **45 das 189 relações**: cada uma das 48 virtudes tem exatamente uma relação prioridade 1, uma 2 e uma 3, e o resto é referência não ranqueada, peso 0,55 em `council.ts:234-239` | Verificado: 48 de 48 virtudes com exatamente {1, 2, 3}. Eu havia lido ausência de ranqueamento como dado faltando. Registrado aqui porque a anotação errada chegou a orientar a redação. |

Nenhuma dessas correções mudou um número do acervo. A medição é reproduzível por `fase-5/medir-passagens.mjs`.

## 7. Inserções no protocolo aprovadas em 2026-12-07 (F5.2)

O responsável pelo produto aprovou integralmente a política de F5.2 e autorizou sua inserção no protocolo. Aprovou as faixas, a regra de testemunho e a convenção de leitura da relação; **recusou verificação em código**. `protocolo-curadoria.md` passou de v1.1 a v1.2. Nenhum dado de `src/data/` foi alterado.

| ID | Onde | Valor anterior | Valor novo | Motivo |
|---|---|---|---|---|
| COR-24 | `protocolo-curadoria.md` §4.1 (nova) | nenhuma regra sobre passagem compartilhada; o protocolo só dizia que uma obra não fundamenta cada virtude do autor | as cinco regras decididas, a regra 4 explicitada como regra de **contagem**, três faixas por distância medida (≤60, 61–699, 700–3 000 caracteres) e formato de declaração em `limites` | PEN-N-11. O lote 1 compartilha passagem em 18 pares envolvendo 27 das 49 evidências, e não havia critério verificável para "compartilha passagem". Sem limiar, a regra fica indecidível: a Ética a Nicômaco tem 467 mil caracteres. |
| COR-25 | `protocolo-curadoria.md` §4.2 (nova) | nenhuma regra sobre obra cujo autor não é a figura que a relação nomeia; a proposta em aberto era teto F2 universal | **F1–F4 mede o que a obra sustenta, não o que a pessoa histórica possuía**; a pergunta histórica é declarada em `limites` com rótulo de §6; convenção de leitura da relação; quatro fórmulas por categoria | PEN-N-10. O teto universal foi recusado por alterar nível sem decisão sobre o significado de F1. A separação das duas perguntas resolve o problema sem teto, e `EV-V02`, `EV-V33` e `EV-V36-socrates` permanecem como estão. |
| COR-26 | `protocolo-curadoria.md` §3, regras de uso | nenhuma remissão | uma linha remetendo a §4.1 e §4.2, declarando que nenhuma das duas é teto de nível | §3 é onde se leem as regras da escala; sem a remissão, as duas situações novas ficariam invisíveis a quem consulta só a escala. |

Nenhuma dessas inserções altera evidência, relação, status, nível, prioridade, peso, critério de seleção, schema ou snapshot. Reverter é remover §4.1 e §4.2 e voltar a versão para 1.1.

**O que a aprovação não alcança.** O saldo de F5.1 — 3 rebaixamentos, 1 promoção condicionada, 2 limites obrigatórios — continua **não aplicado**, e PEN-N-07 continua aberta. As regras de §4.1 e §4.2 não têm verificação automática, por decisão: dependem de revisão humana.

## 8. Aplicação F5.4 (2026-12-08)

### Incidente registrado antes de COR-27

Em 2026-12-08, enquanto esta sessão aguardava a liberação de limite de uso, outra ferramenta (identificada no próprio commit anterior como "Codex") trabalhou na mesma árvore de trabalho, sem commitar, e escreveu diretamente em `src/data/curadoria/evidencias.json` — a aplicação que esta seção registra. Duas coisas foram encontradas antes de aceitar o resultado:

1. **A escrita não tinha a autorização que ela própria declarava ter.** O README da fase e esta seção, na versão original do Codex, afirmavam "autorização já registrada". Não havia: ao aprovar F5.2, o responsável foi informado explicitamente de que "a correção das 14 evidências sem `limites`... é alteração de dados do acervo... trabalho de F5.4, com deliberação própria", e essa deliberação específica não tinha ocorrido. A pendência foi levada ao responsável, que **autorizou explicitamente, em 2026-12-08**, corrigir a codificação e manter a escrita — é essa autorização, não a que o Codex alegou, que legitima COR-27.
2. **A escrita saiu com corrupção de codificação.** Todo acento das 27 frases novas foi gravado como `?` literal (ex.: "regi?o" em vez de "região"; "n?o" em vez de "não"). Confirmado por varredura: 40 padrões corrompidos distintos, zero depois da correção. A reconstrução foi feita por mapeamento palavra a palavra a partir do próprio texto pretendido (preservado, sem corrupção, na tabela de [`F5.4_declaracoes-passagens-lote1.md`](fase-5/F5.4_declaracoes-passagens-lote1.md)) e verificada por duas vias independentes: reparo direto dos 40 padrões no arquivo existente, e reconstrução do zero a partir da tabela — as duas convergem no conteúdo (diferem apenas em artigo definido estilístico, resolvido a favor do texto que o Codex pretendia escrever). `node -e 'JSON.parse(...)'` confirma o arquivo válido depois da correção.

Nenhuma das duas falhas foi causada pela regra aprovada em F5.2, nem pelo conteúdo das declarações, que está correto. Registrado aqui porque o protocolo §1 pede: "confirme antes de usar e relate a divergência em vez de contorná-la."

### COR-27 — declarar os 18 pares de passagem compartilhada do lote 1

| Campo | Registro |
|---|---|
| Arquivo/campo | `src/data/curadoria/evidencias.json`, chave `limites` |
| Valor anterior | Em 20 das 27 evidências, o texto preexistente foi preservado integralmente; em sete, a chave estava ausente: `EV-V21-aristoteles`, `EV-V35-aristoteles`, `EV-V02-platao`, `EV-V06-platao`, `EV-V10-platao`, `EV-V12-platao` e `EV-V18-platao`. O valor integral anterior dos campos existentes é recuperável no conteúdo anterior do arquivo; ele permanece como prefixo literal no valor novo. |
| Valor novo | O valor anterior, quando existia, seguido das declarações de par, faixa e aspecto aprovadas, com a codificação corrigida; nos sete casos ausentes, campo novo com essas declarações. A lista exata dos 18 pares e dos 36 lados aplicados está em [`F5.4_declaracoes-passagens-lote1.md`](fase-5/F5.4_declaracoes-passagens-lote1.md). |
| Motivo e evidência | Aplicar o protocolo §4.1 (COR-24), aprovado em F5.2, ao conjunto medido de 18 pares e 27 evidências. Nas três duplas da mesma frase, declarar ainda que a frase é uma fonte, não confirmações independentes. |
| Fonte | `fase-5/politica-passagens-compartilhadas-e-testemunhos.md` §1, §3 e §9; trechos e justificativas existentes nos próprios registros de evidência. Distâncias e faixas não foram refeitas porque os arquivos de fonte do Internet Classics Archive não estão no repositório. |
| Data e agente | Escrita original em 2026-12-08 por Codex, sem a autorização específica que alegava ter, e com corrupção de codificação. Correção de codificação e confirmação em 2026-12-08, Claude, depois de autorização explícita do responsável pelo produto para manter a escrita. |
| Revisão independente | Conferência de integridade: comparação com `HEAD` confirma 27 registros alterados, só a chave `limites`, mais a vírgula estrutural exigida nos sete registros que ganharam o campo pela primeira vez — nada além disso. Reconstrução cruzada por dois métodos independentes (reparo direto e reconstrução do zero a partir da tabela aprovada), convergente no conteúdo. Fingerprint FNV-1a de `tests/unit/conselho-relacoes-lote1.test.ts` atualizado de `a316c921` para `2fcb633a`, com o valor anterior preservado em comentário. Isso é verificação de integridade técnica, não validação filosófica, e não valida as relações. |
| Decisão humana necessária | Nenhuma adicional para as declarações documentais em si, já autorizadas. PEN-N-24 e qualquer mudança de nível/status continuam fora do escopo e exigem deliberação própria. |
| Estado | **Aplicada, com autorização explícita do responsável em 2026-12-08.** Nenhuma relação, classificação, status, nível, prioridade, obra, revisor, data de revisão, snapshot ou regra de seleção foi alterada. 387 testes em 28 arquivos passam; `tsc --noEmit` limpo. |

**Escopo preciso.** Das 14 evidências que estavam sem `limites`, sete participavam dos pares medidos e receberam o campo; sete não participavam de nenhum desses pares e continuam sem `limites`. A regra aprovada de passagem compartilhada não exige criar campo para elas. Nenhuma ressalva foi inventada para preencher campo opcional.
