# Decisões humanas pendentes

| Campo | Valor |
|---|---|
| Versão | 1.0 |
| Data | 2026-12-07 |
| Finalidade | Fila única das decisões que exigem aprovação do responsável pelo produto, com alternativas, evidência, impacto e recomendação. |
| Origem | Auditoria da Fase 3A (`A6_Pendencias_Decisoes_Humanas.md`, 39 itens) e achados da Fase 4. |
| Regra | Nenhum item desta fila pode ser resolvido por inferência, nem aplicado de carona em outro trabalho. |

## Situação da fila

| Conjunto | Itens | Resolvidos | Abertos |
|---|---:|---:|---:|
| DH-T, transversais | 21 | 6 | 15 |
| DH-L, lote de legados e candidatos | 12 | 0 | 12 |
| DH-H, pontuais de referências | 6 | 0 | 6 |
| PEN-N, achados da Fase 4 | 24 | 11 | 13 |
| **Total** | **63** | **17** | **46** |

Resolvidos até aqui: DH-T-01 (DEC-CUR-11), DH-T-02 (DEC-CUR-12), DH-T-03 (DEC-CUR-13, **em parte**), DH-T-04 (DEC-CUR-14, **em parte**), DH-T-05 (aplicada, sem registro), DH-T-12 (aplicada, sem registro), PEN-N-06 (Wikipédia; decidida em 2026-12-07, aguardando número de DEC) e **PEN-N-10 e PEN-N-11** (passagens compartilhadas e testemunhos; decididas em 2026-12-07 e já vigentes no protocolo §4.1 e §4.2, aguardando número de DEC).

Os itens PEN-N-07 a PEN-N-19 vêm dos pareceres das frentes B, C1, C2 e D e **ainda não passaram pela contestação independente** prevista no protocolo §8. São registrados como pendências para não se perderem, não como conclusões firmadas.

**Ressalva sobre PEN-N-10 e PEN-N-11.** As duas foram decididas em 2026-12-07 sem que os pareceres de origem tivessem passado por contestação independente. O que sustenta a decisão não é o parecer: é a medição refeita de forma reproduzível em F5.2, que corrigiu quatro números do registro anterior (COR-20 a COR-23). A revisão cruzada dos pareceres C1, C2 e D segue prevista em F5.3 e não foi dispensada.

## Deliberações do parecer consolidado da Fase 4 (2026-12-07)

O responsável pelo produto emitiu parecer consolidado sobre os cinco pareceres, o índice e as quatro matrizes. O que ele **decidiu** entra abaixo; o que ele **recomendou sem decidir** permanece na fila como pendência, com a recomendação registrada na ficha.

| Item | Decisão | Efeito |
|---|---|---|
| PR da Fase 4 | **não abrir ainda** | a branch fica publicada, sem PR, até a deliberação metodológica |
| Integridade referencial ≠ integridade curatorial | **distinção aceita** | não se declara o acervo íntegro por haver IDs válidos |
| PEN-N-21, coerência obra–evidência–relação | **aceita; a verificação deve entrar no conjunto de testes de curadoria** | **implementada** em `src/domain/curadoria.ts` e `tests/unit/curadoria-coerencia-obra.test.ts`; a decisão sobre o caso `EV-V47-platao` segue aberta |
| PEN-N-11, passagem compartilhada | **regra absoluta recusada**; adotada regra mais exigente, ver abaixo | entrega F5.2 |
| PEN-N-24, F4 de `EV-V40-aristoteles` | **fica aberta**; sem rebaixamento automático | conferir o livro V antes |
| PEN-N-10, teto por testemunho único | **não aprovado como teto universal** enquanto a régua de F1 não for decidida | depende de F5.1 |
| Paginação e tradução | **não inventar paginação; não retraduzir citação inglesa como se fosse edição em português**; o texto exibido deve corresponder à edição identificada | vale para todos os lotes |
| PEN-N-13, os seis nomes | **nenhum cadastrado agora** — Buda, Krishna, Jesus, Ganesha, Shiva, Lobsang Rampa | ver as rotas alternativas em cada ficha |
| PEN-N-15-A, quantos lotes | **mantidos os cinco da DEC-CUR-15** até deliberação explícita | a divisão em três do parecer B fica registrada como proposta |
| Campos de gênero, origem e período | **não criar no sistema** para facilitar estatística | a auditoria segue medindo com critério declarado e contestável |
| PEN-N-16, `literatura-artes` | **prioridade da próxima etapa de curadoria, sem habilitar ninguém por antecipação** | segue aberta quanto a quem |
| PEN-N-19, catálogo sem "Cuidado" | **não alterar o catálogo das 48 como reação imediata**; investigação própria, separada da habilitação | segue aberta |
| Candidatos | ordem do parecer D é **prioridade de pesquisa, não lista de habilitação** | Gyekye, Al-Ghazali, Śāntideva, Tiruvalluvar, Freire, Ibn Miskawayh, Maimônides, Rumi |
| Reordenar universo principal de candidato | **vedado** — seria manipulação da medição e afetaria a seleção | — |

**Regra de passagem compartilhada, como decidida** (substitui a proposta do parecer B, que seria no máximo uma F1 por passagem):

1. A passagem compartilhada **deve ser declarada** na evidência.
2. Cada relação apresenta **justificativa própria**.
3. A justificativa precisa **demonstrar qual aspecto textual** sustenta aquela virtude.
4. A mesma frase **não pode ser tratada como duas confirmações independentes**.
5. F1 é atribuído **individualmente**, sem benefício automático por repetição.

Não há proibição absoluta: uma passagem pode sustentar duas virtudes de modo explícito e independente.

**Três correções de dados que o parecer nomeou como candidatas a deliberações isoladas**, e que por isso **não** foram aplicadas: vincular `lao-tse` a `tradicao-daoismos`; preencher `registrosNoCatalogo` de `tradicao-confucionismos` com `confucio`; e a advertência sobre Lobsang Rampa em `tradicao-budismos`. Nenhuma deve ser misturada com mudança de schema ou de seleção.

**Roteiro da Fase 5, como definido:** F5.1 deliberação da régua F1–F4 → F5.2 política de passagens compartilhadas e testemunhos → F5.3 revisão cruzada de C1, C2 e D → F5.4 pendências documentais do lote 1 → F5.5 planejamento do lote 2 → F5.6 execução do lote 2. **Os lotes de 140 relações não começam antes de F5.1.**

