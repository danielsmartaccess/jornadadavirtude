# F5.2 — Política de passagens compartilhadas e testemunhos

| Campo | Valor |
|---|---|
| Fase | 5.2 |
| Data | 2026-12-07 |
| Status | **APROVADA** pelo responsável pelo produto em 2026-12-07, integralmente. §3 e §6 entraram em vigor no `protocolo-curadoria.md` v1.2, como §4.1 e §4.2 (COR-24 e COR-25) |
| Decisão que executa | Parecer consolidado da Fase 4: rejeição da regra absoluta sobre passagens compartilhadas, em favor de cinco pontos; recusa de teto F2 universal para testemunho único antes de decisão sobre F1 |
| Base de medição | 49 evidências do lote 1, 189 relações, 42 registros de classificação |
| Não altera | nenhum dado do acervo. Nenhuma evidência, relação, status, nível ou prioridade foi modificado — nem na proposta, nem na aprovação |

---

## 0. O que este documento é e o que não é

> **Aprovada em 2026-12-07.** O responsável pelo produto aprovou as faixas de §3, a regra de §6 e a convenção de leitura da relação, e autorizou a inserção no protocolo, que está feita (`protocolo-curadoria.md` v1.2, §4.1 e §4.2). Recusou verificação em código, que não foi criada. O texto abaixo é preservado como foi submetido, inclusive onde diz "proposta": o registro de §9 diz o que foi decidido.

É a redação formal de duas regras que a Fase 4 deixou decididas em substância e não escritas em protocolo.

Não é uma intervenção nos dados. Nada em `src/data/` foi alterado. As 18 ocorrências de passagem compartilhada medidas em §1 continuam exatamente como estavam; o que se propõe é o que a curadoria deve **declarar** daqui em diante, e o que deve ser corrigido nas evidências existentes quando houver deliberação (F5.4).

Não é um filtro automático. Nenhuma regra aqui retira relação da seleção, nenhuma rebaixa nível, nenhuma depende de código novo. Isso é deliberado: a Fase 4 estabeleceu que F4 e mudança de status alteram o que o Conselho convoca e são decisões humanas isoladas.

---

## PARTE A — PASSAGENS COMPARTILHADAS

## 1. A medição

O parecer da Fase 4 falava de "seis casos". A medição completa encontrou mais.

**Método.** Para cada uma das 49 evidências, extraiu-se o trecho citado entre aspas no campo `localizacao` e localizou-se sua posição em caracteres no texto da fonte usada na pesquisa do lote 1 (Internet Classics Archive, traduções W. D. Ross e Benjamin Jowett), com espaços normalizados e marcação HTML removida. **49 de 49 trechos foram localizados.** Em seguida mediu-se a distância em caracteres entre todo par de evidências que cita a mesma obra. Script reproduzível, versionado junto a este documento: `docs/governanca/curadoria/evolucao/fase-5/medir-passagens.mjs`. Uso: `node medir-passagens.mjs <caminho-do-repositorio> <diretorio-das-fontes>`. As fontes são os arquivos baixados do Internet Classics Archive na pesquisa do lote 1 e não estão no repositório; o script falha de forma explícita se não as encontrar, e lista qualquer trecho que não consiga localizar.

**Resultado: 18 pares, envolvendo 27 das 49 evidências.**

