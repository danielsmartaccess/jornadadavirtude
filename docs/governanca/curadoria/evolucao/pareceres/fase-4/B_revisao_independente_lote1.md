# Revisão independente do lote 1 (DEC-CUR-15) — 49 evidências

| Campo | Valor |
|---|---|
| Papel | `relationship-auditor` + `curation-red-team` (revisão independente, contestatória) |
| Data | 2026-12-07 |
| Repositório | `<raiz do repositório>`, branch `curadoria/fase-4-conselho-de-agentes` |
| Escopo | As 49 evidências de `src/data/curadoria/evidencias.json` (Aristóteles 30, Platão 10, Sócrates 9) |
| Natureza do trabalho | SOMENTE LEITURA. Nenhum arquivo do repositório foi alterado. Nenhum status foi mudado. Nada aqui é validação. |
| Base normativa | `protocolo-curadoria.md` §§1–12 (em especial 2, 3, 4); Documento 14 §9.1–9.3; ADR-CUR-04 / DEC-CUR-15 |
| Textos conferidos | Traduções inglesas de domínio público em `...\scratchpad\fontes-lote1\`: `nicomachaen.txt` (Ross), `republic.txt` (Jowett), `apology.html`, `meno.html`, `symposium.html` (Jowett) |
| Método | Busca literal de cada trecho citado, com normalização de espaços e de aspas tipográficas, sobre o texto corrido; localização do acerto por índice de marcadores `BOOK …` e de capítulos numerados (Ética) e `BOOK …` (República); leitura do contexto de cada acerto relevante |

Nenhuma conclusão do revisor editorial foi preservada por deferência. Cada item foi testado.

---

## 0. Resultado em números

| Resultado | Quantas | IDs |
|---|---|---|
| Nível não contestado e sem objeção adicional | **24** | ver §1.1 |
| Nível não contestado, mas com defeito de limite, de contexto ou de localização a corrigir | **12** | ver §1.2 |
| Rebaixamento proposto (item a item) | **9** | ver §1.3 |
| Subida proposta | **1** | `EV-V03-aristoteles` |
| Rebaixamento proposto por política (teto F2 para Sócrates) — **DECISÃO HUMANA** | **3** | `EV-V02-socrates`, `EV-V33-socrates`, `EV-V36-socrates` |
| Total | **49** | |

**Citações inexistentes: zero.** **Livro/capítulo errado: zero.** FATO DOCUMENTADO: os 49 trechos existem literalmente nos textos indicados, e as 30 referências de livro e capítulo da *Ética a Nicômaco* conferem uma a uma com o índice de marcadores do arquivo. Isso é o ponto forte do lote e deve ser registrado como tal.

Os problemas encontrados não são de existência da citação, e sim de **contexto da citação**, de **passagem compartilhada entre virtudes distintas** e de **nível atribuído acima do que o trecho sustenta**. Três são graves e estão em §2.

Observação de red team sobre a distribuição: das 49, **nenhuma** estava subestimada por mais de um caso, e nove estavam superestimadas. Uma revisão calibrada produziria erro nas duas direções. A assimetria (9 para baixo, 1 para cima) é, ela mesma, INFERÊNCIA de que o processo editorial foi generoso e não adversarial — o que é coerente com o que o próprio ADR declara ("revisão editorial", não especializada), mas significa que o número de F1 do lote (23) não deve ser citado como medida de solidez do acervo.

---

## 1. Classificação das 49

### 1.1 Sem objeção (24) — "não refutadas", não "confirmadas"

Aristóteles (18): `EV-V01`, `EV-V02`, `EV-V06`, `EV-V07`, `EV-V12`, `EV-V14`, `EV-V15`, `EV-V20`, `EV-V23`, `EV-V24`, `EV-V27`, `EV-V34`, `EV-V38`, `EV-V39`, `EV-V41`, `EV-V42`, `EV-V47`, `EV-V48`.
Platão (4): `EV-V02-platao`, `EV-V12-platao`, `EV-V18-platao`, `EV-V36-platao`.
Sócrates (2): `EV-V03-socrates`, `EV-V20-socrates`.

"Sem objeção" aqui significa: trecho conferido por mim no arquivo local, livro/capítulo conferido, nível compatível com os critérios do Documento 14 §9.1 e justificativa que não é mera repetição do campo geral do autor. Não significa que a relação esteja validada, nem que uma edição crítica confirme a passagem, nem que um especialista concorde.

### 1.2 Nível não contestado, com defeito a corrigir (12)

| ID | Defeito | Correção proposta (sem mudar o nível) |
|---|---|---|
| `EV-V40-aristoteles` | **GRAVE**: o trecho é recortado de uma cláusula negativa (§2.1) | Reescrever localização, justificativa e limite, ou reancorar a relação |
| `EV-V09-aristoteles` | Limite insuficiente: o meio-termo é estrutura de *toda* virtude, não uma virtude chamada moderação | Limite: "A doutrina do meio-termo (EN II.6) é a forma de toda virtude de caráter, não uma disposição chamada moderação; Aristóteles não distingue V09 de V06 (sophrosyne), tratada em EN III.10" |
| `EV-V17-aristoteles` | **Campo `limites` ausente**, num caso conceitual com desalinhamento real (bebaiotes = firmeza de caráter ≠ regularidade de prática) | Limite: "EN II.4 arrola a firmeza de caráter como *condição* da ação virtuosa, não como virtude nomeada; a regularidade de práticas que a plataforma define não está no texto" |
| `EV-V18-aristoteles` | `limites` ausente num F1 | Limite: "EN V.1–V.2 distingue justiça geral (legalidade, bem da comunidade) de justiça particular (distributiva e corretiva); a definição da plataforma mistura as duas" |
| `EV-V19-aristoteles` | Partilha a **mesma frase** de `EV-V35-aristoteles` (§2.3) | Limite deve declarar a partilha e a diferença de recorte |
| `EV-V22-aristoteles` | `limites` ausente num F1 | Limite: "A epieikeia de EN V.10 corrige a *lei escrita* por sua generalidade; a aplicação a decisões interpessoais e organizacionais é extensão da plataforma" |
| `EV-V35-aristoteles` | Partilha a **mesma frase** de `EV-V19-aristoteles` (§2.3) | Idem |
| `EV-V06-platao` | O trecho citado (430e) anuncia a analogia da harmonia; a **justificativa** enuncia a tese do acordo entre as partes sobre quem governa, que está adiante no mesmo livro (432a) | Estender a localização para cobrir a frase que a justificativa usa, e declarar a partilha com `EV-V10-platao` |
| `EV-V47-platao` | Limite correto, mas incompleto quanto ao tradutor | Acrescentar: "Jowett atenua o enquadramento erótico e pederástico do *Banquete*; uma tradução moderna o explicita" (INTERPRETAÇÃO ACADÊMICA) |
| `EV-V48-platao` | A frase citada ocorre **duas vezes** no arquivo: uma na Introdução de Jowett (prosa do tradutor), outra no Livro VI | O acerto pretendido está certo; o limite ou a nota de método deve registrar o risco (§4) |
| `EV-V19-socrates` | Limite insuficiente: "ouvireis de mim a verdade inteira" é lugar-comum de proêmio forense, e a recusa da retórica é ela mesma um recurso retórico | Acrescentar: "Topos do proêmio; a afirmação de não ser orador é recurso retórico atribuído a Sócrates por Platão" |
| `EV-V34-socrates` | Limite vago ("doutrina que pode ser de Platão"); ver §5.B | Nomear a reminiscência, a classificação do *Mênon* como transicional e o fato de que, imediatamente antes do trecho, o texto diz "Some things I have said of which I am not altogether confident" |

### 1.3 Rebaixamentos propostos (9), um por linha

| ID | De → para | Motivo em uma linha |
|---|---|---|
| `EV-V10-aristoteles` | F1 → **F2** | O trecho está na lista de *opiniões correntes* de EN VII.1, encerrada por "These, then, are the things that are said", e a própria obra declara em EN IV.9 que "Continence too is not virtue, but a mixed sort of state". |
| `EV-V13-aristoteles` | F2 → **F3** | EN I.10 discute a estabilidade da eudaimonia diante do azar; a frase é observação de passagem, não conceito central ligado a uma disposição de fortaleza (andreia está em V12 e karteria em V14). |
| `EV-V21-aristoteles` | F1 → **F2** | EN III.5 trata de imputabilidade (voluntário, involuntário, louvor e censura), não de uma disposição chamada responsabilidade; F1 exige que a obra trate explicitamente da *disposição*. |
| `EV-V36-aristoteles` | F1 → **F2** | EN I.6 é observação metodológica dentro da crítica à Forma do Bem; não há hexis "amor à verdade" tratada como disposição na obra. |
| `EV-V01-platao` | F2 → **F3** | O trecho (Rep. IV) é a definição da *sabedoria* da cidade ("wise as being good in counsel"); o mesmo livro já ancora V02 em F1 e a justificativa registrada fala de sabedoria, não individualiza V01. |
| `EV-V09-platao` | F2 → **F3** | É o comentário de Sócrates ao mito de Er; "o meio" não é conceito central da *República* e a obra não distingue moderação de sophrosyne. |
| `EV-V10-platao` | F1 → **F2** | Mesma passagem contínua de `EV-V06-platao` (430e–431b), onde Platão trata "senhor de si" como *conteúdo* da sophrosyne; e o fragmento citado é exatamente a expressão que o texto chama de "ridícula" antes de reinterpretá-la. |
| `EV-V05-socrates` | F2 → **F3** | Mesma frase de `EV-V03-socrates` (38a); e na *Apologia* Sócrates examina os outros e recusa rever o próprio curso — "rever posições" é leitura do método, como o próprio limite admite. |
| `EV-V44-socrates` | F2 → **F3** | Mesma frase de `EV-V33-socrates` (21d), e nela Sócrates afirma vantagem comparativa ("I am better off than he is"; "I seem to have slightly the advantage of him"), o contrário literal de "sem se colocar acima dos outros"; se a conferência for considerada contraditória, F4 é possível — **decisão humana**. |

### 1.4 Subida proposta (1)

| ID | De → para | Motivo |
|---|---|---|
| `EV-V03-aristoteles` | F2 → **F1**, condicionado a estender a localização para EN VI.10–11 | EN VI.10 trata explicitamente de uma disposição de julgar, distinta da phronesis: "practical wisdom issues commands, since its end is what ought to be done or not to be done; but understanding only judges". Isso é quase a paráfrase do campo `notConfuse` de V03 em `virtues.json` ("o discernimento identifica e distingue; a prudência utiliza essa compreensão para orientar a decisão"). Com a localização atual (só VI.11, gnome), a evidência fica presa à equidade e colide com V22; estendida a VI.10, a obra trata explicitamente da disposição e o critério de F1 se cumpre. |

### 1.5 Rebaixamento por política (3) — decisão humana

`EV-V02-socrates` (F1), `EV-V33-socrates` (F1), `EV-V36-socrates` (F1). Ver §5.B. Item a item, as três não foram refutadas: o trecho existe, está na seção indicada e sustenta a justificativa. O que proponho é um teto, não um defeito do item.

---

## 2. Erros factuais e defeitos de contexto, com destaque

Nenhuma citação inventada. Nenhuma localização de livro/capítulo errada. Os três casos abaixo são defeitos de **contexto da citação** — a frase existe, mas o que ela faz no texto não é o que a evidência sugere.

### 2.1 `EV-V40-aristoteles` (V40 Compromisso, F3) — o trecho está dentro de uma negação

FATO DOCUMENTADO. A frase de EN IV.7 (Ross) é:

> "We are **not** speaking of the man who keeps faith in his agreements, i.e. in the things that pertain to justice or injustice (**for this would belong to another virtue**), but the man who in the matters in which nothing of this sort is at stake is true both in word and in life because his character is such."

A evidência cita "who keeps faith in his agreements" como apoio de uma virtude de compromisso. No texto, Aristóteles menciona esse homem **apenas para excluí-lo** do que está discutindo, e a "outra virtude" a que ele remete não é nomeada nem desenvolvida ali. A justificativa registrada ("Cumprir acordos é mencionado como matéria da justiça") é compatível com a cláusula, mas o recorte apaga a negação.

Consequência: o nível F3 não muda (já é o piso acima de F4), mas a evidência, como está escrita, **induz o leitor ao erro** e não deve sobreviver à validação. Caminhos: (a) reescrever a localização para a frase inteira, com a negação, e a justificativa para "Aristóteles remete o cumprimento de acordos a outra virtude, que não desenvolve na EN"; (b) reancorar V40 em EN VIII.13 (queixas e acordos nas amizades de utilidade) ou no Livro V — **não conferi** nenhuma dessas duas passagens para esta finalidade e não as proponho como localização pronta; (c) propor F4, que é **decisão humana** e altera a seleção.

### 2.2 `EV-V10-aristoteles` (V10 Autodomínio, F1) — trecho doxográfico, e a obra nega que seja virtude

FATO DOCUMENTADO, duas constatações independentes:

1. O trecho "ready to abide by the result of his calculations" está no inventário de opiniões correntes com que EN VII.1 abre, fechado seis linhas depois por "**These, then, are the things that are said**". Não é a doutrina de Aristóteles, é o material que ele vai examinar.
2. EN IV.9 (mesma tradução, mesmo arquivo) diz: "**Continence too is not virtue, but a mixed sort of state**".

O limite registrado ("Aristóteles distingue continência de virtude plena") está correto mas subdimensionado: não é distinção de grau, é negação de estatuto. Um F1 sobre uma virtude do catálogo ancorado numa disposição que a obra declara não ser virtude é desalinhamento de categoria.

Proposta: F1 → F2; mover a localização para o relato próprio de Aristóteles em EN VII.9 ("the continent man abides by the rule and does not change on either account" — conferido por mim no arquivo); e reescrever o limite citando EN IV.9. Alternativa a avaliar por quem decide: reancorar V10 na harmonia entre apetite e razão do homem temperante (EN III.12) — **não conferi** essa passagem.

### 2.3 Uma frase sustentando duas ou três virtudes — seis casos

O protocolo §3 diz: "Uma obra associada ao autor **não** fundamenta cada virtude dele". O lote 1 respeita isso no nível da obra e o viola no nível da **frase**. Medido por posição no arquivo:

| Passagem | Evidências | Distância | Observação |
|---|---|---|---|
| EN IV.7, uma única frase: "…one who **calls a thing by its own name**, **being truthful both in life and in word**, owning to what he has…" | `EV-V35-aristoteles` (F1) + `EV-V19-aristoteles` (F2) | frases contíguas, linhas 2828 e 2829 | Duas virtudes do catálogo (Sinceridade, Honestidade) recortadas da mesma oração, com níveis diferentes |
| EN IV.7, mesmo capítulo | + `EV-V40-aristoteles` (F3) | 11 linhas adiante | Um capítulo sustenta três relações |
| EN III.3 | `EV-V42` (F2), `EV-V15` (F3), `EV-V41` (F3) | linhas 1554, 1612, 1596 | Três relações num capítulo |
| Rep. IV 430e–431b, passagem contínua | `EV-V06-platao` (F1) + `EV-V10-platao` (F1) | linhas 5594 e 5604/5611 | **Dois F1** numa passagem em que Platão trata "senhor de si" como o próprio conteúdo da sophrosyne. Agravante: V06 e V10 têm **Platão como primeira referência (priority 1) nas duas** |
| *Apologia* 21d, duas orações seguidas | `EV-V33-socrates` (F1) + `EV-V44-socrates` (F2) | 48 caracteres | **Duas humildades do catálogo na mesma frase**, e Sócrates é primeira referência das duas (§5 e §3) |
| *Apologia* 38a, uma única frase | `EV-V03-socrates` (F2) + `EV-V05-socrates` (F2) | 42 caracteres | Duas virtudes (Discernimento, Abertura intelectual) na mesma oração |
| *Apologia* 29d, mesmo período | `EV-V36-socrates` (F1) + `EV-V02-socrates` (F1) | ~350 caracteres | Dois F1 num período |

Recomendação transversal: quando duas evidências partilham frase ou passagem contínua, **no máximo uma** pode ficar em F1, e as duas devem declarar a partilha no campo `limites`. Isso não é regra existente — é proposta de regra, e portanto decisão humana. Ela é o que explica a maior parte dos nove rebaixamentos.

---

## 3. Falsos cognatos verificados, um por um

| Par | Veredicto | Base |
|---|---|---|
| **V01 Prudência × phronesis** | Risco real, mitigado pelo limite existente. A definição de V01 ("avaliar circunstâncias, consequências e alternativas para escolher os meios adequados") cobre a deliberação, mas não o fato de que, em Aristóteles, a phronesis é inseparável da virtude de caráter e da apreensão do fim, não só dos meios (INTERPRETAÇÃO ACADÊMICA, disputa clássica). Agravante de tradução: Ross traduz phronesis por "practical wisdom", de modo que os trechos de V01 e de V02 contêm os dois a palavra "wisdom" — a distinção que o catálogo faz entre V01 e V02 não se lê na tradução usada. | EN VI.5; EN VI.10 |
| **V22 Equidade × epieikeia** | Correspondência boa; é das melhores do lote. Limite faltando: a epieikeia de EN V.10 corrige a **lei escrita**; a plataforma aplica V22 a decisões interpessoais. | EN V.10 |
| **V09 Moderação e V06 Temperança × meio-termo e sophrosyne** | Confusão estrutural, não corrigida. Em Aristóteles o meio-termo é a *forma* de toda virtude de caráter (EN II.6) e a sophrosyne é uma virtude específica dos prazeres corporais (EN III.10); nada no texto distingue V09 de V06 como duas disposições. Em Platão é pior: a mesma passagem (430e–431b) é usada para V06 e para V10, e o trecho de V09 vem do mito final. | EN II.6, III.10; Rep. IV, X |
| **V47 Amor × philia e × eros** | Tratado nos dois casos, com limites honestos, e é o ponto em que o lote acerta mais. Nota de red team: a philia teleia de EN VIII.3 ("wish well to their friends for their sake") corresponde à definição de V47 ("reconhecer o valor do outro e orientar-se para seu bem") **melhor** que o eros aquisitivo do *Banquete* 206a ("love of the everlasting possession of the good") — e, no entanto, Platão é a primeira referência de V47 com F3 e Aristóteles é a segunda com F2. Inversão entre força da evidência e prioridade (§5.D). | EN VIII.3; *Banquete*, discurso de Diotima |
| **V02 Sabedoria × sophia** | Correspondência direta em EN VI.7; o limite registrado já diz que a orientação da ação cabe à phronesis. Sem objeção. | EN VI.7 |
| **V33 e V44 (duas humildades) na Apologia** | **O problema mais sério do lote.** As duas saem da mesma frase de 21d, e a frase afirma superioridade: "…I am better off than he is — for he knows nothing, and thinks that he knows. I neither know nor think that I know. In this latter particular, then, I seem to have slightly the advantage of him." V33 (Humildade intelectual, "reconhecer os limites do próprio conhecimento") é sustentada. V44 (Humildade, "sem se colocar acima dos outros") é **tensionada pelo texto**, não apoiada por ele. O limite atual menciona ironia e missão divina, mas não menciona a afirmação de vantagem. CONTESTADO. | *Apologia* 21d |
| **V10 Autodomínio × enkrateia** | Falso cognato confirmado e documentado: EN IV.9 nega que a continência seja virtude (§2.2). Risco adicional de tradução: Ross usa "continence", que deixa o desencaixe visível; uma tradução que use "self-control" faria a relação *parecer* um F1 direto e esconderia o problema. | EN IV.9, VII.1, VII.9 |

Falso cognato adicional, não pedido mas encontrado: **V13 Fortaleza × andreia/karteria**. O catálogo separa V12 Coragem e V13 Fortaleza; Aristóteles tem andreia (EN III.6–9) e karteria (EN VII.7), e as duas já estão usadas em V12 e V14. V13 ficou com uma frase do Livro I sobre suportar infortúnios, que é o resto depois de as duas disposições nomeadas terem sido alocadas. Daí o rebaixamento proposto.

---

## 4. Localização, referência Bekker e risco do método de busca

**FATO DOCUMENTADO, medido:** `nicomachaen.txt` não contém **nenhuma** referência Bekker (zero ocorrências do padrão de coluna/linha). `republic.txt`, `apology.html`, `meno.html` e `symposium.html` não contêm **nenhuma** paginação Stephanus.

Portanto, para as 30 evidências de Aristóteles, **a fonte usada não permite** indicar a referência Bekker. Não a forneço nem aproximada: §5 do protocolo proíbe inventar paginação, e a correspondência capítulo→Bekker, por mais publicada que seja, não está nesta fonte e não foi conferida por mim. A localização "EN VI.5" é verificável nesta edição e **suficiente** para reencontrar o trecho; o que ela não é é citável no padrão acadêmico. Se a referência Bekker for exigida, ela tem de vir de uma fonte que a imprima, nomeada no campo `edicao`.

**Risco do método de busca textual, encontrado por acidente:** `republic.txt` traz, nas linhas 13 a 584, a "THE INTRODUCTION" — o ensaio do próprio Jowett, não Platão. A frase de `EV-V48-platao` ("spectator of all time and all existence") ocorre **duas vezes** no arquivo: uma na introdução de Jowett (linha 306) e outra no Livro VI (linha 8230). O acerto pretendido é o certo, e a evidência não é refutada; mas o procedimento declarado no ADR ("cada trecho citado foi localizado por busca textual") tem uma superfície de falso positivo de ~570 linhas de prosa do tradutor. Recomendo registrar na nota de método que a conferência exige confirmar que o acerto está no corpo do diálogo. Verifiquei isso para as dez evidências de Platão: todas as demais só têm acerto no corpo.

**Falha técnica do gate, relevante para a recomendação A:** em `src/domain/curadoria.ts`, `LOCALIZACAO_PENDENTE = /^\s*(a confirmar|)\s*$/i` só reconhece como pendente uma localização **vazia** ou **exatamente igual** a "a confirmar". Uma localização como "República IV (Stephanus a confirmar)" passa como conferida e **não** bloqueia F1. Quem decidir a redação precisa saber que o teste não protege contra pendência parcial — a proteção é editorial, não automática.

---

## 5. Questões transversais

### A. Paginação Stephanus para Platão

1. **É necessária?** Para verificabilidade por terceiros, sim no padrão acadêmico, não no padrão operacional. Hoje um terceiro reencontra qualquer um dos 19 trechos de Platão/Sócrates em segundos, por busca literal, na edição nomeada. O que falta é poder conferir a passagem **em outra edição**, que é exatamente o que o Stephanus serve para fazer.
2. **Custo e risco de converter a partir do que temos: proibitivo e inaceitável.** FATO: nenhum dos arquivos traz os números marginais. A paginação Stephanus é a coluna do grego de 1578; o parágrafo de Jowett não corresponde a ela, e Jowett ainda parafraseia e reorganiza. Derivar números destes arquivos seria reconstrução por estimativa, isto é, inventar paginação — vedado pelo protocolo §5. O risco não é de erro de ±1 página: é de registrar um número que nenhuma edição confirma e que depois circula como se tivesse sido conferido.
3. **Caminho honesto, em três passos.** (i) **Agora:** não escrever Stephanus nenhum; trocar o rótulo vago ("Apologia defesa", "Banquete discurso de Diotima") por um localizador que é verificável **nesta** fonte — a âncora sequencial do arquivo do arquivo-fonte (`<A NAME="n">`: 867 na *Apologia*, 1132 no *Banquete*, 1361 no *Mênon*) mais o trecho literal estendido; para a *República*, livro mais trecho estendido, porque o arquivo não tem âncoras. (ii) **Registrar a pendência** num campo próprio, não dentro da string de localização (ver §4: o gate não a detecta). (iii) **Depois:** relocalizar as 19 contra uma fonte que **imprima** Stephanus, nomeando-a em `edicao` e refazendo a conferência trecho por trecho. Não nomeio aqui qual fonte usar: não abri nenhuma nesta sessão, e indicar uma de memória seria o mesmo erro em outra casa.
4. Custo estimado do passo (iii): 19 relocalizações, uma conferência cada. É trabalho de uma sessão, desde que a fonte seja escolhida antes e registrada.

### B. Sócrates: o testemunho de Platão é suficiente?

**Não, como está.** O limite repetido nas nove evidências — "Sócrates não deixou escritos; a fonte é o testemunho de Platão" — resolve o problema da autoria e **não toca** no problema socrático.

O que falta, item por item: (i) que a *Apologia* é um dos diálogos tidos como iniciais e o testemunho mais usado, mas é **obra literária de defesa**, não ata; (ii) que Xenofonte e Aristófanes divergem de Platão, o que o próprio ADR-CUR-04 já registra a partir da SEP e que **nenhuma das nove evidências menciona**; (iii) que oito das nove usam **um único** testemunho, de modo que a relação pensador–virtude é, na prática, uma relação personagem-de-Platão–virtude. O ADR-CUR-04 (DEC-CUR-10) foi mais rigoroso sobre isso do que o lote 1.

Proposta (DECISÃO HUMANA, porque muda nível): **teto F2 para relações de Sócrates apoiadas num único testemunho**, com F1 reservado ao caso de corroboração por testemunho independente conferido. Efeito: `EV-V02-socrates`, `EV-V33-socrates` e `EV-V36-socrates` caem de F1 para F2. Razão de princípio: F1 pede que "a obra identificada trate explicitamente da **disposição**" — e a disposição aqui é a de uma pessoa cuja doutrina é reconstruída. A obra trata explicitamente da disposição **do personagem**. Chamar isso de F1 confunde FATO DOCUMENTADO (o texto diz) com INTERPRETAÇÃO ACADÊMICA (o histórico pensava).

Sobre o **Mênon** (`EV-V34-socrates`, F2): avaliei e **não recomendo mudar o nível**; recomendo mudar o limite. Razão: a crítica em geral classifica o *Mênon* como transicional e a reminiscência como doutrina platônica (INTERPRETAÇÃO ACADÊMICA) — mas o trecho escolhido é justamente o único em que o texto se distancia dela. FATO DOCUMENTADO: imediatamente antes da frase citada, o *Mênon* diz "Some things I have said of which I am not altogether confident. **But** that we shall be better and braver and less helpless if we think that we ought to enquire… that is a theme upon which I am ready to fight". Quem escolheu o trecho escolheu bem e registrou mal. O limite deve passar a dizer: diálogo transicional; a doutrina da reminiscência que precede o trecho é atribuída a Platão pela crítica; o trecho citado é a cláusula em que o texto declara não insistir no resto. Com isso, F2 se sustenta — e cai para F3 se o teto do parágrafo anterior for adotado como "um só testemunho ⇒ teto F2" (o *Mênon* também é só Platão; F2 continua sendo o teto, não o piso, então F2 permanece admissível).

### C. Edições em português: o risco concreto

O produto é em português, as virtudes têm nomes portugueses e **nenhuma edição em português foi conferida**. O risco não é teórico: em quatro pontos a correspondência virtude↔conceito **depende da escolha do tradutor**, e a escolha portuguesa habitual não é a de Ross/Jowett.

1. **sophrosyne.** Ross e Jowett: "temperance" → sustenta V06. Traduções modernas de Platão a vertem por "moderation" → o mesmo trecho passaria a sustentar **V09**, não V06, e o par V06/V09 se inverte.
2. **phronesis.** Ross: "practical wisdom" → aproxima de V02. A tradição portuguesa diz "prudência" → faz o F1 de V01 **parecer mais forte em português do que o trecho inglês mostra**. Risco de o usuário brasileiro ler uma correspondência que a fonte conferida não tem.
3. **enkrateia.** Ross: "continence". Em português, "continência" carrega conotação moral e sexual e não é "autodomínio". Já há falso cognato (§2.2); a tradução portuguesa o agrava.
4. **ho theos na *Apologia*.** Jowett escreve "I shall obey **God** rather than you" e "**God** orders me to fulfil the philosopher's mission" (FATO DOCUMENTADO, conferido). É uma escolha monoteizante e vitoriana. As evidências `EV-V36-socrates` e `EV-V20-socrates` citam trechos de dentro desse argumento da missão divina. Numa plataforma de virtudes em português, isso cristianiza Sócrates sem que ninguém tenha decidido isso.
5. **Jowett no *Banquete*** atenua o enquadramento erótico e pederástico do diálogo, que é o contexto do trecho de `EV-V47-platao`.

O que recomendo registrar: (i) em cada evidência, que o texto conferido é tradução inglesa de domínio público e que **nenhuma edição em português foi conferida** — isso hoje está no ADR, não nas evidências; (ii) uma pendência nominal para as sete evidências cuja correspondência depende do léxico do tradutor (`EV-V01-a`, `EV-V06-a`, `EV-V09-a`, `EV-V10-a`, `EV-V19-a`, `EV-V35-a`, `EV-V06-platao`); (iii) regra de interface: **nunca exibir o trecho em português** a partir destas evidências, porque traduzir de volta do inglês produziria uma citação que nenhuma edição contém — isso seria inventar citação, e o risco de alguém fazê-lo de boa-fé é alto. Não nomeio nenhuma edição brasileira candidata: não abri nenhuma nesta sessão.

### D. As oito em F3

Avaliei as oito. **Sete estão corretamente classificadas como interpretação** e não exigem F4: `EV-V07` (praotes ≠ paciência, declarado), `EV-V15` (escolha deliberada ≠ sustentar no tempo, declarado), `EV-V23` (amizade durável ≠ fidelidade, declarado), `EV-V34-aristoteles` (menção de passagem, declarado), `EV-V39` (qualidade da prática ≠ diligência, declarado), `EV-V41` (princípio das ações ≠ iniciativa, declarado), `EV-V47-platao` (eros ≠ cuidado com a pessoa, declarado). Em todas, o limite registra o desencaixe, que é o que F3 exige.

**Uma é fraca a ponto de exigir atenção humana: `EV-V40-aristoteles`** (§2.1). Não porque a interpretação seja implausível, mas porque o trecho foi recortado de uma negação. F4 é possível e é **decisão humana**; minha recomendação é reescrever antes de considerar F4, porque o defeito é de redação da evidência, não necessariamente da relação.

**Consequência de três delas serem a primeira referência da virtude no Documento 04** — confirmei em `thinker-virtues.json`: V39 (`aristoteles` priority 1), V41 (`aristoteles` priority 1), V47 (`platao` priority 1). A consequência é que, nessas três virtudes, **a voz de primeira linha é justamente a que tem a evidência mais fraca do acervo**. Em V47 isso produz uma inversão explícita: Platão (1ª) com F3 sobre eros, Aristóteles (2ª) com F2 sobre philia, que é o conceito mais próximo da definição do catálogo. Em V39 e V41, Aristóteles é 1ª e as outras referências (Tomás, Franklin, Drucker) não foram avaliadas, de modo que **não se sabe** se há alternativa melhor — e três das quatro de V39/V41 estão entre as que não têm obra ligada. O que isso exige: (a) não tratar `priority` como indicador de qualidade de fundamentação, porque as duas escalas são independentes (protocolo §2) e aqui apontam em sentidos opostos; (b) reexaminar a prioridade de V47, V39 e V41 **só depois** dos lotes que avaliam Tomás, Franklin, Drucker e Fromm, para não decidir com meia informação; (c) na interface, não deixar a 1ª referência de uma virtude aparecer sem que o nível F3 esteja visível. Mudar prioridade é decisão humana e está fora do que proponho.

### E. Alguma das 23 em F1 está superestimada?

Sim: **seis**, contando as três do teto de Sócrates.

| ID | Para | Por quê |
|---|---|---|
| `EV-V10-aristoteles` | F2 | Trecho doxográfico; EN IV.9 nega que a continência seja virtude |
| `EV-V21-aristoteles` | F2 | EN III.5 trata de imputabilidade, não de uma disposição |
| `EV-V36-aristoteles` | F2 | EN I.6 é observação metodológica, não disposição |
| `EV-V10-platao` | F2 | Mesma passagem de V06, e o fragmento é a expressão que o texto chama de ridícula |
| `EV-V02-socrates` | F2 | Teto de testemunho único (decisão humana) |
| `EV-V33-socrates` | F2 | Teto de testemunho único (decisão humana) |
| `EV-V36-socrates` | F2 | Teto de testemunho único (decisão humana) |

São sete linhas porque `EV-V10-platao` entra nas duas contagens de §1 — o total de F1 contestados é **sete**: quatro por defeito do item (três de Aristóteles e um de Platão) e três por política. Os 16 F1 restantes não foram refutados.

Nota de coerência interna que o revisor editorial não aplicou uniformemente: `EV-V27-aristoteles` (V27 Benevolência, F1) registra corretamente que, para Aristóteles, a eunoia "ainda não é amizade nem virtude" — e permanece F1. `EV-V10-aristoteles` tem exatamente o mesmo problema e o mesmo tipo de limite. Ou os dois são F1 (e o critério de F1 passa a ser "a obra trata explicitamente do conceito", que é o texto do Documento 14 §9.1, mais frouxo que o do protocolo §3, "trata explicitamente da **disposição**"), ou os dois são F2. **A divergência entre as duas redações do critério de F1 — Documento 14 ("conceito ou virtude") e protocolo §3 ("a disposição") — é a causa raiz de boa parte das discordâncias deste relatório e precisa de decisão humana.** Enquanto ela não existir, revisões independentes vão continuar divergindo sem que nenhuma esteja errada. Registro como divergência aberta, não resolvida por maioria (protocolo §8).

---

## 6. Diagnóstico das 140 restantes

Calculado de `src/data/thinker-virtues.json`, excluindo `aristoteles`, `platao` e `socrates`: **140 relações, 39 registros**.

| Registro | Relações | Tipo | Obra ligada |
|---|---|---|---|
| confucio | 18 | pensador-individual | W09 Analectos |
| marco-aurelio | 12 | pensador-individual | W06 Meditações |
| tradicoes-budistas | 11 | tradicao-corpus | W12 Textos budistas sobre as Paramitas |
| tomas-de-aquino | 10 | pensador-individual | W07 + W08 |
| kant | 7 | pensador-individual | W13 |
| musashi | 6 | pensador-individual | — |
| seneca | 6 | pensador-individual | W05 |
| epicteto | 4 | pensador-individual | W04 |
| simone-weil | 4 | pensador-individual | — |
| estoicismo | 4 | escola-corrente | — |
| daniel-kahneman | 3 | perspectiva-científica | W19 |
| donella-meadows | 3 | perspectiva-científica | W20 |
| john-stuart-mill | 3 | pensador-individual | W15 |
| karl-popper | 3 | pensador-individual | — |
| lao-tse | 3 | pensador-individual | W10 |
| dalai-lama | 3 | pensador-individual | — |
| viktor-frankl | 3 | perspectiva-científica | W18 |
| cicero | 3 | pensador-individual | — |
| tradicoes-cristas | 3 | tradicao-corpus | — |
| richard-feynman | 3 | perspectiva-científica | — |
| benjamin-franklin | 3 | pensador-individual | — |
| peter-drucker | 3 | perspectiva-científica | — |
| nassim-taleb | 2 | perspectiva-científica | W21 |
| john-rawls | 2 | pensador-individual | W16 |
| erich-fromm | 2 | perspectiva-científica | W17 |
| john-locke | 2 | pensador-individual | W14 |
| tradicoes-humanistas | 2 | escola-corrente | — |
| william-james, bhagavad-gita, edith-stein, adam-smith, voltaire, bertrand-russell, leonardo-da-vinci, francis-bacon, ernst-bloch, kierkegaard, tradicoes-religiosas, tradicoes-contemplativas | 1 cada (12) | variados | só bhagavad-gita (W11) |

**Sem obra ligada: 48 das 140** (weil 4, musashi 6, popper 3, estoicismo 4, dalai-lama 3, cicero 3, cristas 3, feynman 3, franklin 3, drucker 3, humanistas 2, e 11 registros com 1 cada). Consequência técnica dura: `problemasDaEvidencia` exige obra específica para F1 **e** para F2. Sem obra no catálogo ou `obraDescricao` preenchida, essas 48 têm **teto F3**. É o mesmo mecanismo que o lote 1 usou para Apologia/Mênon/Banquete via `obraDescricao` — e que para a maioria destas 48 **não se repete de graça**, porque não existe tradução de domínio público (ver abaixo).

### Quais exigem especialista, e por quê

| Grupo | Relações | Por quê |
|---|---|---|
| **Corpus e escolas sem autor único** — tradicoes-budistas 11, estoicismo 4, tradicoes-cristas 3, tradicoes-humanistas 2, bhagavad-gita 1, tradicoes-religiosas 1, tradicoes-contemplativas 1 | **23** | Não há obra autoral; localizar exige escolher **dentro** de um corpus. Caso mais agudo: W12 "Textos budistas sobre as Paramitas" é um corpus descrito, não uma edição — e as listas de pāramī/pāramitā divergem entre Theravada (dez) e Mahayana (seis ou dez). Escolher a lista é decisão doutrinária, não editorial. `estoicismo` e `tradicoes-humanistas` são `escola-corrente`: corpus de apoio que não ocupa vaga (protocolo §7), o que não dispensa evidência mas torna "obra específica" estruturalmente mais difícil |
| **Línguas não ocidentais, vocabulário técnico** — confucio 18, musashi 6, lao-tse 3, dalai-lama 3 (+ os 12 de budistas e gita acima) | **30** | *ren*, *li*, *yi*, *xiao* nos Analectos; *wu wei* e *de* no Tao Te Ching; o japonês de Musashi; tibetano e inglês editado no Dalai Lama. Toda a correspondência com o catálogo depende do tradutor, exatamente como §5.C mostrou para o grego — mas sem nenhum revisor do projeto capaz de abrir o original |
| **Teologia, escolástica e mística** — tomas-de-aquino 10, simone-weil 4, edith-stein 1, kierkegaard 1 | **16** | Tomás arrasta a pendência de DEC-CUR-14: as **dez** relações citam W07 **e** W08 juntas, e W08 foi identificada como seção de W07 (I-II qq. 49–67); uma evidência por relação pode contar o mesmo texto duas vezes, e o ADR diz explicitamente que isso ficou para a revisão geral. Weil é compilação póstuma (ADR-CUR-04). Stein e Kierkegaard dependem de tradução |
| **Perspectivas científico-profissionais** — kahneman 3, meadows 3, taleb 2, frankl 3, fromm 2, feynman 3, drucker 3, james 1 | **20** | Risco de **anacronismo**, que o ADR-CUR-04 declara não detectável automaticamente. Nenhuma dessas obras fala de virtude como disposição; falam de viés, sistema, antifragilidade, sentido, gestão. O enquadramento como virtude é interpretação da plataforma e, sem revisor, tende a produzir F2 onde cabe F3. As memórias de Feynman, aliás, já têm ressalva de atribuição registrada no ADR |
| **Subtotal que exige especialista** | **89** | |
| **Restante: filologia greco-romana e história da filosofia ocidental** — marco-aurelio 12, seneca 6, epicteto 4, cicero 3, kant 7, mill 3, popper 3, rawls 2, locke 2, franklin 3, smith 1, voltaire 1, russell 1, bacon 1, bloch 1, da-vinci 1 | **51** | Revisão filológica e filosófica, no mesmo registro do lote 1. Ressalva: popper 3, bacon 1 e russell 1 tocam filosofia da ciência e ficam na fronteira do grupo anterior |

Risco de fonte, medido pela lógica que o lote 1 usou: dos 140, as relações cujos textos **não** têm tradução inglesa de domínio público utilizável (obra do século XX, compilação póstuma, corpus descrito ou escola) somam **cerca de 61** (musashi, weil, popper, stein, feynman, drucker, dalai-lama, frankl, fromm, rawls, kahneman, taleb, meadows, bloch, budistas, cristãs, humanistas, religiosas, contemplativas, estoicismo). NÃO CONFIRMADO caso a caso — é estimativa a partir de data de obra e natureza do registro, não de pesquisa de direitos. Para essas, o método do lote 1 não se aplica e a conferência exige exemplar ou edição licenciada.

### Proposta dos três próximos lotes

**Critério de agrupamento:** um perfil de especialista por lote e uma mesma família de línguas-fonte por lote, para que a conferência de todo o lote use o mesmo instrumental e o mesmo vocabulário técnico. Critério secundário: pôr primeiro o lote de maior adjacência com o lote 1, para aproveitar o método já rodado, e segundo o lote que precisa do especialista de maior prazo de engajamento.

| Lote | Composição | Relações | Risco principal |
|---|---|---|---|
| **2 — Estoicismo romano, Cícero e escolástica latina** | marco-aurelio 12, seneca 6, epicteto 4, estoicismo 4, cicero 3, tomas-de-aquino 10, tradicoes-cristas 3, kierkegaard 1, tradicoes-religiosas 1, tradicoes-contemplativas 1 | **45** | (a) A duplicidade W07/W08 nas dez de Tomás: a evidência pode contar duas vezes o mesmo texto, e o ADR já apontou isso como pendência — **tratar antes de atribuir nível**; (b) *estoicismo*, *tradicoes-cristas*, *tradicoes-religiosas* e *tradicoes-contemplativas* (9 relações) não têm obra: teto F3 enquanto não houver `obraDescricao` conferida; (c) Cícero sem obra ligada (3); (d) tentação de repetir o padrão do lote 1 e ancorar várias virtudes numa mesma passagem — nas *Meditações* (12 relações num texto curto e aforístico) o risco é máximo |
| **3 — Tradições orientais e sul-asiáticas** | confucio 18, tradicoes-budistas 11, musashi 6, lao-tse 3, dalai-lama 3, bhagavad-gita 1 | **42** | (a) Dependência total do tradutor, sem ninguém no projeto para abrir o original: é o lote em que §5.C deixa de ser ressalva e passa a ser impedimento; (b) W12 é corpus descrito, não edição — escolher a lista de pāramitās é decisão doutrinária; (c) Confúcio com 18 relações sobre uma obra de aforismos curtos: a partilha de passagem entre virtudes distintas (§2.3) vai aparecer em escala; (d) Musashi (6) e Dalai Lama (3) sem obra ligada e com tradução em copyright; (e) risco de projetar virtudes do catálogo ocidental sobre *ren* e *de* |
| **4 — Modernos, iluministas e perspectivas científico-profissionais** | kant 7, mill 3, locke 2, rawls 2, smith 1, voltaire 1, franklin 3, bacon 1, popper 3, russell 1, bloch 1, da-vinci 1, tradicoes-humanistas 2, simone-weil 4, edith-stein 1, kahneman 3, meadows 3, taleb 2, frankl 3, fromm 2, feynman 3, drucker 3, james 1 | **53** | (a) **Anacronismo**, o risco que o ADR-CUR-04 diz não ser detectável por máquina: 20 relações de perspectivas científico-profissionais cujas obras não falam de virtude; (b) maior concentração de obras em copyright (cerca de 30 relações): o método de domínio público não se aplica; (c) 20 relações sem obra ligada, com teto F3; (d) heterogeneidade: 23 registros, muitos com uma única relação, o que torna o lote caro por unidade |
| | **Total** | **140** | |

**Divergência que preciso relatar (protocolo §1).** A DEC-CUR-15 planejou **cinco** lotes — gregos 49, orientais 35, estoicos e Cícero 29, Tomás e modernos 27, demais 49 — portanto **quatro** restantes, não três. Reproduzi os números do plano aprovado a partir dos dados e eles fecham: orientais 35 = confucio 18 + budistas 11 + musashi 6; estoicos e Cícero 29 = marco-aurelio 12 + seneca 6 + epicteto 4 + estoicismo 4 + cicero 3. Minha proposta de três lotes **não** é compatível com esse plano: ela move Tomás para junto dos estoicos latinos e junta Lao-Tsé, Gita e Dalai Lama aos orientais. Comprimir quatro lotes em três é o que o pedido desta revisão determina, e é decisão de quem aprovou a DEC-CUR-15 manter o plano de cinco ou adotar este. Se o plano de cinco for mantido, a conversão é direta: meu lote 4 (53) divide-se em **4a — modernos filosóficos** (kant, mill, locke, rawls, smith, voltaire, franklin, bacon, popper, russell, bloch, da-vinci, humanistas, weil, stein = 33) e **4b — perspectivas científico-profissionais** (kahneman, meadows, taleb, frankl, fromm, feynman, drucker, james = 20), o que recomendo independentemente, porque 4b é o único bloco homogêneo quanto ao risco de anacronismo.

### O que recomendo fazer antes de abrir o lote 2

1. Decidir a divergência de critério de F1 entre o Documento 14 §9.1 e o protocolo §3 (§5.E). Sem isso, o lote 2 herda a mesma ambiguidade.
2. Decidir a regra de passagem compartilhada (§2.3). Nas *Meditações* e nos *Analectos* ela é decisiva.
3. Decidir o teto para fonte de testemunho único (§5.B). Vale para Sócrates e voltará em `tradicoes-*`.
4. Escolher e nomear a fonte que traz Stephanus, antes de relocalizar as 19 de Platão/Sócrates (§5.A).
5. Corrigir os 12 defeitos de limite/contexto de §1.2, com `EV-V40-aristoteles` em primeiro lugar.

---

## 7. Limites desta revisão

- Conferi os 49 trechos **apenas** nas traduções inglesas de domínio público que me foram entregues. **Não** abri nenhuma edição crítica, nenhum original grego e nenhuma edição em português. Onde escrevo que a localização está correta, isso vale para esta edição e nada além dela.
- **Não** conferi nenhuma das passagens alternativas que sugiro para reancorar relações (EN III.12, EN VIII.13, Livro V, Metafísica I.1). Estão nomeadas como hipóteses a abrir, não como localizações prontas.
- **Não** verifiquei direitos autorais de nenhuma tradução; a estimativa de ~61 relações sem texto de domínio público é INFERÊNCIA a partir de data e natureza da obra.
- As afirmações sobre como outras traduções vertem sophrosyne, phronesis, enkrateia, synesis, gnome e *ho theos* são INTERPRETAÇÃO ACADÊMICA de uso corrente, **não conferidas** nesta sessão contra as traduções citadas.
- Nenhum teste foi executado: o trabalho foi somente de leitura e nenhum arquivo do repositório foi tocado. `src/data/curadoria/evidencias.json` está intacto.
- Nada aqui altera nível, status, prioridade ou seleção. Todas as propostas de F4 estão marcadas como decisão humana, e as duas propostas de política (teto de testemunho e regra de passagem compartilhada) também.