**Resolvidos em 2026-12-07, segunda rodada:** PEN-N-07 (critério de F1 — COR-18), PEN-N-20 (separação das escalas — COR-19) e PEN-N-12 (política de figuras fundadoras e de culto — minuta `politica-figuras-fundadoras-e-de-culto.md`, aguardando deliberação). PEN-N-08 foi resolvido **em parte** por COR-17: o defeito de redação está corrigido, e o que restou dele virou PEN-N-24.

**Terceira rodada, pelo parecer consolidado:** PEN-N-11 (regra de passagem compartilhada decidida; **redação concluída e vigente** desde 2026-12-07, protocolo §4.1), PEN-N-13 (nenhum dos seis cadastrado), PEN-N-15-A (mantidos cinco lotes), PEN-N-21 (distinção aceita; teste pendente de execução) e PEN-N-19 (decidido não alterar o catálogo agora; a investigação segue aberta). **PEN-N-07 tem proposta formal em `fase-5/proposta-regua-f1-f4.md`, aguardando deliberação** — a alteração já está na branch por COR-18, e a proposta traz a evidência e o caminho de reversão.

Os itens PEN-N-20 a PEN-N-23 vêm da contestação independente da Frente A, que já ocorreu. Os nove achados da Frente A sobreviveram no núcleo; o que a contestação derrubou está em `registro-correcoes.md` §4 e em `registro-divergencias.md`.

As partes **não** resolvidas de DH-T-03 e DH-T-04 seguem abertas: o corpus explícito que substituiria a rubrica W12, nas onze relações, e a contagem dupla de W07 com W08, nas dez relações. Ambas tocam `thinker-virtues.json` e por isso ficaram fora do escopo daquelas decisões.

## 1. Achados da Fase 4 (novos)

### PEN-N-01 — DH-T-05 e DH-T-12 estão em produção sem registro de decisão (P1)