| Par | Obra | Distância | Faixa | Níveis | Prioridades |
|---|---|---|---|---|---|
| `EV-V19-aristoteles` + `EV-V35-aristoteles` | EN IV.7 | 2 | mesma frase | F2 / F1 | 2 / 2 |
| `EV-V33-socrates` + `EV-V44-socrates` | Apologia | 2 | mesma frase | F1 / F2 | **1 / 1** |
| `EV-V03-socrates` + `EV-V05-socrates` | Apologia | 15 | mesma frase | F2 / F2 | 2 / 1 |
| `EV-V23-aristoteles` + `EV-V47-aristoteles` | EN | 75 | adjacente | F3 / F2 | 2 / 2 |
| `EV-V06-aristoteles` + `EV-V34-aristoteles` | EN | 280 | adjacente | F1 / F3 | 2 / 2 |
| `EV-V02-socrates` + `EV-V36-socrates` | Apologia | 300 | adjacente | **F1 / F1** | **1 / 1** |
| `EV-V06-platao` + `EV-V10-platao` | República IV | 349 | adjacente | **F1 / F1** | **1 / 1** |
| `EV-V19-aristoteles` + `EV-V40-aristoteles` | EN IV.7 | 565 | adjacente | F2 / F3 | 2 / 3 |
| `EV-V35-aristoteles` + `EV-V40-aristoteles` | EN IV.7 | 606 | adjacente | F1 / F3 | 2 / 3 |
| `EV-V38-aristoteles` + `EV-V39-aristoteles` | EN | 621 | adjacente | F2 / F3 | **1 / 1** |
| `EV-V15-aristoteles` + `EV-V41-aristoteles` | EN | 1031 | mesma região | F3 / F3 | 2 / 1 |
| `EV-V15-aristoteles` + `EV-V21-aristoteles` | EN | 2075 | mesma região | F3 / F1 | 2 / 2 |
| `EV-V20-socrates` + `EV-V36-socrates` | Apologia | 2121 | mesma região | F2 / F1 | — / 1 |
| `EV-V01-aristoteles` + `EV-V02-aristoteles` | EN | 2451 | mesma região | **F1 / F1** | 1 / 3 |
| `EV-V02-socrates` + `EV-V20-socrates` | Apologia | 2471 | mesma região | F1 / F2 | 1 / — |
| `EV-V02-platao` + `EV-V18-platao` | República | 2613 | mesma região | **F1 / F1** | 2 / 1 |
| `EV-V41-aristoteles` + `EV-V42-aristoteles` | EN | 2802 | mesma região | F3 / F2 | 1 / 3 |
| `EV-V06-platao` + `EV-V12-platao` | República | 2915 | mesma região | **F1 / F1** | 1 / 2 |

Totais verificados: **3 pares na mesma frase, 7 adjacentes, 8 na mesma região. 5 pares com dois F1. 4 pares em que as duas relações são prioridade 1.**

**Por que a prioridade importa.** `priority` não é um rótulo decorativo: `src/domain/council.ts:234-239` converte 1 → peso 1,0; 2 → 0,85; 3 → 0,7; ausente → 0,55. A estrutura é regular e deliberada — cada uma das 48 virtudes tem exatamente uma relação prioridade 1, uma prioridade 2 e uma prioridade 3; as 45 relações restantes têm `priority: null`, que significa "referência não ranqueada", não dado faltando. Verificado: 48 de 48 virtudes com exatamente {1, 2, 3}.

Logo, quando as duas relações de um par são prioridade 1, duas convocações de peso máximo, para virtudes diferentes, repousam sobre a mesma frase. São quatro casos: `EV-V33/V44-socrates`, `EV-V02/V36-socrates`, `EV-V06/V10-platao` e `EV-V38/V39-aristoteles`.

**Correção de um registro anterior deste trabalho.** Em medição preliminar eu havia anotado 5 pares com duas prioridades 1 e tratado `priority: null` em `TV-V20-socrates` como possível defeito. Ambos estavam errados: são 4 pares, e `priority: null` é o valor correto para 45 das 189 relações por construção do catálogo. A medição reproduzível acima é a que vale.

---

## 2. A regra decidida

Decisão do responsável pelo produto na Fase 4, transcrita em substância:

> 1. A passagem compartilhada deve ser declarada.
> 2. Cada relação deve apresentar justificativa própria.
> 3. A justificativa precisa demonstrar qual aspecto textual sustenta aquela virtude.
> 4. A mesma frase não pode ser tratada como duas confirmações independentes.
> 5. O nível F1 deve ser atribuído individualmente, sem benefício automático por repetição.

E o limite explícito da decisão:

> Uma passagem pode sustentar duas virtudes de maneira explícita e independente.

**Não há proibição.** Compartilhar passagem não é defeito. A regra rejeitada foi a absoluta — "uma passagem, uma virtude" —, e ela foi rejeitada porque é falsa como descrição de texto filosófico: uma única sentença de Aristóteles sobre o meio-termo pode nomear veracidade e sinceridade sem que uma seja derivada da outra.

**O que a regra 4 quer dizer na prática.** A regra 5 já trata do nível. A regra 4 trata de outra coisa: de **contagem**. Duas evidências sobre a mesma frase valem como **uma** fonte, não duas, em qualquer afirmação da forma "esta virtude está sustentada por N fontes". E nenhuma das duas pode invocar a outra como reforço na própria justificativa. É regra documental: nenhum código do repositório hoje conta fontes por virtude, e esta política não propõe criar esse contador (ver §9).

---

## 3. Quando duas evidências "compartilham passagem" — proposta de faixas

A regra precisa de um critério verificável, ou "compartilha passagem" fica indecidível: a Ética a Nicômaco tem 467 mil caracteres, e qualquer limiar generoso tornaria compartilhada toda evidência da obra.

Proposta de três faixas, com exigências diferentes:

| Faixa | Critério | Exigências |
|---|---|---|
| **Mesma frase** | trechos sobrepostos ou a ≤ 60 caracteres | regras 1 a 5 integralmente. A regra 4 é vinculante |
| **Adjacente** | 61 a 699 caracteres | regras 1, 2, 3 e 5. A regra 4 só se aplica se o trecho que sustenta cada virtude for o mesmo |
| **Mesma região** | 700 a 3 000 caracteres | regra 1 apenas: declarar. Parágrafos distintos de um mesmo argumento são ordinariamente independentes |
| Acima de 3 000 | — | nada a declarar |

**Os três números são convenções, não constantes derivadas.** Foram escolhidos para separar os casos medidos: 60 caracteres é a ordem de grandeza de uma oração; 700 separa, nas fontes do lote 1, vizinhança imediata de parágrafo distinto; 3 000 é a janela de medição, acima da qual na EN o texto já cruza fronteira de capítulo. Quem quiser outros limiares deve propô-los com medição, não por preferência.

**Onde declarar.** No campo `limites` da evidência, que já existe no schema, é texto livre, e já é usado exatamente para ressalvas desse tipo. Não se propõe campo novo: um campo novo mexe em schema, interface e testes, e §10 do protocolo exige autorização expressa para isso.

Formato sugerido: `Compartilha passagem com <ID> (mesma frase | adjacente | mesma região); o aspecto que sustenta esta virtude é <qual>.`

---

## 4. Exemplos verificados

### 4.1 Caso que a regra aprova — EN IV.7, duas virtudes numa frase

Texto da fonte: *"the man who observes the mean is one who calls a thing by its own name, being truthful both in life and in word, owning to what he has, and neither more nor less."*

| | `EV-V19-aristoteles` | `EV-V35-aristoteles` |
|---|---|---|
| Virtude | V19 Honestidade | V35 Sinceridade |
| Trecho | "being truthful both in life and in word" | "calls a thing by its own name" |
| Nível | F2, conceitual | F1, direta |
| Justificativa | "A veracidade na vida e na palavra é louvada como meio-termo." | "Quem observa o meio-termo diz o que é, sem exagerar nem diminuir o que tem." |
| `limites` | "Trata de como a pessoa se apresenta; fraude em acordos pertence à justiça." | **campo ausente** |

Distância: 2 caracteres — mesma frase.

Avaliação contra as cinco regras: a regra 2 está cumprida (justificativas distintas); a regra 3 está cumprida (cada uma aponta um aspecto diferente — uma a veracidade como meio-termo, outra o nomear exato); a regra 5 está cumprida (níveis atribuídos individualmente, F2 e F1, sem nivelar por cima). **Falha a regra 1**: nenhuma das duas declara que compartilha a frase. E `EV-V35-aristoteles` não tem `limites` — é uma das 14 evidências das 49 sem esse campo.

Este é o caso que mostra por que a proibição absoluta foi rejeitada: as duas virtudes estão explicitamente na frase, com aspectos textuais distintos. O defeito é de declaração, não de curadoria.

### 4.2 Caso que exige a regra 4 — Apologia, duas prioridades 1 na mesma frase

| | `EV-V33-socrates` | `EV-V44-socrates` |
|---|---|---|
| Virtude | V33 Humildade intelectual | V44 Humildade |
| Trecho | "I neither know nor think that I know" | "for he knows nothing, and thinks that he knows" |
| Nível / prioridade | F1, direta / **1** | F2, conceitual / **1** |
| Justificativa | "Sócrates reconhece não saber e não presume saber." | "A vantagem que reivindica é só reconhecer o próprio limite." |

Distância: 2 caracteres. Duas virtudes **próximas** (humildade e humildade intelectual), ambas com peso máximo na seleção, sobre a mesma frase, com justificativas que dizem quase o mesmo.