**Questão.** As duas correções foram implementadas e publicadas (PRs #4 e #5, mescladas em 25/11/2026), mas `historico-decisoes.md` não tem DEC-CUR correspondente. A DH-T-05 era o único achado P0 da auditoria, e a DH-T-12 mudou texto exibido ao usuário.

**Evidência (corrigida em 2026-12-07 após contestação — COR-16).** Medido arquivo por arquivo: **DH-T-12** aparece em `src/features/council/acaoPerfil.ts`, `src/features/council/rotulos.ts`, `tests/e2e/conselho-biblioteca.spec.ts`, `tests/unit/conselho-rotulos.test.ts` e `ADR-CUR-04`. **DH-T-05** aparece em `tests/unit/curadoria-conselho.test.ts` e `tests/unit/support/inventario-relacoes.ts`, e **zero vezes em `ADR-CUR-04`** — a redação anterior deste campo juntava as duas situações indevidamente. Nenhuma das duas aparece na tabela de decisões registradas de `historico-decisoes.md`, em nenhuma versão (verificado no histórico do Git).

**Sobre "a única P0".** O `RELATORIO_EXECUTIVO_FASE_3A.md` diz as duas coisas: a linha 44 registra "P0 — erro potencialmente enganoso (**1 confirmado**)", e a linha 79 registra "P0 **3** (todos sobre o mesmo problema, DH-T-05)". São três itens de matriz sobre um único achado. A forma exata é: **um único achado P0 confirmado, contado como três itens**. Dizer "a única P0" sem essa qualificação não bate com um dos dois números da própria fonte.

**Sobre "viola o critério 14".** O critério de aceite 14 do Documento 14 exige que "documentação e histórico refletem exatamente o implementado". Que a ausência de DEC-CUR configure violação é **INFERÊNCIA** desta auditoria, não leitura literal do critério.

**Impacto.** Rastreabilidade. Quem ler o histórico não encontra a autorização de duas mudanças que estão no ar.

**Alternativas.** (a) Registrar as duas retroativamente, como DEC-CUR-16 e DEC-CUR-17, citando as PRs e a data real da aprovação. (b) Registrar uma única decisão que cubra as duas. (c) Deixar como está.

**Recomendação.** (a). O custo é baixo e fecha o furo. A redação deve dizer que o registro é retroativo e qual foi a data real da aprovação.

### PEN-N-02 — Não existe DEC-CUR-01 (P3)

**Questão.** A numeração das decisões curatoriais começa em DEC-CUR-02. `grep "DEC-CUR-01"` não encontra nada em `docs/`, `src/` ou `tests/`. Existe ADR-CUR-01, que é outra coisa.

**Alternativas.** (a) Registrar uma nota no histórico explicando que a numeração começa em 02 e que não há decisão perdida. (b) Investigar se houve uma DEC-CUR-01 que não foi registrada. (c) Ignorar.

**Recomendação.** (a), depois de confirmar (b) com o responsável. Uma lacuna numerada sem explicação faz o leitor supor que falta um registro.

### PEN-N-03 — W03 (Protágoras) é citada em dez relações e em nenhuma evidência (P2)

**Questão.** As dez relações de Platão citam W02 e W03 juntas. O lote 1 fundamentou nove delas em *A República* e uma no *Banquete*; o *Protágoras* não sustentou nenhuma. A obra fica ligada às relações sem nunca ter sido usada.

**Observação.** Isto **não** é o mesmo problema de W07 com W08: *A República* e o *Protágoras* são obras distintas, e não contagem dupla do mesmo texto. O que falta é fundamentar com o *Protágoras* o que vem dele, sobretudo a unidade das virtudes, ou retirar a obra das relações em que ela não opera.

**Alternativas.** (a) Na revisão de Platão, acrescentar evidência do *Protágoras* onde ele for a fonte própria. (b) Reduzir `workIds` às obras efetivamente usadas, o que altera `thinker-virtues.json`. (c) Registrar a observação e não agir agora.

**Recomendação.** (a) no próximo lote que tocar Platão, e (c) até lá. A alternativa (b) mexe nas relações e precisa de decisão isolada.

### PEN-N-04 — A legenda F1 a F3 aparece sem que exista F4 em uso (P3)

**Questão.** A página do pensador explica F1, F2 e F3. O Documento 14 define quatro níveis, e F4 retira a relação da seleção. Nenhuma evidência está em F4, e por isso a legenda omite o nível.

**Alternativas.** (a) Manter a legenda com três níveis enquanto não houver F4. (b) Explicar os quatro, informando que F4 retira a relação da seleção.

**Recomendação.** (a) por ora. Se algum lote vier a propor F4, a legenda precisa ganhar o quarto nível na mesma decisão.

### PEN-N-05 — Há 57 relações sem nenhuma obra ligada (P2)

**Questão.** De 189 relações, 57 têm `workIds` vazio. Entre elas estão todas as de Sócrates, Musashi, Simone Weil, Feynman, Franklin, Drucker, Dalai Lama e Popper. O lote 1 resolveu as nove de Sócrates descrevendo as obras de Platão por extenso, sem cadastrá-las em `works.json`.

**Questão de fundo.** A evidência deve apontar para obra do catálogo (`obraId`) ou pode descrever por extenso (`obraDescricao`)? O schema aceita as duas. Hoje há dez evidências com obra fora do catálogo.

**Alternativas.** (a) Cadastrar em `works.json` as obras que a revisão for usando, o que aumenta o catálogo de obras e muda sua impressão digital. (b) Manter a descrição por extenso nas evidências e deixar `works.json` como o recorte dos Documentos 03 e 04. (c) Decidir caso a caso.

**Recomendação.** (b) enquanto a revisão estiver em curso, porque preserva `works.json` como registro documental do que os documentos oficiais indicaram, e a evidência já carrega a referência completa. Rever ao fim dos lotes.

### PEN-N-06 — Wikipédia como fonte de apoio (P2) — **DECIDIDA em 2026-12-07**

**Questão.** O protocolo §5 não previa Wikipédia na hierarquia de fontes, e boa parte das 140 relações restantes não tem fonte oficial ou acadêmica aberta.

**Decisão do responsável pelo produto.** Wikipédia entra na hierarquia como **fonte secundária de apoio**, no fim da ordem de preferência, com estes limites: teto **F2**; não sustenta F1; não substitui o texto primário para localizar trecho; citação obrigatória com link permanente `?oldid=`, edição de língua e data de acesso; não serve para datar, paginar, atribuir tradução nem nomear edição crítica.

**Aplicado em.** `protocolo-curadoria.md` §5 e nos agentes `bibliographic-researcher`, `historical-scholar`, `comparative-traditions-scholar` e `diversity-auditor`.

**Falta.** Número de DEC no `historico-decisoes.md` e registro no ADR-CUR-04, que só podem ser feitos quando este trabalho for publicado.

### PEN-N-07 — O critério de F1 está escrito de duas formas incompatíveis (P1)

**Questão.** O Documento 14, §9.1, define F1 como a obra que "trata explicitamente do **conceito ou virtude**". O `protocolo-curadoria.md` §3, escrito nesta fase, diz "trata explicitamente da **disposição**". Não é a mesma exigência: pelo primeiro critério, uma obra que discute o conceito basta; pelo segundo, é preciso que trate de uma *hexis*, de um estado de caráter.

**Evidência.** A revisão independente do lote 1 mediu o efeito: com o critério do Documento 14, `EV-V10-aristoteles` e `EV-V27-aristoteles` são F1; com o do protocolo, são F2. A maioria das divergências de nível daquela revisão decorre desta ambiguidade, e não de erro de leitura.

**Alternativas.** (a) O protocolo cede e volta a "conceito ou virtude", o que mantém os 23 F1 do lote 1 e é mais permissivo. (b) O Documento 14 é emendado para "disposição", o que exige rebaixar evidências já publicadas e alterar documento oficial — vedado sem autorização. (c) Manter os dois e declarar F1 como faixa, o que é a pior opção, porque torna o nível incomparável entre lotes.

**Impacto.** Bloqueia o lote 2: sem isso, dois lotes usam réguas diferentes.

**Recomendação.** (a). O Documento 14 é a norma, o protocolo é derivado dele, e um documento derivado não deve endurecer a norma sem decisão.

### PEN-N-08 — Revisão independente propõe rebaixar 9 evidências do lote 1, promover 1 e corrigir 12 (P1)

**Questão.** O lote 1 está em produção. A revisão independente não encontrou nenhuma citação inexistente nem nenhum livro ou capítulo errado — os 49 trechos existem literalmente e as 30 referências da Ética conferem uma a uma — mas encontrou erros de contexto, três deles graves.

**O mais grave.** `EV-V40-aristoteles` cita "who keeps faith in his agreements" (EN IV.7) como apoio de V40 Compromisso. No texto, a oração está dentro de uma **negação**: "We are **not** speaking of the man who keeps faith in his agreements… (for this would belong to another virtue)". A frase citada é justamente o que Aristóteles exclui ali. Precisa de reescrita antes de qualquer validação, e está publicado.

**Os outros dois.** `EV-V10-aristoteles` cita a doxografia de EN VII.1, enquanto EN IV.9 diz "Continence too is not virtue, but a mixed sort of state". `EV-V10-platao` cita "master of himself", expressão que Platão chama de "ridícula" antes de reinterpretá-la.

**Alternativas.** (a) Corrigir os 12 defeitos de limite e contexto num lote de correção, e decidir os níveis depois de PEN-N-07. (b) Corrigir só `EV-V40` agora, por ser o único que induz o leitor ao erro, e tratar o resto junto do lote 2. (c) Nada, registrando a divergência.

**Recomendação.** (b) imediatamente e (a) em seguida, porque mexer em nível antes de PEN-N-07 significa mexer duas vezes.

### PEN-N-09 — O teste de localização conferida não barra pendência parcial (P2)

**Questão.** `LOCALIZACAO_PENDENTE = /^\s*(a confirmar|)\s*$/i`, em `src/domain/curadoria.ts`, só reconhece localização vazia ou exatamente "a confirmar". Uma localização como "República IV (Stephanus a confirmar)" passa como conferida e **não** bloqueia F1.

**Observação.** Nenhuma evidência do lote 1 usa essa forma hoje; o defeito é de gate, não um erro em produção. Mas a revisão propõe exatamente esse formato para as 19 de Platão e Sócrates, o que ativaria a falha.

**Alternativas.** (a) Endurecer a expressão para reconhecer "a confirmar" em qualquer posição. (b) Criar campo próprio de pendência, fora da string de localização, e manter a expressão. (c) Nada.

**Recomendação.** (b). Pendência dentro de texto livre é frágil por construção. Altera schema: decisão humana.

### PEN-N-10 — Teto de nível para relação apoiada em testemunho único (P2) — **DECIDIDA em 2026-12-07**

**Questão.** Oito das nove evidências de Sócrates usam um único testemunho, Platão. A relação é, na prática, personagem-de-Platão–virtude, e o limite registrado hoje resolve a autoria sem tocar no problema socrático: não diz que a Apologia é obra literária de defesa, nem menciona a divergência de Xenofonte e Aristófanes que o próprio ADR-CUR-04 já registra.

**Proposta da revisão.** Teto F2 para relação apoiada em testemunho único, com F1 reservado a corroboração independente conferida. Cairiam `EV-V02-socrates`, `EV-V33-socrates` e `EV-V36-socrates`.

**Impacto.** Atinge também Confúcio (18 relações) e Lao-Tsé (3) nos lotes seguintes, onde o problema é o mesmo.

**Recomendação.** Adotar, porque é regra geral e não ajuste caso a caso. Depende de PEN-N-07.

#### Estado: **DECIDIDA em 2026-12-07.** Aprovada integralmente e em vigor no protocolo

O responsável recusou o teto F2 universal antes de uma decisão explícita sobre o significado de F1. `fase-5/politica-passagens-compartilhadas-e-testemunhos.md` §6 propõe resolver a questão **sem teto**: a escala F1–F4 mede o que a obra sustenta, não o que a pessoa histórica possuía. A primeira pergunta tem nível; a segunda é declarada em `limites`, com rótulo epistemológico. Nenhuma das três evidências citadas acima cairia.

Escopo medido: **57 de 189 relações** têm autoria ou transmissão mediada — `socrates` 9, `confucio` 18, `epicteto` 4, `lao-tse` 3 e 23 de corpus ou escola. As quatro categorias exigem declarações diferentes, e **Lao-Tsé não é caso de testemunho**: ali a questão é a historicidade da figura e a atribuição do corpus, não quem registrou a fala.

Constatado: as **9 de 9** evidências de Sócrates já declaram a mediação em `limites`. Confucio, Epicteto e Lao-Tsé não têm **nenhuma** evidência cadastrada, logo a regra é prospectiva para eles.

**Decisão.** Aprovada integralmente. Em vigor no `protocolo-curadoria.md` v1.2, §4.2 (COR-25): **não há teto de nível por mediação**; F1–F4 mede o que a obra sustenta, a pergunta histórica é declarada em `limites` com rótulo de §6, e a relação pensador–virtude passa a ter convenção de leitura declarada. As três evidências que a revisão propunha rebaixar — `EV-V02-socrates`, `EV-V33-socrates`, `EV-V36-socrates` — **permanecem como estão**, e nenhum dado foi alterado.

**Não depende mais de PEN-N-07.** O critério de F1 usado na decisão é o que já está vigente no protocolo §3 por COR-18. PEN-N-07 segue aberta quanto ao procedimento de três perguntas e ao saldo de F5.1, que continua não aplicado.

### PEN-N-11 — Uma mesma frase sustentando duas ou três virtudes (P2) — **DECIDIDA em 2026-12-07**

**Questão.** O protocolo §3 proíbe que uma obra fundamente cada virtude do autor. O lote 1 faz isso no nível da frase, em seis casos medidos: EN IV.7 numa única oração sustenta V35 (F1) e V19 (F2), e o mesmo capítulo ainda V40; EN III.3 sustenta V42, V15 e V41; República IV 430e–431b sustenta **dois F1** (V06 e V10); Apologia 21d sustenta V33 e V44 a 48 caracteres de distância; Apologia 38a sustenta V03 e V05 na mesma oração; Apologia 29d sustenta V02 e V36 no mesmo período.

**Agravante.** Em quatro desses casos o pensador é `priority` 1 nas duas virtudes, de modo que a mesma frase sustenta duas vozes de primeira linha.

**Alternativas.** (a) Permitir, exigindo que o limite de cada evidência diga que a passagem é compartilhada. (b) Exigir passagem distinta por virtude, o que obriga a relocalizar. (c) Permitir no mesmo capítulo, proibir na mesma oração.

**Recomendação.** (c), com a declaração de (a) como obrigatória. Precede o lote 2.

#### Estado: **DECIDIDA em 2026-12-07.** Aprovada integralmente e em vigor no protocolo

O responsável rejeitou a proibição absoluta e decidiu cinco pontos, porque uma passagem pode sustentar duas virtudes de maneira explícita e independente. `fase-5/politica-passagens-compartilhadas-e-testemunhos.md` §2 e §3 redigem a regra e propõem o critério verificável que faltava.

**A medição desta ficha estava subestimada.** "Seis casos" era o número do parecer. A medição completa, por posição em caracteres, com os 49 de 49 trechos localizados, encontrou **18 pares envolvendo 27 das 49 evidências**: 3 na mesma frase, 7 adjacentes (abaixo de 700 caracteres), 8 na mesma região (700 a 3 000). **5 pares com dois F1.** Script versionado em `fase-5/medir-passagens.mjs`.

Duas correções ao que esta ficha e o parecer registravam: o agravante são **4 pares** com prioridade 1 nas duas relações, não quatro casos entre os seis — `EV-V33/V44-socrates`, `EV-V02/V36-socrates`, `EV-V06/V10-platao` e `EV-V38/V39-aristoteles`. E a distância de "48 caracteres" entre `EV-V33-socrates` e `EV-V44-socrates` vem de medição preliminar com outra convenção de recorte; pelo script a distância é **2**. As duas medidas descrevem a mesma frase.

A proposta aproxima-se da alternativa (c) sem adotá-la literalmente: em vez de "mesmo capítulo sim, mesma oração não", três faixas por distância medida, com a declaração de (a) obrigatória em todas. A proibição recai só sobre **contagem** — a mesma frase vale como uma fonte, não duas —, nunca sobre a existência do par.

Os três limiares (60, 700 e 3 000 caracteres) são convenções escolhidas para separar os casos medidos, e estão declarados como tais.

**Decisão.** Aprovada integralmente. Em vigor no `protocolo-curadoria.md` v1.2, §4.1 (COR-24): as cinco regras, as três faixas por distância medida e o formato de declaração no campo `limites`. Nenhuma das três alternativas originais foi adotada literalmente — (b) exigiria relocalizar e foi descartada; a solução aproxima-se de (c) com a declaração de (a) obrigatória em todas as faixas, mas por distância medida, não por fronteira de capítulo. Os 18 pares **permanecem como estão**: nenhum nível, prioridade ou status foi alterado.

**Verificação em código recusada** pelo responsável na mesma decisão. A regra é documental e depende de revisão humana: uma evidência que não declare a passagem compartilhada passa pelos testes sem alarme.

### PEN-N-12 — Política editorial sobre fundadores e figuras objeto de culto (P1)

**Questão.** O Documento 14 não tem política sobre fundadores de religião nem sobre figuras objeto de culto. Os seis nomes propostos (Buda, Krishna, Jesus de Nazaré, Ganesha, Shiva, Lobsang Rampa) caem nessa ausência, e `TipoParticipacao` tem exatamente cinco valores, **nenhum** deles para divindade ou objeto de culto.

**Achado estrutural.** O acervo já resolve "pessoa sem corpus próprio" dentro de `pensador-individual`, com `nota` obrigatória — Sócrates, Confúcio, Lao-Tsé, Epicteto. Nenhum desses quatro precedentes é objeto de culto. A lacuna real não é falta de corpus: é "objeto de culto em tradição viva".

**Invariante técnico.** `papelDoTipo`, em `src/domain/curadoria.ts:266-270`, decide o papel na seleção. Tipo novo mapeado para `contextual_corpus` preserva os snapshots e as 79 entradas; mapeado para `individual_voice` muda a seleção e exigiria regravar snapshot, o que o protocolo §10 veda sem autorização expressa.

**Alternativas.** (a) Escrever a política antes de qualquer cadastro, valendo para os três casos de culto de uma vez. (b) Decidir caso a caso. (c) Não cadastrar nenhum e declarar a lacuna.

**Recomendação.** (a). Decisão caso a caso sobre figura religiosa produz incoerência visível na interface.

### PEN-N-13 — Os seis nomes propostos: parecer das frentes C1 e C2 (P2)

**Questão.** O que fazer com cada um dos seis nomes. Resumo dos pareceres, ainda sem contestação independente:

| Nome | Natureza | Cabe num dos cinco tipos? | Recomendação do parecer |
|---|---|---|---|
| Buda | pessoa histórica sem corpus próprio, com camada hagiográfica e devocional | tecnicamente sim, normativamente não (protocolo §7) | não cadastrar agora; priorizar os candidatos `santideva` e `thich-nhat-hanh`, que têm corpus autoral |
| Krishna | divindade e personagem de épico | **não** | não cadastrar; no máximo nota de dados em `corpus-bhagavad-gita` |
| Jesus de Nazaré | figura religiosa histórica com camada teológica | não, sem decisão prévia de schema | não cadastrar pessoa; revisar primeiro V29, V45 e V47, que já existem em `tradicoes-cristas` sem obra ligada |
| Ganesha | divindade, não pessoa | **não** | nenhuma virtude sustentável; ver abaixo |
| Shiva | divindade e, no śaivismo da Caxemira, consciência absoluta | **não** | `tradicao-corpus` "Śaivismos" e o candidato Abhinavagupta |
| Lobsang Rampa | autor contemporâneo (Cyril Henry Hoskin) com alegação tibetana refutada | não como voz | advertência de fonte em `tradicao-budismos`; qualquer relação seria F4 |

**Três achados que pesam.** (1) O Gītā já tem quatro loci no produto, e `src/domain/gita.ts` define `TITULO_ENSINAMENTOS = 'Ensinamentos de Krishna'` com a rota `/gita/ensinamentos`: um cadastro seria o quinto locus e o primeiro a personificá-lo. (2) O episódio de Gaṇeśa como escriba do Mahābhārata está **excluído da edição crítica** (Sukthankar, *Prolegomena*, Apêndice I nº 1), e o verbete de Courtright não menciona sabedoria nem aprendizado — verificação negativa, de modo que V02 e V03 seriam atribuição devocional. (3) Sobre Lobsang Rampa, quatro especialistas nomeados (Bharati, Richardson, Pallis, Harrer) rejeitaram o manuscrito antes da publicação, e Penicka registra que "Hoskin himself could not read any Tibetan".

**Recomendação.** Decidir PEN-N-12 primeiro. Nenhum dos seis deve ser cadastrado antes disso.

### PEN-N-14 — Fonte com paginação canônica para relocalizar 19 evidências (P2)

**Questão.** Medido: nenhum dos arquivos usados no lote 1 traz paginação Stephanus, e `nicomachaen.txt` não traz nenhuma referência Bekker. Para as 30 de Aristóteles a fonte **não permite** indicar Bekker. Derivar Stephanus a partir de Jowett seria inventar paginação, o que o protocolo §5 veda.

**Caminho proposto.** (i) Agora, trocar os rótulos vagos por localizador verificável nesta fonte — a âncora `<A NAME="n">` do próprio arquivo (867 na Apologia, 1132 no Banquete, 1361 no Mênon) mais trecho literal estendido; para a República, livro mais trecho estendido, porque não tem âncoras. (ii) Registrar a pendência em campo próprio (ver PEN-N-09). (iii) Depois, relocalizar as 19 contra uma fonte que **imprima** Stephanus, nomeada em `edicao`.

**Pendência.** Qual fonte. Nenhuma foi aberta nesta fase, e por isso nenhuma é indicada aqui.

### PEN-N-15 — Quantos lotes faltam, e o escopo de `tradicao-hinduismo` (P3)

**Questão A.** A DEC-CUR-15 planejou **cinco** lotes, logo quatro restantes. A revisão independente propôs um agrupamento em três, por perfil de especialista e família de línguas-fonte, que não é compatível com o plano aprovado — move Tomás de Aquino para junto dos estoicos latinos e junta Lao-Tsé, Gītā e Dalai Lama aos orientais. Quem aprovou a DEC-CUR-15 decide se mantém cinco ou adota a nova divisão. Se mantiver, o parecer recomenda de todo modo separar as 20 relações de perspectiva científico-profissional num lote próprio, porque é o único bloco homogêneo quanto ao risco de anacronismo.

**Questão B.** O escopo registrado de `tradicao-hinduismo` é "Bhagavad Gita, Vedānta, Yoga e Bhakti", que **não cobre** śaivismo, Purāṇas nem Āgamas. Se o acervo quiser perspectiva śaiva, falta recorte, não falta nome.


### PEN-N-24 — `EV-V40-aristoteles` deve ser rebaixada a F4? (P2)

**Por que a pergunta existe agora.** COR-17 corrigiu a redação da evidência e, ao fazê-lo, produziu a conferência que faltava: medido nesta edição, **Aristóteles não nomeia a virtude do compromisso em nenhum ponto da Ética**. A única passagem que menciona cumprir acordos é EN IV.7, e ali ele o **exclui** da veracidade, remetendo-o ao domínio da justiça sem nomear a virtude.

**Por que não foi aplicado.** F4 retira a relação da seleção do Conselho (`relacaoUtilizavel`, em `src/domain/curadoria.ts:351-353`), e o protocolo §3 exige decisão humana para isso. A autorização desta rodada cobriu a correção da evidência, não a mudança de nível.

**Impacto da relação, medido.** `TV-V40-aristoteles` tem `priority: 3` — é terceira referência de V40, não primeira. O efeito de retirá-la é menor do que seria em V39, V41 ou V47-platao, onde a relação em F3 é a **primeira** referência.

**Alternativas.** (a) Manter F3, com os limites corrigidos declarando que a passagem é remissão e não fundamento — é o estado atual. (b) Rebaixar a F4, retirando a relação da seleção, e registrar que V40 perde a terceira referência. (c) Conferir o livro V antes de decidir: se houver passagem que trate o compromisso como matéria de justiça com disposição nomeada, a evidência é relocalizada e sobe; se não houver, (b) fica mais forte.

**Recomendação.** (c) antes de (b). Rebaixar sem ter conferido o livro V seria decidir por ausência de busca, e a própria contestação mostrou que afirmação de inexistência é o tipo de erro mais fácil de cometer. O livro V está na mesma fonte já baixada, de modo que o custo é baixo — mas é trabalho do lote 2, não desta rodada.

### PEN-N-16 — Dois dos cinco tipos de participação e um dos cinco universos não têm nenhum habilitado (P2)

**Medido.** `escola-corrente`: 0 habilitados (2 registros, ambos `council: false`). `voz-literaria-artistica`: 0 habilitados — a única entrada do acervo é Leonardo da Vinci, `council: false`. Universo principal `literatura-artes`: 0 de 26 habilitados, 0 de 14 tradições. O Documento 14 dedica a §11 inteira a literatura e artes e o acervo não tem nenhuma entrada estruturada ali, nem voz nem corpus.

**Consequência já registrada pela própria equipe.** O ADR-CUR-03 mostra a restrição de universo relaxada em 47 de 71 entradas (v2) e 48 de 71 (v2.1). A auditoria mede a causa: em 32 das 48 virtudes (66,7%) a pluralidade de universos que a DEC-CUR-07 pede é **impossível por falta de dado**, não por decisão do motor. Apenas 16 virtudes têm voz fora de `filosofia-etica`, e essas 16 são atendidas por 8 pessoas.

**Alternativas.** (a) Tratar a lacuna de `literatura-artes` como próximo trabalho de curadoria: há 4 candidatos já registrados que a fecham (Tiruvalluvar, Rumi, Morrison, Lispector). (b) Apenas declarar. (c) Nada.

**Aviso que a auditoria obriga a registrar.** Iris Murdoch e Rabindranath Tagore têm `literatura-artes` como **segundo** universo, e a DEC-CUR-06 manda ler só o primeiro. Reordenar os universos deles para que a lacuna pareça fechada mudaria a entrada da regra de diversidade, a seleção e os snapshots: seria falsificação, e a auditoria explicitamente **não** a propõe.

**Recomendação.** (a).

### PEN-N-17 — A tradição judaica tem 0 de 26 já hoje, e 6 das 14 tradições não têm vínculo nenhum (P2)

**Divergência com a Fase 3A, para pior.** A Fase 3A registrou que a tradição judaica ficaria sem habilitado "se Edith Stein saísse do recorte". Medido nos dados: **nenhum** habilitado está ligado à tradição judaica, Edith Stein incluída — o campo `tradition` dela é "Fenomenologia", e `tradicao-judaismo` tem `autoresRelacionados: []` e `registrosNoCatalogo: []`. A lacuna é atual, não hipotética. Origem familiar de pessoas não é representação de tradição.

**Também medido.** Seis tradições com os dois campos de vínculo vazios: `tradicao-judaismo`, `tradicao-islamismos`, `tradicao-daoismos`, `tradicao-filosofias-africanas`, `tradicao-pensamentos-indigenas`, `tradicao-filosofias-latino-americanas`. Nenhum dos 28 candidatos é `tradicao-corpus` ou `escola-corrente`: a camada de tradições não tem candidato algum.

**Correção pontual que os próprios dados sustentam.** Dois vínculos faltam e são verificáveis no repositório: `lao-tse` em `tradicao-daoismos`, e `confucio` em `registrosNoCatalogo` de `tradicao-confucionismos`. Proposta como decisão humana isolada, não aplicada.

**Recomendação.** Aprovar as duas correções de vínculo em separado e declarar as demais lacunas.

### PEN-N-18 — Dez nomes novos propostos para lacunas que os 28 candidatos não cobrem (P3)

**Lacunas que os 28 não cobrem, medidas.** África fora de Gana e fora da filosofia acadêmica; **nenhuma mulher africana, do mundo islâmico, do sul ou do leste da Ásia, ou indígena** (das 6 candidatas, 5 são do Atlântico Norte e 1 é brasileira); Idade Média com voz feminina; África antes do século XX; povos indígenas com corpus anterior ao século XX; leste asiático em `literatura-artes`; ética do cuidado além de Gilligan; século XIX (1 de 26 habilitados).

**Os dez nomes propostos**, cada um com corpus identificável, fonte e virtudes pertinentes pela definição do catálogo: Shaaban Robert (África oriental, suaíli, `literatura-artes`, com entrada própria na SEP sobre a ética da virtude dele); Marguerite Porete; Hildegarda de Bingen; Felipe Guaman Poma de Ayala (voz indígena andina com corpus histórico, não contemporânea); Nel Noddings (fecha a `tradicao-etica-do-cuidado`); Mogobe B. Ramose (África austral, Ubuntu por quem pertence a ela); Murasaki Shikibu (fecha quatro lacunas de uma vez); Zera Yacob (autoria **CONTESTADA** desde 1920); Sor Juana Inés de la Cruz; Chinua Achebe.

**Um nome recomendado para NÃO incluir.** Rābiʿa al-ʿAdawiyya fecharia quatro lacunas de uma vez, mas a SEP ("Medieval Philosophy", §2.9) registra que **não há poemas atribuíveis com segurança a ela**: o que circula chega por hagiografia posterior. Incluí-la obrigaria a citar como dela passagens que a academia não lhe atribui.

**Fragilidade adicional medida.** Três virtudes têm **uma só voz** no acervo inteiro: V11 Equanimidade (Dalai Lama), V28 Gratidão (Sêneca), V46 Fé (Tomás de Aquino). Suspender ou classificar F4 uma dessas relações deixaria a virtude sem voz.

**Recomendação.** Nenhum cadastro agora. Decidir primeiro se a fila de trabalho parte dos 28 candidatos já registrados ou admite nomes novos.

### PEN-N-19 — O catálogo de 48 virtudes não tem "Cuidado" nem virtude de interdependência ou relação com a natureza (P3)

**Medido.** Nenhuma das 48 virtudes trata de cuidado, de interdependência ou de responsabilidade ecológica. V21 Responsabilidade, V31 Fraternidade e V32 Respeito são as mais próximas, por definição.

**Por que importa.** É a razão pela qual Carol Gilligan, Ailton Krenak e Davi Kopenawa — três nomes que fechariam lacunas grandes, inclusive as duas ausências totais de povos indígenas e América Latina — são justamente os que pior se encaixam no catálogo. No caso de Krenak há agravante: em *Ideias para adiar o fim do mundo* ele **critica** a noção de humanidade compartilhada que fundamenta V31, de modo que forçar o encaixe distorceria o autor.

**Alternativas.** (a) Declarar como limitação conhecida do catálogo v1 e não habilitar esses nomes apoiado em relação fraca. (b) Alterar o catálogo, o que atinge `virtues.json`, as 189 relações, as famílias, as dimensões e os snapshots. (c) Habilitar e aceitar F3 por ponte interpretativa.

**Recomendação.** (a). Alterar o catálogo está fora do escopo da curadoria e é decisão de outra ordem.


### PEN-N-20 — `nivel` e `tipoRelacao` têm correspondência 1:1 nas 49 evidências (P1)

**Medido, sem nenhuma exceção em 49 evidências:** F1 ↔ `direta` 23; F2 ↔ `conceitual` 18; F3 ↔ `interpretacao-curatorial` 8.

**Por que é problema.** O protocolo §2 lista as duas como escalas distintas que não se confundem: o nível diz **quanto a fonte sustenta**, o tipo diz **que espécie de ligação** é. Uma correspondência perfeita em 49 de 49 significa que, na prática, um campo foi derivado do outro: `tipoRelacao` não carrega informação independente, e "23 em F1" e "23 diretas" são a mesma decisão contada duas vezes. É o padrão que o protocolo proíbe, cometido pelo próprio lote 1.

**Consequência de relatório.** Nenhum número do lote pode citar as duas escalas como se fossem duas medidas concordantes.

**Alternativas.** (a) Declarar que no lote 1 os dois campos são redundantes, e separar as duas escalas de fato a partir do lote 2, aceitando que haverá F1 conceitual e F2 direta. (b) Reavaliar os 49 `tipoRelacao` isoladamente. (c) Suprimir `tipoRelacao` como campo, o que altera schema.

**Recomendação.** (a), junto da decisão de PEN-N-07, porque as duas tratam da mesma confusão de régua. (b) tem custo alto e ganho pequeno enquanto o critério de F1 estiver ambíguo.

### PEN-N-21 — A obra da evidência pode estar fora do `workIds` da relação, e nada verifica isso (P2)

**Medido.** Nenhum teste e nenhuma função de `src/domain/curadoria.ts` verifica se a obra citada na evidência pertence ao `workIds` da relação. Com `obraId` o problema não ocorre hoje: 0 casos. Com `obraDescricao`, ocorre **1 em 49**: `EV-V47-platao` apoia-se em "Platão, O Banquete", obra ausente de `works.json`, enquanto `TV-V47-platao` declara `["W02","W03"]` — a República e o diálogo de Protágoras.

**Observação.** Não é erro de leitura: a passagem citada existe e é do Banquete. É a relação que declara outras obras. O teste do lote 1 verifica que o `obraId` pertence ao **pensador** da relação, não que pertença à **relação**.

**Alternativas.** (a) Criar a verificação e, onde a obra da evidência for pertinente e a da relação não, corrigir o `workIds` da relação — o que toca `thinker-virtues.json`. (b) Criar só a verificação, como aviso, e tratar os casos um a um. (c) Nada.

**Recomendação.** (b) agora e (a) no mesmo lote em que DH-T-03 e DH-T-04 forem resolvidos, porque os três mexem no mesmo arquivo.

### Estado: alternativa (b) implementada em 2026-12-07

`coerenciaObraRelacao` e `incoerenciasObraRelacao`, em `src/domain/curadoria.ts`, classificam a obra de cada evidência frente às `workIds` da relação em cinco situações: `coerente`, `relacao_sem_obra`, `descricao_nao_comparavel`, `fora_da_relacao` e `sem_obra`. **É aviso, não gate:** `problemasDaEvidencia` não consulta a função e nenhuma situação retira relação da seleção. Se tivesse entrado no gate, `EV-V47-platao` passaria a constar como problema e a própria suite exigiria mudar dado que não foi autorizado mudar.

**Distribuição medida nas 49:** 39 `coerente`, 9 `relacao_sem_obra` (as de Sócrates, rota prevista enquanto PEN-N-05 não for decidida), 1 `descricao_nao_comparavel` (`EV-V47-platao`), **0 `fora_da_relacao`**, 0 `sem_obra`.

`tests/unit/curadoria-coerencia-obra.test.ts`, 9 testes, fixa esse estado: divergença dura nova quebra a suite, e a exceção conhecida está nomeada com a pendência que a cobre. Um dos testes prova a deteção com dados fictícios, e a deteção foi verificada também por mutação temporária dos dados reais: trocar `obraId` de `EV-V01-aristoteles` de W01 para W02 faz três testes falharem nomeando a evidência. Dado restaurado e impressão digital reconferida.

**O que segue aberto:** a decisão sobre `EV-V47-platao`. A passagem citada existe e é do Banquete; é a relação que declara W02 e W03. As rotas são cadastrar o Banquete em `works.json`, corrigir o `workIds` da relação, ou manter e declarar — e as duas primeiras tocam arquivos que esta rodada não autorizou alterar.

### PEN-N-22 — Campos que o protocolo §4 chama de mínimos estão ausentes em quase todas as evidências (P2)

**Medido.** `conceito` ausente em **49 de 49**; `limites` ausente em **14 de 49**; `ano` ausente em 49 de 49. São opcionais no schema, de modo que nenhum teste falha: a divergência é entre o protocolo e o dado, não um erro de implementação.

**Alternativas.** (a) Preencher `conceito` nas 49 e exigi-lo a partir do lote 2 — é o campo que nomeia o conceito do autor (phronesis, sophrosyne, enkrateia) e hoje essa informação está diluída na justificativa. (b) Tirar `conceito` da lista de mínimos do protocolo. (c) Nada.

**Recomendação.** (a). O campo `conceito` é justamente o que permite detectar falso cognato, que é o risco principal dos lotes 3 e 4.

### PEN-N-23 — Três erratas e um estado de Git a corrigir fora do acervo (P3)

**(a) `referencias-base.json` tem campo `workId` que não guarda ID de obra.** Os 12 valores são `REF-SOC-01` a `REF-DAL-01`. O nome do campo é enganoso e foi a causa direta de COR-11. Renomear altera schema: decisão humana.

**(b) `check_integridade.py`, o script da Frente A, não é confiável como instrumento.** Ele **aborta** com `TypeError: unhashable type: 'dict'` antes de concluir as próprias contagens, e as 23 "pendências" que imprime são **todas falsos positivos** (`VirtueDistinction.b` aceita `null`; `Vinculo.alvo` é texto livre; `ReferenciaBase.workId` nunca foi ID de obra). A conclusão de integridade referencial limpa sobrevive — a contestação a reverificou por quatro métodos independentes, incluindo sete chaves de referência que o script não cobre, e não achou nenhuma pendência — mas **o script não deve ser reusado sem correção**, e nenhum relatório deve citá-lo como fonte.

**(c) Errata no `RELATORIO_EXECUTIVO_FASE_3A.md`, linha 165.** A instrução é "aceitar nova impressão digital `aa9d6a08`". Está invertido: `aa9d6a08` era a **anterior** e `83f09135` é a atual, como o comentário de `tests/unit/curadoria-conselho.test.ts:60` registra. Seguir a instrução literal teria regravado snapshot para o valor antigo, o que o protocolo §10 proíbe. A implementação usou o valor correto. O relatório está fora do repositório; a errata fica registrada aqui.

**(d) O ramo `main` local está atrasado.** `main` local em `1637ed6` (PR #7), `origin/main` em `7847b60`. Quem conferir por `git log main` concluirá erradamente que COR-05 a COR-10 não foram aplicadas. Além disso, esta branch saiu de `429db6b` e `origin/main` já tem um commit a mais (`7847b60`, SVGs das dimensões, que não toca `src/data/` nem `docs/governanca/`): as medições de dado valem para produção, mas a branch precisará ser atualizada antes de qualquer PR.


## 2. Fila herdada da Fase 3A

A ficha completa de cada item, com alternativas e evidência, está em `C:\Users\danie\Desktop\Nova Acropole\fase3a-relatorios\A6_Pendencias_Decisoes_Humanas.md`, fora do repositório. A tabela abaixo é o índice de acompanhamento.

### Prioridade P1

| ID | Questão | O que exige |
|---|---|---|
| DH-T-07 | Documento 12, §4: Edith Stein no "núcleo judaico". Sem ela, o núcleo tem 0 habilitados | documento oficial |
| DH-T-10 | Os 9 legados `council: false` com sete campos vazios, exibidos como "este integrante" | texto de interface |
| DH-T-11 | Termos centrais dos Documentos 12 e 14 sem virtude correspondente: cuidado, diálogo, dignidade, solidariedade, interdependência, consciência crítica | registro, ou relações |
| DH-T-13 | Vieses de representação do acervo: o que declarar e onde | registro |
| DH-T-14 | Política de citação, apócrifos, coautoria e mediação de autoria | dados, e código como bloqueio |
| DH-T-19 | Não há universo adequado para gestão e estratégia (Drucker, Musashi) | snapshots, se mudar universo principal |
| DH-T-20 | Definição de "voz literária ou artística" no Documento 14, §5 | documento oficial |
| DH-L-01 | Tiruvalluvar: tipo e ordem | dados |
| DH-L-02 | Rumi: universo principal | dados |
| DH-L-08 | Conteúdo mínimo dos 9 legados, se DH-T-10 decidir preencher | dados |
| DH-L-11 | Campo de nota curatorial em `candidatos.json` | schema leve |

### Prioridade P2

| ID | Questão | O que exige |
|---|---|---|
| DH-T-06 | `concepts` lista virtudes do catálogo, não conceitos do autor | dados, ou schema |
| DH-T-08 | Documento 12, PENS-026, "da tradição Gelug" × VIN-DAL-03 "a confirmar" | documento oficial, e dados |
| DH-T-09 | Universo principal × secundário: quais mudanças aceitar | snapshots |
| DH-T-15 | Edições de referência em português, nenhuma conferida | dados |
| DH-T-17 | O cartão da sessão ignora as referências-base | código |
| DH-T-18 | `tradition`, texto livre, usado como chave de complementaridade na seleção | snapshots |
| DH-T-21 | Vínculos tipados pessoa × tradição | schema |
| DH-L-03 | Tagore: universo principal | dados |
| DH-L-04 | Nāgārjuna: ordem dos universos | dados |
| DH-L-05 | Davi Kopenawa: universo principal, sem fonte | dados |
| DH-L-06 | Ailton Krenak | dados |
| DH-L-07 | Universos secundários propostos | dados |
| DH-L-09 | `conflito` de `tradicao-budismos` | dados |
| DH-L-10 | Dussel: "responsabilidade histórica" | dados |

### Prioridade P3

| ID | Questão | O que exige |
|---|---|---|
| DH-T-16 | Perguntas (`question`) que distorcem o autor; convenção de aspas no Documento 12 | snapshots |
| DH-L-12 | Erratas pontuais de documentos oficiais | documento oficial |

### Pontuais de referências (DH-H)

| ID | Registro | Questão |
|---|---|---|
| DH-H-01 | REF-FRA-01 | Franklin: edição e rótulo de consulta |
| DH-H-02 | REF-FEY-01 | Créditos: "as told to Ralph Leighton; edited by Edward Hutchings"; ISBN é da edição de 1997 |
| DH-H-03 | REF-WEI-01 | *Gravity and Grace* é seleção póstuma de Gustave Thibon |
| DH-H-04 | REF-DRU-01, REF-WEI-01 | Metadados editoriais |
| DH-H-05 | musashi | Rótulo de tradição e universo |
| DH-H-06 | nassim-taleb | "Resiliência" × antifragilidade |

## 3. Ordem recomendada

1. **PEN-N-01**, porque é rastreabilidade de algo que já está em produção e custa pouco.
2. **DH-T-14**, porque define a política de citação que todos os lotes seguintes vão aplicar. Decidir depois obriga a revisar o que já foi feito.
3. **DH-T-10 com DH-L-08**, porque os 9 legados exibem campos vazios ao usuário hoje.
4. **DH-T-07**, porque é errata de documento oficial sobre a identidade de uma pessoa, e pede redação cuidadosa.
5. **DH-T-15 e DH-H-01 a 04**, que podem ir num pacote único de notas bibliográficas.
6. Os lotes 2 a 5 da revisão das relações, em paralelo, porque não dependem dos itens acima, com uma exceção: se DH-T-14 mudar a política de citação, o lote 1 pode precisar de revisão.
7. **DH-T-09, DH-T-18 e DH-T-19**, que afetam snapshots e seleção, e por isso devem ser decididos juntos e isolados de outro trabalho.