Aqui a regra 4 tem efeito prático: não se pode afirmar que a humildade de Sócrates está sustentada por duas evidências independentes. É uma. A regra 3 está cumprida de forma fraca — a distinção entre "reconhecer não saber" e "reconhecer o próprio limite" existe, mas é tênue. **Este par é candidato a revisão em F5.4**, não por estar errado, mas porque a declaração exigida pela regra 1 forçaria explicitar uma distinção que hoje está apenas implícita.

### 4.3 Caso de aspectos genuinamente distintos — República IV

Texto: *"the virtue of temperance has more of the nature of harmony and symphony than the preceding… Temperance, I replied, is the ordering or controlling of certain pleasures and desires; this is curiously enough implied in the saying of 'a man being his own master'… There is something ridiculous in the expression 'master of himself'; for the master is also the servant and the servant the master."*

| | `EV-V06-platao` | `EV-V10-platao` |
|---|---|---|
| Virtude | V06 Temperança | V10 Autodomínio |
| Trecho | "temperance has more of the nature of harmony" | "master of himself" |
| Nível / prioridade | F1, direta / 1 | F1, direta / 1 |
| Justificativa | "A temperança é a concordância das partes sobre quem deve governar." | "É senhor de si quem tem a melhor parte da alma governando a pior." |

Distância: 349 caracteres — adjacente.

Aqui a regra 4 **não** se aplica pela proposta de §3: os trechos que sustentam cada virtude são diferentes, e Platão de fato distingue os dois conceitos no mesmo movimento argumentativo — a temperança como harmonia das partes, o autodomínio como governo da melhor sobre a pior. Dois F1 independentes, ambos prioridade 1, sobre parágrafos vizinhos, são legítimos. Falta apenas a declaração da regra 1, e nenhuma das duas evidências tem `limites`.

### 4.4 O caso já corrigido — por contraste

`EV-V35-aristoteles` + `EV-V40-aristoteles`, distância 606, adjacente. `EV-V40` foi corrigida na Fase 4 (COR-17) porque citava uma cláusula em que Aristóteles **nomeia** o cumprimento de acordos apenas para excluí-lo da virtude em causa. O par ilustra o limite da régua F1: proximidade textual não transfere fundamentação. `EV-V35` é F1 sobre a frase do meio-termo; `EV-V40` é F3 a 606 caracteres de distância, e permanece candidata a F4 (PEN-N-24, aberta).

---

## PARTE B — TESTEMUNHOS E ATRIBUIÇÃO

## 5. O escopo medido

Relações cujo pensador tem autoria ou transmissão mediada: **57 de 189.**

| Categoria | Registros | Relações | Nota em `classificacao.json` |
|---|---|---|---|
| Testemunho de terceiros | `socrates` | 9 | "sem corpus autoral próprio conhecido… reconstruído principalmente a partir de testemunhos e representações produzidos por terceiros, com propósitos e perspectivas distintos" |
| Transmissão por discípulos | `confucio` | 18 | "os Analectos (Lunyu) resultam de compilação por discípulos de primeira e segunda geração e de transmissão posterior ao mestre" |
| | `epicteto` | 4 | "registrados por seu discípulo Arriano… há divergência acadêmica sobre a extensão da mediação" |
| Atribuição tradicional + historicidade debatida | `lao-tse` | 3 | "texto de formação compósita. A historicidade de Lao-Tsé e a atribuição do corpus são objeto de debate acadêmico" |
| Corpus ou escola como participante registrado | 7 registros | 23 | `tradicoes-budistas` 11, `estoicismo` 4, `tradicoes-cristas` 3, `tradicoes-humanistas` 2, `tradicoes-religiosas` 1, `tradicoes-contemplativas` 1, `bhagavad-gita` 1 |

As quatro categorias exigem declarações diferentes, e **Lao-Tsé não é um caso de testemunho**: ali a questão não é quem registrou a fala, é se a figura é histórica e se o corpus lhe pertence. Tratá-lo com a mesma fórmula de Sócrates seria erro.

### Aviso contra uma coincidência numérica

Há no acervo outro conjunto de 57 relações: as que não têm obra vinculada (`workIds` vazio). **Os dois conjuntos de 57 não são o mesmo conjunto.** Medido: interseção 20, união 94; 37 relações são de autoria mediada **e têm** obra vinculada; 37 são de autoria direta **e não têm** obra vinculada.

O registro é deliberado. A contestação da Fase 4 apanhou exatamente este tipo de erro na Frente A — dois números iguais tratados como o mesmo fato. Nenhuma regra desta política pode ser construída sobre a identidade dos dois conjuntos.

### O que o lote 1 já pratica

As **9 de 9** evidências de Sócrates já trazem em `limites` a frase "Sócrates não deixou escritos; a fonte é o testemunho de Platão". A política de §6, para Sócrates, codifica prática existente — não introduz exigência nova.

Confucio (18 relações), Epicteto (4) e Lao-Tsé (3) **não têm nenhuma evidência cadastrada**. Para eles a política é inteiramente prospectiva, e incide quando esses lotes forem trabalhados.

---

## 6. A regra proposta: a escala mede o texto, não a pessoa

O responsável recusou um teto F2 universal para testemunho único, e deu a razão:

> Eu não aprovaria um teto F2 universal sem uma decisão explícita sobre o significado de F1.

E separou as duas perguntas que se confundem:

| Pergunta | O que responde |
|---|---|
| O texto atribui determinada disposição a Sócrates? | Sim, se a passagem sustentar |
| O Sócrates histórico possuía exatamente essa disposição? | Exige crítica histórica e testemunhos independentes |

**A proposta é tornar essa separação a regra, em vez de um teto.**

> **F1–F4 mede o que a obra identificada sustenta. Não mede o que a pessoa histórica possuía.**
>
> A primeira pergunta é a que a escala responde, e ela se responde pelo texto: a Apologia é obra de Platão, e o que nela se sustenta explicitamente sustenta F1 pelo critério do Documento 14, §9.1, independentemente de quem fala dentro do diálogo.
>
> A segunda pergunta não tem nível. Ela é **declarada**, com um dos rótulos de §6 do protocolo, no campo `limites`.

Três consequências:

1. **Nenhum teto por mediação.** Uma evidência sobre Sócrates pode ser F1 se a Apologia tratar explicitamente do conceito. Os quatro F1 de Sócrates no lote 1 (`EV-V02`, `EV-V33`, `EV-V36`, e `EV-V44` em F2) permanecem como estão. Isso é coerente com a régua de F5.1, cuja segunda pergunta é "é afirmação do autor da obra?" — e o autor da Apologia é Platão.
2. **Declaração obrigatória da mediação.** Quando o autor da obra não é a figura que a relação nomeia, a evidência deve dizer quem escreveu, quem é retratado, e que o nível se refere ao que o texto sustenta. Fórmula do lote 1, que serve de modelo: *"Sócrates não deixou escritos; a fonte é o testemunho de Platão."*
3. **Convenção de leitura da relação, declarada no protocolo.** Uma relação pensador–virtude significa *"esta virtude está documentada no corpus atribuído a, ou sobre, esta figura"* — não *"esta figura possuía esta virtude"*. É convenção de leitura, não mudança de dado: não altera schema, interface nem seleção.

### Fórmulas por categoria

| Categoria | O que `limites` deve declarar |
|---|---|
| Testemunho de terceiros | quem registrou, que não há escritos da figura, e que os registros têm propósitos e perspectivas distintos |
| Transmissão por discípulos | que o corpus é compilação posterior, por quem, e a divergência acadêmica sobre a extensão da mediação quando houver |
| Atribuição tradicional + historicidade debatida | que a historicidade da figura e a atribuição do corpus são debatidas, com rótulo **CONTESTADO**, e que o texto é de formação compósita |
| Corpus ou escola | nada de atribuição individual: não há indivíduo a quem atribuir. O corpus é o sujeito. O papel já é tratado em código por `papelDoTipo()` como `contextual_corpus`, e esses registros não ocupam vaga (DEC-CUR-02) |

### O que isto não autoriza

Não autoriza apresentar afirmação de fé como fato histórico, nem o contrário. O protocolo, §6, já resolve: afirmação de fé não é confirmada nem refutada pela historiografia; diga o que a fonte sustenta e pare.

Não autoriza, no caso de Lobsang Rampa, apresentar as alegações de experiência e origem tibetanas como fatos comprovados. A distinção entre Cyril Henry Hoskin, autor contemporâneo, e as alegações presentes na obra é anterior a esta política e permanece.

---

## 7. O que esta política resolve

- Dá critério verificável para "compartilha passagem", onde antes havia um número ("seis casos") menor que o real (18 pares, 27 evidências).
- Põe a regra de cinco pontos em texto aplicável, com o efeito prático da regra 4 explicitado como regra de contagem.
- Resolve a tensão do teto F2 sem criar teto: separa a pergunta textual da pergunta histórica, e dá nível só à primeira.
- Codifica, para 57 relações, uma exigência de declaração que 9 evidências já cumprem.
- Usa campo existente (`limites`). Nenhum schema, snapshot, peso ou critério de seleção é tocado.

## 8. O que não resolve

- **Relação com F5.1.** O item 1 de §6 se apoia no critério de F1 que já está vigente no protocolo §3 por COR-18, e por isso não ficou pendente da deliberação de F5.1. O que F5.1 ainda submete é o procedimento de três perguntas e o saldo de 3 rebaixamentos e 1 promoção, **não aplicado**; PEN-N-07 continua aberta. Se o critério do Documento 14 §9.1 vier a ser emendado, a conclusão "Sócrates pode ser F1" precisa ser rediscutida.
- **Nenhum código verifica nada disto, por decisão.** O responsável recusou verificação em código em 2026-12-07. Não há checagem de passagem compartilhada, de declaração de mediação, nem contador de fontes por virtude. As regras de §4.1 e §4.2 do protocolo são documentais e dependem inteiramente de revisão humana — é o custo aceito da decisão, e a consequência prática é que uma evidência que não declare a passagem compartilhada passa pelos 387 testes sem alarme.
- **14 das 49 evidências não têm campo `limites`** — `EV-V17/V18/V21/V22/V35/V36/V48-aristoteles` e `EV-V02/V06/V10/V12/V18/V36/V48-platao`. Onde a declaração da regra 1 for exigida, o campo terá de ser criado. É trabalho de F5.4, com deliberação própria.
- **A medição cobre só o lote 1.** 49 evidências para 189 relações. As 140 relações restantes não têm evidência, logo não têm passagem localizável: o número de pares compartilhados vai crescer quando elas forem trabalhadas.
- **PEN-N-24 continua aberta** (`EV-V40-aristoteles` → F4, pendente de conferência do Livro V). Esta política não a resolve e não propõe F4 automático.
- **Os limiares de 60, 700 e 3 000 caracteres são convenções.** Mudá-los muda a classificação de alguns dos 18 pares — especialmente `EV-V03/V05-socrates`, a 15 caracteres, e `EV-V23/V47-aristoteles`, a 75, que ficam perto da fronteira de 60.
- **A distância em caracteres é medida na tradução inglesa consultada**, não no original grego nem numa edição paginada em português. A falta de fonte canônica de paginação é PEN-N-14, aberta.

## 9. Decisões tomadas pelo responsável (2026-12-07)

| Item | Decisão | Estado |
|---|---|---|
| Faixas de §3 — os três limiares | **aprovadas** | em vigor, protocolo §4.1 (COR-24) |
| Regra de §6 — a escala mede o texto, não a pessoa | **aprovada** | em vigor, protocolo §4.2 (COR-25) |
| Convenção de leitura da relação | **aprovada** | em vigor, protocolo §4.2 |
| Inserção no protocolo | **autorizada** | feita; `protocolo-curadoria.md` passou a v1.2 |
| Verificação em código | **recusada** — "não precisa verificação em código" | **nada foi criado.** As regras são documentais, aplicadas por revisão humana |
| Correção das 14 evidências sem `limites` | não pedida aqui | permanece como trabalho de F5.4, com deliberação própria |

PEN-N-10 e PEN-N-11 ficam **decididas** com esta aprovação.

**O que a aprovação não alcança.** O saldo medido em F5.1 — 3 rebaixamentos, 1 promoção condicionada, 2 limites obrigatórios — **continua não aplicado**, e PEN-N-07 continua aberta. A conclusão do item 1 de §6 não depende dessa deliberação: ela se apoia no critério **já vigente** no protocolo §3, posto lá por COR-18, autorizado em 2026-12-07. O que F5.1 ainda submete é o procedimento de três perguntas e o saldo, não o critério.

## 10. Reversão

Nenhum dado foi alterado, então não há dado a reverter. O que foi aplicado é texto de protocolo: reverter é remover §4.1 e §4.2 de `protocolo-curadoria.md` e voltar a versão para 1.1. Nenhuma evidência, relação, nível, prioridade, peso, snapshot ou critério de seleção fica em estado diferente do de antes, em nenhum dos dois caminhos.
