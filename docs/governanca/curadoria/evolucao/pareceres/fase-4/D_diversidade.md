# Fase 4 — D: Auditoria de diversidade do acervo do Conselho de Sabedoria

| Campo | Valor |
|---|---|
| Agente | `diversity-auditor` |
| Data | 2026-12-07 |
| Repositório | `<raiz do repositório>` |
| Natureza | Trabalho **somente de leitura e pesquisa**. Nenhum arquivo do repositório foi alterado. |
| Autoridade | Este relatório **não habilita, não reclassifica, não retira e não altera nada**. Toda decisão é humana (protocolo §12). |
| Base documental | `docs/governanca/curadoria/evolucao/protocolo-curadoria.md`; `docs/DOCUMENTO-14-...md` §4, §5, §7, §10, §11; `docs/governanca/decisoes/ADR-CUR-03-...md` |
| Dados medidos | `src/data/thinkers.json`, `src/data/curadoria/classificacao.json`, `src/data/curadoria/candidatos.json`, `src/data/curadoria/tradicoes.json`, `src/data/thinker-virtues.json`, `src/data/virtues.json`, `src/data/works.json`, `src/data/curadoria/referencias-base.json`, `src/data/curadoria/evidencias.json` |

## 0. Método e seus limites

### 0.1 Recortes usados (sempre declarados junto de cada número)

Os cinco tipos de participação (`TipoParticipacao`) separam **vozes** de **corpus de apoio**. Pelo protocolo §7 e pela DEC-CUR-02/ADR-CUR-02, `tradicao-corpus` e `escola-corrente` **não ocupam vaga**. Logo, todo percentual de diversidade de vozes usa como denominador os registros **não-corpus**.

| Recorte | Definição operacional | n |
|---|---|---|
| **Habilitados (vozes convocáveis)** | `council: true` **e** `tipo` ∉ {`tradicao-corpus`, `escola-corrente`} | **26** |
| Habilitado que é corpus | `council: true` e `tipo` = `tradicao-corpus` | 1 (`tradicoes-budistas`) |
| `council: true` total | — | 27 |
| **Legados (vozes)** | `council: false` e `tipo` ∉ corpus | **9** |
| Legados que são corpus | `council: false` e `tipo` ∈ corpus | 6 |
| `council: false` total | — | 15 |
| **Total de entradas** | `thinkers.json` | **42** |
| **Candidatos** | `candidatos.json` | **28** (todos `habilitado: false`, `status: proposta`) |
| **Tradições/corpora** | `tradicoes.json` | **14** |
| **Virtudes** | `virtues.json` | **48** |
| **Relações** | `thinker-virtues.json` | **189** (todas `status: proposta`) |

**FATO DOCUMENTADO.** 26 + 1 = 27 vozes/corpus habilitados, o que reproduz exatamente o número preservado no Documento 14 §6 e §15.2 ("27 integrantes habilitados").

### 0.2 Gênero, origem geográfica e cultural: atribuição externa, não dado do acervo

**Declaração obrigatória (protocolo §6, cuidados do prompt).** `thinkers.json` **não tem campo de gênero**, **não tem campo de origem geográfica** e **não tem campo de pertencimento cultural ou religioso**. Os campos existentes são `period` (uma string livre, p. ex. "Atenas, c. 470–399 a.C.") e `tradition` (um rótulo editorial de escola, p. ex. "Fenomenologia").

Portanto:

- **Gênero.** Atribuído por mim, externamente, a partir do nome próprio e da forma como a literatura acadêmica e de referência se refere a cada pessoa. É **INFERÊNCIA** sobre pessoas históricas, não autodeclaração, e não consta do acervo. Nenhuma pessoa viva do acervo (Dalai Lama, Nassim Taleb) teve identidade afirmada além do uso público consolidado. Recomendo que o produto **não** crie campo de gênero: a medição de diversidade pode ser feita em auditoria, declarada como atribuição externa, sem inscrever identidade de ninguém no dado.
- **Origem geográfica.** Atribuída por mim a partir do local de nascimento e de atuação documentados na literatura de referência, lido junto do campo `period`. É **INFERÊNCIA** apoiada em dados biográficos consolidados.
- **Região cultural.** Agregação minha, e a mais frágil das três. "Greco-romano", "Europa", "Leste asiático" são categorias de conveniência analítica, não identidades. Casos como Epicteto (nascido em Hierápolis, Frígia, na Anatólia, e inteiramente dentro da tradição filosófica grega) e Daniel Kahneman (nascido em Tel Aviv, criado na França, carreira em Israel e nos EUA) mostram que "ocidental / não ocidental" é uma linha grosseira. Uso-a porque a auditoria da Fase 3A a usou, e declaro o critério: classifiquei por **tradição intelectual de formação e atuação**, não por local de nascimento.
- **Pertencimento religioso.** **NÃO ATRIBUÍDO.** Várias pessoas do acervo têm origem familiar judaica (Edith Stein, Daniel Kahneman, Viktor Frankl, Erich Fromm, Simone Weil, Karl Popper), com trajetórias religiosas muito diferentes entre si — incluindo conversão, agnosticismo e perseguição. **Afirmar que qualquer uma delas "representa a tradição judaica" no acervo seria atribuição de identidade sem base no dado.** O que o acervo registra está medido em §1.8.

### 0.3 Período histórico: critério declarado

Classifiquei pelo **período em que se concentra a produção da obra**, inferido das datas de vida do campo `period` (regra: produção a partir de ~30 anos de idade). Faixas: antiguidade (até c. 500 d.C.), medievo (c. 500–1400), moderno (c. 1400–1800), século XIX, século XX, século XXI. Casos que atravessam faixa estão nomeados em §1.6. É **INFERÊNCIA** a partir de datas documentadas.

---

# PARTE 1 — MEDIÇÃO

## 1.1 Distribuição por universo principal (primeiro de `universos`, por DEC-CUR-06)

**Habilitados, vozes convocáveis (n = 26)** — FATO DOCUMENTADO:

| Universo principal | Contagem | % |
|---|---|---|
| `filosofia-etica` | **18/26** | 69,2% |
| `psicologia-ciencias-humanas` | 4/26 | 15,4% |
| `ciencia-sistemas` | 3/26 | 11,5% |
| `tradicoes-espirituais` | 1/26 | 3,8% |
| **`literatura-artes`** | **0/26** | **0,0%** |

Nominalmente: `filosofia-etica` = Sócrates, Platão, Aristóteles, Confúcio, Lao-Tsé, Epicteto, Sêneca, Marco Aurélio, Tomás de Aquino, Kant, Musashi, Simone Weil, Karl Popper, John Stuart Mill, John Locke, John Rawls, Edith Stein, Benjamin Franklin. `psicologia-ciencias-humanas` = Frankl, Kahneman, Fromm, Drucker. `ciencia-sistemas` = Feynman, Taleb, Meadows. `tradicoes-espirituais` = Dalai Lama.

**Legados, vozes (n = 9)** — FATO DOCUMENTADO:

| Universo principal | Contagem | % |
|---|---|---|
| `filosofia-etica` | 7/9 | 77,8% |
| `psicologia-ciencias-humanas` | 1/9 | 11,1% |
| `literatura-artes` | 1/9 | 11,1% |

**INTERPRETAÇÃO.** A única entrada do acervo com `literatura-artes` como universo principal é **Leonardo da Vinci**, e ela está `council: false`. Ou seja: o universo "Literatura e artes" do Documento 14 §4 existe na taxonomia, tem entrada no acervo, e **nenhuma voz convocável**. A consequência está medida pela própria equipe no ADR-CUR-03: a restrição de universo é relaxada em 47 de 71 entradas (v2) e 48 de 71 (v2.1).

**Candidatos (n = 28)** — FATO DOCUMENTADO: `filosofia-etica` 15/28 (53,6%); `tradicoes-espirituais` 5/28 (17,9%); `psicologia-ciencias-humanas` 4/28 (14,3%); `literatura-artes` 4/28 (14,3%). Os quatro com `literatura-artes` **como universo principal** são: **Tiruvalluvar, Rumi, Toni Morrison, Clarice Lispector**. São os únicos 4 nomes já registrados capazes de fechar a lacuna de universo tal como a regra de diversidade a lê.

**Tradições (n = 14)** — FATO DOCUMENTADO: `filosofia-etica` 7/14; `tradicoes-espirituais` 6/14; `psicologia-ciencias-humanas` 1/14; `literatura-artes` **0/14**.

**INTERPRETAÇÃO.** Nem a camada de tradições cobre literatura e artes. O Documento 14 dedica a §11 inteira ao tema e o acervo não tem nenhuma entrada estruturada ali — nem voz, nem corpus.

## 1.2 Distribuição por tipo de participação

**FATO DOCUMENTADO:**

| Tipo | `council: true` (27) | `council: false` (15) | Total (42) |
|---|---|---|---|
| `pensador-individual` | 19 (70,4%) | 7 (46,7%) | 26 (61,9%) |
| `perspectiva-cientifica-profissional` | 7 (25,9%) | 1 (6,7%) | 8 (19,0%) |
| `tradicao-corpus` | 1 (3,7%) | 4 (26,7%) | 5 (11,9%) |
| `escola-corrente` | **0** | 2 (13,3%) | 2 (4,8%) |
| `voz-literaria-artistica` | **0** | 1 (6,7%) | 1 (2,4%) |

**FATO DOCUMENTADO.** Dos cinco tipos de participação do Documento 14 §5, **dois não têm nenhum representante habilitado**: `escola-corrente` e `voz-literaria-artistica`. A única `voz-literaria-artistica` do acervo é Leonardo da Vinci, `council: false`.

**Candidatos (n = 28):** `pensador-individual` 22 (78,6%); `voz-literaria-artistica` 4 (14,3%) — Tiruvalluvar, Rumi, Morrison, Lispector; `perspectiva-cientifica-profissional` 2 (7,1%) — Rogers, Gilligan. Nenhum candidato é `escola-corrente` ou `tradicao-corpus`.

## 1.3 Gênero (atribuição externa — ver §0.2)

**FATO DOCUMENTADO sobre o dado:** o acervo não registra gênero.
**INFERÊNCIA (atribuição minha, por nome e literatura de referência):**

| Recorte | Mulheres | Homens | % mulheres |
|---|---|---|---|
| **Habilitados (26)** | **3** | 23 | **11,5%** |
| **Legados (9)** | **0** | 9 | **0,0%** |
| Hab. + legados (35) | 3 | 32 | 8,6% |
| **Candidatos (28)** | **6** | 22 | **21,4%** |

Mulheres habilitadas: **Simone Weil, Edith Stein, Donella Meadows**.
Mulheres candidatas: **Hannah Arendt, Lélia Gonzalez, Carol Gilligan, Iris Murdoch, Toni Morrison, Clarice Lispector**.

**INTERPRETAÇÃO.** Entre as 6 candidatas, 5 são do Atlântico Norte (EUA, Reino Unido, Europa continental) e 1 é brasileira (Lélia Gonzalez). **Nenhuma é africana, do mundo islâmico, do sul ou do leste da Ásia, ou indígena.** Habilitar todas as 6 levaria o acervo a 9/32 mulheres (28,1%) sem mover nenhuma dessas quatro lacunas.

## 1.4 Origem geográfica e cultural (atribuição externa — ver §0.2)

**Habilitados (n = 26)** — INFERÊNCIA a partir de dados biográficos documentados:

| Região cultural de formação/atuação | Contagem | % |
|---|---|---|
| Europa (continental e Reino Unido) | 7/26 | 26,9% |
| Mundo greco-romano | 6/26 | 23,1% |
| América do Norte | 4/26 | 15,4% |
| Leste asiático (China, Japão) | 3/26 | 11,5% |
| Europa → EUA (trajetória) | 2/26 | 7,7% |
| Europa latina cristã (medieval) | 1/26 | 3,8% |
| Europa / EUA / Israel (Kahneman) | 1/26 | 3,8% |
| Levante → EUA (Taleb, Líbano) | 1/26 | 3,8% |
| Himalaia / Tibete (Dalai Lama) | 1/26 | 3,8% |
| **África** | **0/26** | **0,0%** |
| **Mundo islâmico** | **0/26** | **0,0%** |
| **América Latina** | **0/26** | **0,0%** |
| **Povos indígenas** | **0/26** | **0,0%** |
| **Sul da Ásia** | **0/26** | **0,0%** |

Agregando: Europa + greco-romano + América do Norte + Europa→EUA + Europa latina = **20/26 (76,9%)**. Fora desse núcleo: Confúcio, Lao-Tsé, Musashi, Dalai Lama (4), mais Kahneman e Taleb como casos de trajetória atlântica com origem fora dela (2).

**Legados (n = 9):** Europa 7/9 (77,8%); América do Norte 1/9; greco-romano 1/9. Zero fora do eixo euro-americano.

**Candidatos (n = 28):** sul da Ásia 5 (Ambedkar, Tagore, Tiruvalluvar, Nāgārjuna, Śāntideva); América Latina 3 + indígena/América Latina 2 + América Latina judaica 1 = 6 (Freire, Dussel, Gonzalez, Krenak, Kopenawa, Lispector); América do Norte 3 + afro-americana 1 = 4 (Rogers, Gilligan, Dewey, Morrison); mundo islâmico 2 + persófono 1 = 3 (Al-Ghazali, Ibn Miskawayh, Rumi); **África 2** (Gyekye, Wiredu); judaica em suas várias localizações 5 (Hillel, Maimônides, Buber, Levinas, Arendt); leste asiático 1 (Mêncio); sudeste asiático 1 (Thich Nhat Hanh); Europa 1 (Murdoch).

**INTERPRETAÇÃO.** A lista de candidatos foi construída para corrigir exatamente essas ausências, e cobre as cinco lacunas prioritárias com pelo menos dois nomes cada — exceto África, que tem apenas dois nomes, ambos de Gana e ambos filósofos acadêmicos do século XX.

## 1.5 Tradições: o que o acervo liga e o que não liga

**FATO DOCUMENTADO.** Estado dos vínculos em `tradicoes.json` (campos `autoresRelacionados` e `registrosNoCatalogo`):

| Tradição / corpus | `autoresRelacionados` | `registrosNoCatalogo` | Ligada a habilitado? |
|---|---|---|---|
| `tradicao-judaismo` | — | — | **não** |
| `tradicao-hinduismo` | — | — (só `corpora`: Gita) | **não** |
| `corpus-bhagavad-gita` | — | `bhagavad-gita` (`council: false`) | não |
| `tradicao-budismos` | — | `tradicoes-budistas` (`council: true`, corpus) | só por corpus |
| `tradicao-islamismos` | — | — | **não** |
| `tradicao-cristianismos` | — | `tradicoes-cristas` (`council: false`) | não |
| `tradicao-confucionismos` | `confucio`, `mencio` | — | **sim** (Confúcio) |
| `tradicao-daoismos` | — | — | **não** |
| `tradicao-filosofias-africanas` | — | — | **não** |
| `tradicao-pensamentos-indigenas` | — | — | **não** |
| `tradicao-filosofias-latino-americanas` | — | — | **não** |
| `tradicao-etica-do-cuidado` | `carol-gilligan` (candidata) | — | não |
| `tradicao-psicologia-humanista` | `carl-rogers` (candidato) | — | não |
| `tradicao-estoicismo` | `epicteto`, `seneca`, `marco-aurelio` | `estoicismo` | **sim** (3) |

**FATO DOCUMENTADO.** 6 das 14 tradições têm `autoresRelacionados` e `registrosNoCatalogo` **ambos vazios**: judaísmo, islamismos, daoismos, filosofias africanas, pensamentos indígenas, filosofias latino-americanas. Apenas 2 das 14 têm vínculo com voz habilitada: confucionismos e estoicismo.

**ACHADO NOVO, não registrado na Fase 3A (FATO DOCUMENTADO).** `tradicao-daoismos` tem `registrosNoCatalogo: []`, embora `lao-tse` exista em `thinkers.json` com `tradition: "Taoismo"` e `council: true`. É uma inconsistência de vínculo na camada curatorial, não um erro de habilitação. **Não a corrigi.** Correção proposta: acrescentar `"lao-tse"` a `registrosNoCatalogo` de `tradicao-daoismos`. Fonte: os próprios dados. É decisão humana, e tem de ser isolada, porque mexe em arquivo da camada curatorial (protocolo §10 e §12).

**ACHADO NOVO (FATO DOCUMENTADO).** `tradicao-confucionismos` lista `confucio` em `autoresRelacionados` mas tem `registrosNoCatalogo: []`, ainda que `confucio` seja registro do catálogo. Mesmo tipo de lacuna de vínculo. Mesma recomendação: decisão humana isolada.

## 1.6 Período histórico

**Habilitados (n = 26)** — INFERÊNCIA pelo critério de §0.3:

| Período | Contagem | % | Quem |
|---|---|---|---|
| Antiguidade (até c. 500) | 8/26 | 30,8% | Sócrates, Platão, Aristóteles, Confúcio, Lao-Tsé, Epicteto, Sêneca, Marco Aurélio |
| **Medievo (c. 500–1400)** | **1/26** | **3,8%** | Tomás de Aquino |
| Moderno (c. 1400–1800) | 4/26 | 15,4% | Musashi, Locke, Franklin, Kant |
| **Século XIX** | **1/26** | **3,8%** | John Stuart Mill |
| Século XX | 11/26 | 42,3% | Weil, Frankl, Kahneman, Feynman, Popper, Rawls, Stein, Fromm, Meadows, Drucker, Dalai Lama |
| Século XXI | 1/26 | 3,8% | Nassim Taleb |

Casos que atravessam faixa, nomeados: Kant (1724–1804, obra madura no fim do séc. XVIII → moderno); Kahneman (1934–2024, obra dos anos 1970 a 2011 → séc. XX com extensão ao XXI); Dalai Lama (1935–, publicação do séc. XX ao XXI); Taleb (1960–, obra toda no séc. XXI); Mill (1806–1873, integralmente séc. XIX).

**Legados (n = 9):** antiguidade 1 (Cícero); medievo **0**; moderno 4 (Leonardo, Bacon, Voltaire, Adam Smith); séc. XIX 2 (William James, Kierkegaard); séc. XX 2 (Russell, Bloch); séc. XXI 0.

**Candidatos (n = 28):** séc. XX 16; antiguidade 4 (Hillel, Mêncio, Nāgārjuna, Tiruvalluvar); **medievo 4** (Maimônides, Al-Ghazali, Ibn Miskawayh, Rumi); antiguidade/medievo 1 (Śāntideva); séc. XX/XXI 2 (Krenak, Kopenawa); séc. XIX/XX 1 (Tagore).

**INTERPRETAÇÃO.** O acervo habilitado é bimodal: um bloco antigo greco-chinês (8) e um bloco do século XX (11) que, somados, são 19 dos 26. Entre a morte de Tomás de Aquino (1274) e o nascimento de Musashi (1584) há 310 anos sem nenhuma voz convocável; entre Kant e Mill, e entre Mill e Stein, a cobertura é de uma pessoa por século. Os 4 candidatos medievais são, hoje, a única via registrada para reduzir o vão medieval — e três deles (Maimônides, Al-Ghazali, Ibn Miskawayh) fechariam simultaneamente a lacuna de Idade Média e a de mundo islâmico/judaico.

## 1.7 Concentração das 189 relações por autor

**FATO DOCUMENTADO.** 189 relações, 42 autores distintos, todas com `status: proposta`. Distribuição por recorte: **155/189 (82,0%)** pertencem a habilitados não-corpus; **23/189 (12,2%)** a corpus/escolas; **11/189 (5,8%)** a vozes legadas.

Dez maiores concentrações (denominador = 189 relações):

| # | Autor | Recorte | Relações | % de 189 | % acumulado |
|---|---|---|---|---|---|
| 1 | **Aristóteles** | habilitado | **30** | **15,9%** | 15,9% |
| 2 | Confúcio | habilitado | 18 | 9,5% | 25,4% |
| 3 | Marco Aurélio | habilitado | 12 | 6,3% | 31,7% |
| 4 | `tradicoes-budistas` | habilitado (corpus) | 11 | 5,8% | 37,6% |
| 5 | Tomás de Aquino | habilitado | 10 | 5,3% | 42,9% |
| 6 | Platão | habilitado | 10 | 5,3% | 48,1% |
| 7 | Sócrates | habilitado | 9 | 4,8% | 52,9% |
| 8 | Kant | habilitado | 7 | 3,7% | 56,6% |
| 9 | Musashi | habilitado | 6 | 3,2% | 59,8% |
| 10 | Sêneca | habilitado | 6 | 3,2% | 63,0% |

Sobre o denominador alternativo: Aristóteles tem **30/155 = 19,4%** das relações de habilitados não-corpus. Os 7 primeiros autores concentram **100/189 = 52,9%**. A cauda: 12 autores têm 1 relação cada; Edith Stein, habilitada, tem **1/189 (0,5%)**.

**INTERPRETAÇÃO, com ressalva técnica importante.** A concentração **não** é, por si, viés de seleção: a DEC-CUR-07 registra explicitamente que "o número de relações cadastradas não é fator de pontuação", e há teste com 40 relações a mais provando isso. O efeito da concentração é outro, e é real: ela determina **quantas virtudes cada voz pode cobrir**. Aristóteles é elegível para 30 das 48 virtudes; Edith Stein, para 1. Quando o motor procura "alternativa pertinente de outro universo" (DEC-CUR-07/DEC-CUR-10), a probabilidade de encontrá-la depende de haver relação com a virtude pedida — e o acervo tem, nessa função, uma voz com cobertura ampla e um universo saturado.

## 1.8 Quantas das 48 virtudes têm voz convocável fora de `filosofia-etica`

**FATO DOCUMENTADO.** Denominador: 48 virtudes de `virtues.json`. Numerador: virtudes com ao menos uma relação em `thinker-virtues.json` cujo autor seja habilitado não-corpus **e** cujo universo principal não seja `filosofia-etica`.

- Virtudes com ≥1 voz convocável de universo ≠ `filosofia-etica`: **16/48 (33,3%)**
- Virtudes cobertas **exclusivamente** por `filosofia-etica`: **32/48 (66,7%)**
- Virtudes sem nenhuma voz habilitada: **0/48**

As 16 com pluralidade de universo, e por quem:

| Virtude | Voz(es) fora de `filosofia-etica` |
|---|---|
| V01 Prudência | Kahneman (psicologia), Taleb (ciência) |
| V03 Discernimento | Kahneman (psicologia), Meadows (ciência) |
| V11 Equanimidade | Dalai Lama (tradições espirituais) |
| V16 Resiliência | Frankl (psicologia), Taleb, Meadows (ciência) |
| V21 Responsabilidade | Frankl, Fromm (psicologia), Meadows (ciência) |
| V26 Compaixão | Dalai Lama |
| V27 Benevolência | Dalai Lama |
| V33 Humildade intelectual | Feynman (ciência) |
| V34 Curiosidade | Feynman |
| V36 Amor à verdade | Feynman |
| V37 Objetividade | Kahneman |
| V39 Diligência | Drucker (psicologia) |
| V40 Compromisso | Drucker |
| V41 Iniciativa | Drucker |
| V45 Esperança | Frankl |
| V47 Amor | Fromm (psicologia) |

**FATO DOCUMENTADO.** Essas 16 virtudes são atendidas, fora de `filosofia-etica`, por **apenas 7 pessoas**: Kahneman, Taleb, Meadows, Frankl, Fromm, Drucker, Feynman, Dalai Lama (8 nomes, 7 nas ciências humanas/sistemas + 1 espiritual). O Dalai Lama é a **única** voz de `tradicoes-espirituais` e cobre 3 virtudes (V11, V26, V27).

**FATO DOCUMENTADO.** Três virtudes têm **uma só voz habilitada no acervo inteiro**: V11 Equanimidade (Dalai Lama), V28 Gratidão (Sêneca), V46 Fé (Tomás de Aquino). Se qualquer uma dessas relações fosse suspensa ou classificada F4, a virtude correspondente ficaria sem voz.

**INTERPRETAÇÃO.** Em dois terços do catálogo de virtudes, a pluralidade de universos que a DEC-CUR-07 pede é **impossível por falta de dado**, não por decisão do motor. O relaxamento registrado em 48 de 71 entradas é a medição honesta dessa falta.

## 1.9 Confirmação / divergência frente à auditoria da Fase 3A

| # | Afirmação da Fase 3A | Veredito | Valor medido |
|---|---|---|---|
| 1 | 18 de 26 habilitados em Filosofia e ética | **CONFIRMADO** | 18/26 = 69,2% (universo principal, DEC-CUR-06) |
| 2 | 0 habilitados com universo principal Literatura e artes | **CONFIRMADO** | 0/26. A única entrada do acervo com esse universo principal é Leonardo da Vinci, `council: false` |
| 3 | 3 mulheres entre 26 habilitados | **CONFIRMADO** (com ressalva de método, §0.2) | 3/26 = 11,5%: Simone Weil, Edith Stein, Donella Meadows |
| 4 | 0 mulheres entre os 9 legados | **CONFIRMADO** | 0/9 |
| 5 | 4 habilitados não ocidentais | **CONFIRMADO, com ressalva de critério** | 4/26: Confúcio, Lao-Tsé, Musashi, Dalai Lama. A ressalva: pelo critério "tradição intelectual de formação", Epicteto (nascido na Anatólia) é greco-romano e Kahneman (nascido em Tel Aviv) e Taleb (nascido no Líbano) são euro-americanos de origem fora do eixo. Por um critério de **local de nascimento**, o número seria 7/26. Declaro o critério que usei; o número 4 vale com ele |
| 6 | 0 habilitados da África, do mundo islâmico, da América Latina, de povos indígenas ou do sul da Ásia | **CONFIRMADO** | 0/26 em cada uma das cinco categorias |
| 7 | Tradição judaica sem habilitado se Edith Stein sair do recorte | **DIVERGE — a lacuna é maior do que a Fase 3A registrou** | Nos dados, **nenhum** habilitado está ligado à tradição judaica, Edith Stein incluída: seu campo `tradition` é "Fenomenologia", e `tradicao-judaismo` tem `autoresRelacionados: []` e `registrosNoCatalogo: []`. A representação da tradição judaica no acervo é **0/26 já hoje**, independentemente de Edith Stein. Origem familiar de pessoas (Stein, Kahneman, Frankl, Fromm, Weil, Popper) não é representação de tradição, e afirmá-la seria atribuir identidade sem base (§0.2) |
| 8 | Sem universo adequado para gestão e estratégia (Drucker, Musashi) | **CONFIRMADO** | Nenhum dos 5 universos do Documento 14 §4 nomeia gestão, estratégia ou artes práticas/profissionais. Drucker está em `psicologia-ciencias-humanas` com `nota` "Caso híbrido: teórico e praticante da gestão"; Musashi em `filosofia-etica` com `nota` "Caso híbrido: estrategista e autor de tratado sobre a via da espada". Os dois estão acomodados por nota, não por universo |
| 9 | Idade Média e século XIX quase ausentes | **CONFIRMADO** | Medievo 1/26 (3,8%, Tomás de Aquino); século XIX 1/26 (3,8%, John Stuart Mill). Entre 1274 e 1584 não há voz convocável |

**Nenhum número da Fase 3A foi refutado.** Uma afirmação (nº 7) diverge por ser **otimista**: a lacuna existe hoje, não apenas em um cenário hipotético. Duas (nº 5 e nº 3) são confirmadas com declaração de método, porque dependem de atribuição externa, não de dado do acervo.

## 1.10 Dois achados de medição adicionais

**FATO DOCUMENTADO.** 9 dos 26 habilitados têm `workIds: []` — nenhuma obra do catálogo associada: Sócrates, Musashi, Simone Weil, Feynman, Popper, Edith Stein, Franklin, Drucker, Dalai Lama. `works.json` tem 21 obras e `referencias-base.json` 12 referências; `evidencias.json` tem 49 evidências para 189 relações (**25,9%**). Isso limita o critério "disponibilidade e qualidade das fontes" (15% na v2) e, por consequência, limita quem pode ser alternativa qualificada numa substituição por diversidade.

**FATO DOCUMENTADO.** O catálogo de 48 virtudes **não contém nenhuma virtude de cuidado** (não há "Cuidado") e **nenhuma virtude de interdependência, relação com a natureza ou responsabilidade ecológica**. V21 Responsabilidade, V31 Fraternidade e V32 Respeito são as mais próximas, por definição. Isso tem efeito direto na Parte 2: é a razão pela qual Ailton Krenak, Davi Kopenawa e Carol Gilligan — justamente nomes que fechariam lacunas grandes — são os que pior se encaixam nas definições do catálogo. **INTERPRETAÇÃO: é lacuna do catálogo de virtudes, não dos candidatos, e resolvê-la está fora do escopo da curadoria.** Recomendo apenas declará-la (ver §4).

---

# PARTE 2 — AVALIAÇÃO DOS 28 CANDIDATOS EXISTENTES

## 2.0 Como avaliei

Três testes, por candidato:

1. **Lacuna fechada.** Qual das lacunas medidas na Parte 1 esse nome fecha — e, em particular, se fecha uma lacuna de **universo principal** (a única que a regra de diversidade da DEC-CUR-07 lê) ou "apenas" uma lacuna geográfica, de gênero ou de período.
2. **Corpus acessível e fonte verificável.** Existe obra identificável e recuperável? Existe fonte acadêmica aberta (SEP, IEP, universidade, biblioteca institucional) que sustente a ficha? Verifiquei por consulta direta onde indicado; onde não verifiquei, está marcado **NÃO CONFIRMADO**.
3. **Pertinência pela DEFINIÇÃO do catálogo.** Comparei o campo `contribuicao` registrado em `candidatos.json` com a `definition` de cada uma das 48 virtudes em `virtues.json`. "Dialoga por definição" é mais exigente que "tem afinidade temática": exige que a definição do catálogo cubra o que o candidato efetivamente trata.

**Nenhum candidato está habilitado e nenhum deve ser habilitado por este relatório** (protocolo §12; `candidatos.json` `_nota`). Todos os 28 estão `habilitado: false`, `status: proposta`.

## 2.1 Ordenação: quanto cada candidato resolve de lacuna real

### Faixa A — resolvem lacuna estrutural, com corpus e pertinência fortes

**1. Kwame Gyekye** — `filosofia-etica` | África (Gana, Akan) | séc. XX
Lacuna: **África 0/26**, a maior ausência geográfica do acervo. Corpus: *An Essay on African Philosophical Thought* (1987), *Tradition and Modernity* (1997). Fonte: **verificada** — a entrada "African Ethics" da Stanford Encyclopedia of Philosophy (https://plato.stanford.edu/entries/african-ethics/) **é escrita por ele**. É o candidato com a fonte acadêmica aberta mais forte de toda a lista: uma enciclopédia de referência onde o próprio autor expõe a tradição. Virtudes por definição: **V31 Fraternidade** ("reconhecer a humanidade compartilhada e agir com solidariedade") é quase uma tradução da pessoa comunitária akan; **V21 Responsabilidade**; **V42 Autonomia** (ele defende explicitamente a autonomia individual dentro do comunitarismo). Não exige pesquisa adicional para a ficha; exige pesquisa para cada relação, como todo mundo.

**2. Al-Ghazali** — `tradicoes-espirituais` | mundo islâmico (Pérsia) | medievo
Lacuna: tripla — **mundo islâmico 0/26**, **medievo 1/26**, **tradições espirituais 1/26**. Corpus: *Iḥyāʾ ʿulūm al-dīn* (cujo "quarto da destruição", sobre disciplina da alma, trata diretamente de formação de caráter), *Mīzān al-ʿamal*, *al-Munqidh min al-ḍalāl*. Fonte: **verificada** — SEP, entrada "al-Ghazali" por Frank Griffel (https://plato.stanford.edu/entries/al-ghazali/). Virtudes por definição: **V38 Disciplina**, **V10 Autodomínio**, **V20 Integridade** ("coerência entre princípios, valores, palavras e ações" — exatamente o problema de *niyya*, intenção), **V44 Humildade**, **V06 Temperança**.

**3. Ibn Miskawayh** — `filosofia-etica` | mundo islâmico (Pérsia) | medievo
Lacuna: mundo islâmico + medievo. Corpus: *Tahdhīb al-akhlāq* (*A Educação do Caráter*), tratado de ética da virtude com tradução inglesa de C. K. Zurayk. Fonte: **parcialmente verificada** — **não há entrada dedicada na SEP** (verifiquei); ele é tratado dentro das entradas "Arabic and Islamic Metaphysics" e correlatas. **Pertinência pela definição é a mais alta dos 28**: o *Tahdhīb* organiza-se pelas quatro virtudes cardinais, que mapeiam um a um em **V02 Sabedoria**, **V06 Temperança**, **V12 Coragem**, **V18 Justiça**, com a estrutura de meio-termo que também sustenta **V09 Moderação**. Marcar: **exige pesquisa adicional** para fixar uma fonte acadêmica de referência aberta e a edição/tradução.

**4. Śāntideva** — `tradicoes-espirituais` | sul da Ásia | antiguidade/medievo
Lacuna: **sul da Ásia 0/26** + tradições espirituais 1/26. Corpus: *Bodhicaryāvatāra* e *Śikṣāsamuccaya*, com edições críticas e traduções consolidadas. Fonte: **verificada** — SEP tem entrada dedicada "Śāntideva" (https://plato.stanford.edu/entries/shantideva/) e também "Ethics in Indian Buddhism" (https://plato.stanford.edu/entries/ethics-indian-buddhism/). Virtudes por definição: **V26 Compaixão** (direta), **V07 Paciência** (o capítulo VI do *Bodhicaryāvatāra* é inteiramente sobre *kṣānti*), **V24 Generosidade** (*dāna*), **V04 Atenção** (capítulo V, *saṃprajanya*). **Ganho estrutural adicional:** a `nota` de `tradicoes-budistas` já registra que as qualidades do campo correspondem às seis *pāramitās*; habilitar Śāntideva daria **voz nomeada** a um conteúdo que hoje o acervo representa por um **corpus** que, pela DEC-CUR-02, não ocupa vaga. É o candidato que mais melhora a arquitetura curatorial, não só a estatística.

**5. Tiruvalluvar** — **`literatura-artes`** | sul da Ásia (Tamil) | antiguidade
Lacuna: **quádrupla e única** — fecha a lacuna de **universo principal `literatura-artes` (0/26)**, de **tipo `voz-literaria-artistica` (0 habilitados)**, de **sul da Ásia** e reforça a antiguidade não greco-chinesa. Corpus: *Tirukkuṟaḷ*, em domínio público, com traduções desde G. U. Pope (1886) e monografia da Sahitya Akademi indiana disponível on-line. Pertinência pela definição: a obra é **estruturada por virtudes** — a primeira parte, *aṟam*, trata diretamente de **V19 Honestidade**, **V24 Generosidade**, **V18 Justiça**, **V06 Temperança**, **V30 Tolerância**, **V21 Responsabilidade**. Marcar: **exige pesquisa adicional**, por três motivos declarados — (a) datação e autoria incertas (Kamil Zvelebil situa obra e autor em torno de 500 d.C.; nada biográfico seguro é conhecido), o que reproduz o problema de transmissão já tratado pela DEC-CUR-11; (b) o Documento 14 §7.2 o mantém expressamente como candidato de pesquisa; (c) a definição de `voz-literaria-artistica` está pendente na DH-T-20, e o ADR-CUR-03 registra isso.

**6. Paulo Freire** — `psicologia-ciencias-humanas` | América Latina (Brasil) | séc. XX
Lacuna: **América Latina 0/26**. Corpus: *Pedagogia do Oprimido* (1968), *Pedagogia da Autonomia* (1996) — **originais em português**, o que é vantagem real num produto em pt-BR, porque dispensa a cadeia edição/tradutor que hoje trava as evidências. Fonte: **parcialmente verificada** — há indício de entrada na Internet Encyclopedia of Philosophy (iep.utm.edu), listada em página de categoria, mas **não abri a entrada: NÃO CONFIRMADO**. Virtudes por definição: **V42 Autonomia** ("orientar escolhas e ações com discernimento e responsabilidade, sem dependência indevida de aprovação ou comando externo" — é literalmente o objeto da *Pedagogia da Autonomia*), **V05 Abertura intelectual**, **V32 Respeito**, **V25 Empatia**. **INTERPRETAÇÃO:** é o candidato com maior alinhamento com a finalidade do produto, que é educacional.

**7. Maimônides** — `filosofia-etica` | tradição judaica, al-Andalus/Egito | medievo
Lacuna: **medievo 1/26** + **tradição judaica 0/26** (que §1.9 nº 7 mostra ser maior do que se registrou). Corpus: *Mishneh Torah* (em especial *Hilkhot Deʿot*), *Shemonah Peraqim*, *Guia dos Perplexos* — com edições críticas e texto digital livre em bibliotecas institucionais. Virtudes por definição: a doutrina do caminho do meio mapeia direto em **V09 Moderação** ("ajustar a intensidade e a quantidade de comportamentos, desejos e recursos às circunstâncias") e **V06 Temperança**; mais **V02 Sabedoria** e **V01 Prudência**. Fonte acadêmica aberta: **NÃO CONFIRMADO** nesta auditoria (não verifiquei a entrada SEP sobre Maimônides, que muito provavelmente existe — não afirmo sem abrir).

**8. Rumi** — **`literatura-artes`** | mundo islâmico (persófono) | medievo
Lacuna: **tripla** — universo `literatura-artes` (0/26), mundo islâmico (0/26), medievo (1/26). Corpus: *Masnavi-ye Maʿnavi* e *Divan-e Shams*, com a edição crítica e tradução de R. A. Nicholson em domínio público. Virtudes por definição: **V47 Amor**, **V48 Contemplação**, **V26 Compaixão**. Marcar: **exige pesquisa adicional e disciplina de fonte excepcional**. Dois riscos documentados: (a) circula na internet um volume enorme de "Rumi" apócrifo e de paráfrases livres apresentadas como tradução — o protocolo §5 ("nunca invente paginação, edição, tradutor, passagem ou citação") é aqui o risco principal, e qualquer relação deve citar Nicholson ou edição crítica equivalente; (b) a leitura de Rumi como voz de **V30 Tolerância** é em boa parte construção da recepção ocidental do séc. XX — **CONTESTADO**, não usar sem fonte.

### Faixa B — fecham lacuna real, com uma restrição declarada

**9. B. R. Ambedkar** — `filosofia-etica` | sul da Ásia | séc. XX. Lacuna: sul da Ásia. Corpus: *Annihilation of Caste* (1936), *The Buddha and His Dhamma* (1957); as *Writings and Speeches* têm edição oficial digitalizada. Virtudes: **V18 Justiça** (direta, pela definição "reconhecer e respeitar o que é devido a cada pessoa, considerando direitos, deveres e bem comum"), **V12 Coragem**, **V42 Autonomia**, **V32 Respeito**. Restrição: **verifiquei que a SEP não tem entrada dedicada a Ambedkar** — a busca não retorna resultado. Exige pesquisa adicional para fixar fonte acadêmica de referência.

**10. Enrique Dussel** — `filosofia-etica` | América Latina | séc. XX. Lacuna: América Latina. Corpus: *Ética de la liberación* (1998), *Filosofía de la liberación*. Fonte: **verificada** — SEP tem "Philosophy of Liberation" (https://plato.stanford.edu/entries/liberation/), que discute Dussel, e "Latin American Philosophy". Virtudes: **V18 Justiça**, **V21 Responsabilidade**, **V31 Fraternidade**. Restrição: acrescenta ao universo já saturado `filosofia-etica`; o ganho é geográfico e de tradição, não de universo.

**11. Mêncio (Mengzi)** — `filosofia-etica` | leste asiático | antiguidade. Lacuna: nenhuma estrutural (leste asiático já tem 3 habilitados; `filosofia-etica` é o universo saturado), mas **completa a tradição confucionista**, que `tradicoes.json` já nomeia em `autoresRelacionados`. Corpus: *Mengzi*, com texto bilíngue aberto no Chinese Text Project. Virtudes por definição: **V27 Benevolência** ("desejar e promover o bem de outras pessoas" = *ren*, direta), **V26 Compaixão** (a passagem 2A6, da criança à beira do poço). Restrição: **pendência registrada** — depende da DH-L-11 (criação de campo de nota em `candidatos.json`), conforme o ADR-CUR-03.

**12. Hannah Arendt** — `filosofia-etica` | Europa/EUA | séc. XX. Lacuna: mulheres (3→4). Corpus: *A Condição Humana*, *Eichmann em Jerusalém*, *A Vida do Espírito*, com traduções brasileiras consolidadas. Virtudes: **V21 Responsabilidade**, **V12 Coragem**, **V37 Objetividade**. Restrição: não move nenhuma lacuna geográfica, de universo ou de período; e a tese da "banalidade do mal" é objeto de controvérsia historiográfica séria — **CONTESTADO**, a ficha deve registrá-la como debate, não como resultado.

**13. Lélia Gonzalez** — `psicologia-ciencias-humanas` | América Latina, afro-brasileira, mulher | séc. XX. Lacuna: **tripla** — América Latina + mulheres + perspectiva afro-diaspórica, sendo a **única candidata mulher fora do Atlântico Norte**. Fonte: **parcialmente verificada** — SEP tem "Latin American Feminism" (https://plato.stanford.edu/entries/feminism-latin-america/) como fonte de enquadramento. Restrição dupla, e ela é o motivo de não estar na Faixa A: (a) o corpus é de **ensaios dispersos** em revistas e coletâneas (*Racismo e sexismo na cultura brasileira*, 1983; coletâneas póstumas), sem obra única de referência, o que dificulta localização precisa; (b) a `contribuicao` registrada — "Raça, gênero, cultura e sociedade" — é **análise estrutural**, não ética da virtude: por definição, aproxima-se de **V18 Justiça** e **V12 Coragem**, e "consciência crítica" **não é virtude do catálogo**. **Marcar: exige pesquisa adicional.**

**14. Thich Nhat Hanh** — `tradicoes-espirituais` | sudeste asiático (Vietnã) | séc. XX. Lacuna: sudeste asiático (0/26) + tradições espirituais. Virtudes por definição: **V04 Atenção** (direta: "dirigir e sustentar a consciência sobre aquilo que se faz, observa ou escuta"), **V08 Serenidade**, **V26 Compaixão**. Restrição: corpus vastíssimo, moderno e **integralmente sob direito autoral**, com qualidade editorial desigual e muita obra de divulgação — a evidência F1 exige localizar passagem em obra identificada, e a reprodução é limitada (Documento 14 §11.6). **Marcar: exige pesquisa adicional** para escolher duas ou três obras de referência.

**15. Kwasi Wiredu** — `filosofia-etica` | África (Gana) | séc. XX. Lacuna: África. Corpus: *Philosophy and an African Culture* (1980), *Cultural Universals and Particulars* (1996). Fonte: SEP "African Sage Philosophy" (https://plato.stanford.edu/entries/african-sage/) como enquadramento; entrada dedicada **NÃO CONFIRMADA**. Virtudes: **V05 Abertura intelectual**, **V30 Tolerância**, **V18 Justiça**. Restrição: sobrepõe-se amplamente a Gyekye (mesmo país, mesma tradição akan, mesma geração, mesmo universo). **INTERPRETAÇÃO: habilitar os dois não dá duas vezes a diversidade de habilitar um.** A "contribuicao" registrada — "consenso e crítica filosófica" — mapeia menos diretamente nas 48 que a de Gyekye.

**16. Martin Buber** — `filosofia-etica` | tradição judaica, Europa/Israel | séc. XX. Lacuna: tradição judaica (0/26). Corpus: *Eu e Tu* (1923), com tradução brasileira consolidada. Virtudes por definição: **V25 Empatia**, **V32 Respeito** ("reconhecer a dignidade, os direitos, os limites e a autonomia de outras pessoas"), **V47 Amor**. Restrição: Europa + séc. XX + `filosofia-etica`, os três recortes mais saturados.

**17. Emmanuel Levinas** — `filosofia-etica` | tradição judaica, Europa | séc. XX. Lacuna: tradição judaica. Corpus: *Totalidade e Infinito*, *De outro modo que ser*. Virtudes por definição: **V21 Responsabilidade** (direta e central), **V32 Respeito**, **V26 Compaixão**. Restrição: além da saturação de universo/região/século, a prosa é tecnicamente difícil, o que eleva o custo de produzir evidência F1 com localização precisa e justificativa individualizada.

**18. Hillel, o Ancião** — `tradicoes-espirituais` | tradição judaica | antiguidade. Lacuna: tradição judaica + antiguidade não greco-chinesa. Virtudes por definição: **V21 Responsabilidade**, **V32 Respeito** (a regra de reciprocidade), **V34 Curiosidade** (o valor do estudo). Restrições, duas, documentadas: (a) **não há corpus autoral** — os ditos de Hillel chegam por compilações rabínicas (*Pirqei Avot*, Talmude Babilônico), o mesmo problema que a DEC-CUR-11 tratou com `nota` para Sócrates, Confúcio, Lao-Tsé e Epicteto; (b) **pendência registrada no ADR-CUR-03**: depende da DH-L-11. **Marcar: exige pesquisa adicional e uma decisão de modelagem prévia.**

**19. Carol Gilligan** — `psicologia-ciencias-humanas` | EUA, mulher | séc. XX. Lacuna: mulheres (3→4) + dá autor à `tradicao-etica-do-cuidado`, que hoje a nomeia e não tem habilitado. Corpus: *In a Different Voice* (1982). Fonte: **verificada** — citada nas entradas SEP "Feminist Ethics" (https://plato.stanford.edu/entries/feminism-ethics/) e "Chinese Ethics" (https://plato.stanford.edu/entries/ethics-chinese/). Restrição decisiva, e é um achado: **o catálogo de 48 virtudes não tem "Cuidado"** (§1.10). A `contribuicao` registrada é "Cuidado e relações", e por definição ela precisa ser traduzida em **V25 Empatia**, **V21 Responsabilidade** e **V47 Amor** — ou seja, a contribuição central de Gilligan **não tem virtude correspondente no catálogo**. Isso é lacuna do catálogo, não dela; mas enquanto persistir, a habilitação entrega menos do que parece.

**20. Iris Murdoch** — `filosofia-etica` (+ `literatura-artes` como qualificador) | Reino Unido, mulher | séc. XX. Lacuna: mulheres. Corpus: *The Sovereignty of Good* (1970) e os romances. Virtudes por definição, e aqui a correspondência é excelente: **V04 Atenção** (a definição do catálogo — "dirigir e sustentar a consciência sobre aquilo que se faz, observa ou escuta" — é praticamente a noção de *attention* dela, que ela própria herda de Simone Weil, já habilitada), **V44 Humildade**, **V26 Compaixão**, **V47 Amor**. **Ponto que precisa ser dito com clareza:** o universo principal registrado para Murdoch é `filosofia-etica`; `literatura-artes` é o **segundo**. Pela DEC-CUR-06, o motor lê **só o primeiro**. Logo **habilitar Iris Murdoch não fecha a lacuna de "Literatura e artes"** — e **não se deve reordenar os universos dela para que pareça fechar** (ver §2.3).

**21. Rabindranath Tagore** — `filosofia-etica` (+ `literatura-artes`) | sul da Ásia | séc. XIX/XX. Lacuna: sul da Ásia + a ponte séc. XIX→XX (1/26 no XIX). Corpus: *Sadhana* (1913, conferências explicitamente filosóficas), *Gitanjali*, ensaios sobre nacionalismo — boa parte em domínio público. Fonte: **verifiquei que a SEP não tem entrada dedicada a Tagore** (ele aparece só mencionado em outras entradas). Virtudes por definição: **V31 Fraternidade**, **V34 Curiosidade**, **V48 Contemplação**; "criatividade", que consta da `contribuicao`, **não é virtude do catálogo**. Mesma observação de Murdoch: universo principal é `filosofia-etica`, logo **não fecha `literatura-artes`**. **Marcar: exige pesquisa adicional** (o Documento 14 §7.2 o mantém como candidato de pesquisa).

**22. Toni Morrison** — **`literatura-artes`** | EUA, afro-americana, mulher | séc. XX. Lacuna: **tripla e relevante** — universo `literatura-artes` (0/26), tipo `voz-literaria-artistica` (0), mulheres. Virtudes por definição: **V32 Respeito** (dignidade), **V31 Fraternidade**; "memória", que consta da `contribuicao`, **não é virtude do catálogo**. Restrições, e o próprio Documento 14 §7.3 as registra: (a) corpus integralmente sob direito autoral, o que colide com a necessidade de localização e com §11.6; (b) **"não reduzir romances a lições morais"** — a ambiguidade moral é o ponto da obra, e relações virtude-a-virtude são, nela, metodologicamente mais frágeis do que num tratado. **Marcar: exige pesquisa adicional**, por obra, personagem e situação narrativa, como manda a §11.

**23. Clarice Lispector** — **`literatura-artes`** | América Latina (Brasil), mulher | séc. XX. Lacuna: **quádrupla** — `literatura-artes` + `voz-literaria-artistica` + América Latina + mulheres, e o original é em português. Virtudes por definição: **V04 Atenção**, **V25 Empatia**, **V33 Humildade intelectual** — todas por **interpretação**, nenhuma por doutrina. Restrições idênticas às de Morrison, com o `cuidado` já registrado: "preservar ambiguidade; não converter personagens em diagnósticos". **Marcar: exige pesquisa adicional.**

### Faixa C — pertinência ou modelagem pendente antes de qualquer decisão

**24. Ailton Krenak** — `filosofia-etica` | **povos indígenas** + América Latina | séc. XX/XXI. Lacuna: **povos indígenas 0/26** e América Latina 0/26 — duas das cinco ausências totais. É, nesse sentido, um dos nomes mais importantes da lista. Mas a `contribuicao` registrada é "Relação entre humanidade e natureza", e **nenhuma das 48 virtudes trata de relação com a natureza, interdependência ou responsabilidade ecológica** (§1.10). Por definição, só se chega a **V21 Responsabilidade** e **V32 Respeito** por ponte interpretativa, que seria no máximo F3. Agrava: em *Ideias para adiar o fim do mundo* ele **critica** a noção de humanidade compartilhada que fundamenta V31 — ou seja, forçar o encaixe distorceria o autor. **Marcar: exige pesquisa adicional, e possivelmente uma decisão sobre o catálogo de virtudes antes da decisão sobre ele.** Não recomendo habilitação apoiada numa relação que o próprio autor contesta.

**25. Davi Kopenawa** — `filosofia-etica` | **povos indígenas** (Yanomami) | séc. XX/XXI. Lacuna: povos indígenas. Mesmo problema de pertinência de Krenak, mais dois específicos: (a) **a coautoria com Bruce Albert é pendência registrada (DH-T-14 no ADR-CUR-03)** — *A queda do céu* é obra em diálogo autoral, e o tipo `pensador-individual` atribuído a ele é justamente o que está em discussão; (b) parte do que o livro transmite é conhecimento xamânico coletivo yanomami, e tratá-lo como corpus autoral individual é precisamente o que o Documento 14 §8 adverte não fazer ("não homogeneizar povos indígenas"). **Marcar: exige a DH-T-14 resolvida antes de qualquer avaliação de mérito.**

**26. Nāgārjuna** — `tradicoes-espirituais` | sul da Ásia | antiguidade. Lacuna: sul da Ásia + tradições espirituais. Fonte: **verificada** — SEP tem entradas "Madhyamaka" (https://plato.stanford.edu/entries/madhyamaka/) e "Ethics in Indian Buddhism". Restrição: a `contribuicao` registrada — "Vacuidade, interdependência e caminho do meio" — é **metafísica e epistemologia**, não ética da virtude. Por definição, chega-se a **V33 Humildade intelectual** e, com esforço, a **V05 Abertura intelectual**; nada mais. Observação construtiva: se o objetivo for virtude, a obra pertinente dele não é o *Mūlamadhyamakakārikā* mas o *Ratnāvalī* ou a *Suhṛllekha*, que tratam de generosidade e conduta — e isso **muda a obra, não a classificação**. **Marcar: exige pesquisa adicional** para identificar a obra pertinente. Śāntideva resolve a mesma lacuna geográfica com pertinência muito maior.

**27. Carl Rogers** — `psicologia-ciencias-humanas` | EUA | séc. XX. **Pertinência por definição altíssima**: **V25 Empatia** (direta), **V35 Sinceridade** (congruência), **V32 Respeito** (consideração positiva incondicional). **Diversidade: zero.** EUA, séc. XX, `psicologia-ciencias-humanas` — o acervo já tem 4 habilitados nesse universo, 11 no séc. XX e 4 norte-americanos. Acrescenta-se o `cuidado` do Documento 14 §8: "não converter teoria em aconselhamento clínico". **INTERPRETAÇÃO: é um bom candidato curatorial e um candidato ruim de diversidade. Vale habilitar por mérito, se for o caso — e não contar isso como ganho de diversidade.**

**28. John Dewey** — `filosofia-etica` | EUA | séc. XX. Virtudes por definição: **V34 Curiosidade**, **V05 Abertura intelectual**, **V48 Contemplação** (via *Art as Experience*). Corpus imenso e bem editado; fonte SEP existe. **Diversidade: zero** — EUA, séc. XX, `filosofia-etica`. Mesma leitura de Rogers: mérito pedagógico sim, diversidade não.

## 2.2 Síntese da Parte 2

**FATO DOCUMENTADO.** Dos 28 candidatos:

- **4** têm `literatura-artes` como universo principal e são, portanto, os únicos que fecham a lacuna que a regra de diversidade lê: **Tiruvalluvar, Rumi, Toni Morrison, Clarice Lispector**. Três dos quatro exigem pesquisa adicional (autoria/datação em Tiruvalluvar; disciplina de fonte em Rumi; direito autoral e método em Morrison e Lispector).
- **13** exigem pesquisa adicional ou decisão de modelagem antes de qualquer avaliação de mérito: Ibn Miskawayh (fonte de referência), Tiruvalluvar (DH-T-20 + autoria), Rumi (fontes apócrifas), Ambedkar (fonte de referência), Lélia Gonzalez (corpus disperso + pertinência), Thich Nhat Hanh (corpus/direito autoral), Hillel (DH-L-11 + corpus de transmissão), Mêncio (DH-L-11), Tagore (§7.2 + pertinência parcial), Morrison e Lispector (§7.3 + direito autoral), Krenak (pertinência ao catálogo), Kopenawa (DH-T-14), Nāgārjuna (obra pertinente).
- **2** têm pertinência forte e ganho de diversidade nulo: **Carl Rogers** e **John Dewey**.
- **0** candidatos são `tradicao-corpus` ou `escola-corrente`. A camada de tradições não tem candidato nenhum, apesar de 6 das 14 tradições estarem sem vínculo.

**JUÍZO, declarado como tal.** Se eu tivesse de recomendar uma ordem de trabalho — e não de habilitação, que é decisão humana — ela seria: Gyekye, Al-Ghazali, Śāntideva, Tiruvalluvar, Freire, Ibn Miskawayh, Maimônides, Rumi. Esses oito cobrem África, mundo islâmico (duas escolas distintas), sul da Ásia (duas tradições distintas), América Latina, tradição judaica, Idade Média, antiguidade não greco-chinesa e — com Tiruvalluvar e Rumi — o universo `literatura-artes` e o tipo `voz-literaria-artistica`, que hoje não têm nenhum habilitado.

## 2.3 Dois avisos que a Parte 2 obriga a registrar

**Aviso 1 — não reordenar universos para melhorar estatística.** Três candidatos têm `literatura-artes` como **segundo** universo: Iris Murdoch, Rabindranath Tagore e (como segundo de `tradicoes-espirituais`) Rumi — este último já tem `literatura-artes` em primeiro. Reordenar os universos de Murdoch ou Tagore para que apareçam como vozes de literatura e artes seria **falsificação**: alteraria a entrada da regra de diversidade (DEC-CUR-07), mudaria a seleção e, com ela, os snapshots v1/v2/v2.1, que o protocolo §10 lista como invariantes técnicos. **Não proponho nenhuma reordenação.** O mesmo vale, com mais força ainda, para quem já está habilitado: **não proponho reclassificar Drucker, Musashi, Simone Weil, Popper, Feynman, Franklin ou o Dalai Lama.** Os casos híbridos já estão tratados por `nota`, e esse foi o caminho aprovado.

**Aviso 2 — diversidade não é cota preenchida com nome famoso.** Dois dos candidatos com maior reconhecimento público da lista (Toni Morrison e Thich Nhat Hanh) são, metodologicamente, dos mais difíceis: corpus sob direito autoral integral, com os cuidados do Documento 14 §7.3 e §11.6 expressamente registrados. Dois dos menos conhecidos no Brasil (Ibn Miskawayh e Tiruvalluvar) são os de **maior** pertinência pela definição do catálogo, porque suas obras são literalmente organizadas por virtudes. **Fama e pertinência não estão correlacionadas aqui.**

---

# PARTE 3 — NOMES NOVOS PROPOSTOS PARA LACUNAS NÃO COBERTAS PELOS 28

## 3.0 Quais lacunas os 28 NÃO cobrem

**FATO DOCUMENTADO**, a partir das medições da Parte 1 e da composição medida dos candidatos:

| Lacuna não coberta pelos 28 | Evidência |
|---|---|
| África fora de Gana e fora da filosofia acadêmica | Os 2 candidatos africanos são Gyekye e Wiredu: mesmo país, mesma tradição akan, mesma geração, mesmo universo |
| **Nenhuma mulher africana, do mundo islâmico, do sul ou do leste da Ásia, ou indígena** | Das 6 candidatas, 5 são do Atlântico Norte e 1 é brasileira |
| Idade Média europeia com voz feminina | 0 entre os 26 habilitados e 0 entre os 28 candidatos (os 4 medievais candidatos são homens, 3 deles não europeus) |
| África antes do século XX | 0 habilitados, 0 candidatos |
| Povos indígenas com corpus histórico anterior ao séc. XX | Krenak e Kopenawa são ambos brasileiros contemporâneos |
| Leste asiático com universo principal `literatura-artes` | 0 habilitados, 0 candidatos |
| Ética do cuidado além de Gilligan | O Documento 14 §8 nomeia Noddings, Tronto e Kittay; nenhum é candidato |
| Século XIX | 1/26 habilitados; 1/28 candidatos (Tagore, a cavaleiro do XIX/XX) |

## 3.1 Os dez nomes

Pesquisei em fontes acadêmicas abertas. Cada nome traz: corpus identificável; fonte verificável; virtudes pertinentes **pela definição do catálogo**; o que falta para sustentar a inclusão; e **o que a inclusão não resolve** — porque omitir isso seria vender a diversidade como resolvida.

---

**1. Shaaban Robert (1909–1962) — Tanganica/Tanzânia, suaíli**
Fecha: **África oriental** (0/26), **universo `literatura-artes`** (0/26), **tipo `voz-literaria-artistica`** (0 habilitados), **século XX africano** — quatro lacunas, e com vocabulário de virtude próprio.
Corpus: *Utubora Mkulima*, *Kusadikika*, *Adili na Nduguze*, *Koja la Lugha*, *Siku ya Watenzi Wote*, *Maisha Yangu na Baada ya Miaka Hamsini*.
Fonte **verificada por leitura direta**: Stanford Encyclopedia of Philosophy, entrada **"Shaaban Robert's Virtue Ethics"**, por Dismas Masolo, publicada em 24/09/2026 — https://plato.stanford.edu/entries/shaaban-robert-ethics/. A entrada nomeia o aparato moral dele: *utu* e *utu bora* (personalidade/humanidade ideal), *hekima* (sabedoria), *adili* (retidão) e *haki* (justiça) no topo, mais *kipimo* (moderação), *ushujaa* (coragem), *hisani* (bondade), *amani* (paz), *imani* (confiança/fé), *mapenzi* (amor), *elimu* (saber), e as quatro virtudes cardinais de tradição islâmica (*wiqāh*, *ṣidq*, *iffah*, *ʿadl*).
Virtudes do catálogo, por definição: **V18 Justiça** (*haki*/*ʿadl*), **V02 Sabedoria** (*hekima*), **V09 Moderação** e **V06 Temperança** (*kipimo*/*iffah*), **V12 Coragem** (*ushujaa*), **V19 Honestidade** (*ṣidq*), **V31 Fraternidade** (*utu*), **V47 Amor** (*mapenzi*), **V46 Fé** (*imani*).
Falta: edição de referência e **tradução** — o corpus é em kiswahili e não localizei tradução para o português; sem tradutor identificado, o teto de evidência é F2 (protocolo §3).
**Não resolve:** não é mulher; não resolve a ausência de África austral nem de África pré-colonial; e a barreira de língua é real, não decorativa.

---

**2. Marguerite Porete (m. 1310) — França, beguina**
Fecha: **Idade Média** (1/26), **mulher medieval** (0 no acervo e 0 entre os candidatos), **tradições espirituais** (1/26), com **obra titulada de autoria própria** — ao contrário da maioria das mulheres medievais citadas.
Corpus: *Le Mirouer des simples âmes anienties* (*O Espelho das Almas Simples*), com edições críticas modernas.
Fonte **verificada por leitura direta**: SEP, "Medieval Philosophy", §2.9 "Women in Medieval Philosophy" (primeira publicação 14/09/2022, revisão substantiva 19/12/2024) — https://plato.stanford.edu/entries/medieval-philosophy/ — que a nomeia com o título da obra e registra que foi queimada pela Inquisição.
Virtudes, por definição: **V48 Contemplação**, **V44 Humildade**, **V47 Amor**, **V42 Autonomia** (a autonomia da alma diante da autoridade institucional é, nela, o ponto — e foi a acusação).
Falta: fixar edição crítica e tradução; e uma decisão editorial sobre como tratar uma obra condenada sem transformar a condenação em lição moral.
**Não resolve:** é Europa, que já domina o acervo; o texto é apofático e místico, resiste a listas de virtudes; e a execução dela por heresia é fato histórico que o produto tem de **declarar**, não moralizar (protocolo §6: afirmação de fé não é confirmada nem refutada pela historiografia).

---

**3. Hildegarda de Bingen (1098–1179) — Renânia, abadessa**
Fecha: **Idade Média**, **mulher**, **tradições espirituais**, e — pela música e pelo drama — faz ponte com `literatura-artes`.
Corpus: *Scivias*; *Liber vitae meritorum* (*Livro dos Méritos da Vida*), que é **estruturado como confronto entre virtudes e vícios**; *Ordo virtutum*, drama litúrgico cujas personagens **são as Virtudes**.
Fonte **verificada por leitura direta**: SEP, "Medieval Philosophy" §2.9, que a identifica como abadessa aristocrata com escritos de medicina, ciência natural e visões interpretadas (1098–1179). **Verifiquei que não existe entrada dedicada a ela na SEP** e não localizei entrada na IEP — **declarar isso**.
Virtudes, por definição: **V38 Disciplina**, **V06 Temperança**, **V44 Humildade**, **V13 Fortaleza**, **V48 Contemplação**.
Falta: fonte acadêmica de referência dedicada (há bibliografia abundante, mas não enciclopédia aberta de primeira linha); edição e tradução; e cuidado com a atribuição musical.
**Não resolve:** Europa outra vez; e o fato de a obra nascer de visões relatadas exige o rótulo do protocolo §6 — o produto descreve o que a fonte sustenta e para.

---

**4. Felipe Guaman Poma de Ayala (c. 1535 – depois de 1615) — Peru, autor indígena andino**
Fecha: **povos indígenas** (0/26) com **corpus histórico documentado**, **América Latina** (0/26), **período colonial** (vão entre 1274 e 1584 e o século XVII, hoje vazios), e traz uma voz indígena que **não é do século XXI**.
Corpus: *El primer nueva corónica y buen gobierno* (1615), manuscrito autógrafo de ~1.200 páginas com ~400 desenhos do próprio autor.
Fonte **verificada por busca**: Biblioteca Real da Dinamarca, manuscrito **GKS 2232 4º**, com **fac-símile digital completo e transcrição anotada livremente acessíveis** em https://poma.kb.dk (fac-símile on-line desde maio de 2001; versão pesquisável desde agosto de 2004; a biblioteca registra que fez a digitalização porque os fac-símiles impressos, a partir do de Paris de 1936, eram retocados). Há também formulário de candidatura à Memória do Mundo da UNESCO. **Termos de reuso das imagens: NÃO CONFIRMADO** — a biblioteca remete pedidos ao Departamento de Manuscritos.
Virtudes, por definição: **V18 Justiça** e **V22 Equidade** (o *buen gobierno* é literalmente um tratado de justiça administrativa), **V19 Honestidade**, **V32 Respeito**, **V21 Responsabilidade**.
Falta: edição crítica e tradução para o português; e uma leitura acadêmica que sustente as relações — a bibliografia é grande e o texto, de leitura difícil (espanhol de 1615 com quíchua).
**Não resolve:** não é mulher; e — ponto que não deve ser escondido — é um autor **indígena escrevendo dentro do gênero e da moldura cristã do colonizador**, endereçado ao rei de Espanha. Representa o pensamento andino **em negociação com** a ordem colonial, não fora dela. Isso tem de constar da ficha.

---

**5. Nel Noddings (1929–2022) — EUA**
Fecha: a **`tradicao-etica-do-cuidado`**, que o Documento 14 §8 manda estruturar e que hoje tem apenas Gilligan em `autoresRelacionados`, nenhum habilitado; e **mulheres** (3/26).
Corpus: *Caring: A Feminine Approach to Ethics and Moral Education* (1984), *The Challenge to Care in Schools* (1992).
Fonte **verificada**: citada na entrada SEP "Feminist Ethics" (Norlock e Pascoe) — https://plato.stanford.edu/entries/feminism-ethics/ — e na entrada "Chinese Ethics" (David Wong), que cita expressamente "the feminist ethic of care articulated by Carol Gilligan (1982) and Nel Noddings (1984)". Entrada dedicada na SEP: **NÃO CONFIRMADA**.
Virtudes, por definição: **V25 Empatia**, **V21 Responsabilidade**, **V04 Atenção**, **V47 Amor**.
Falta: entrada acadêmica de referência dedicada; e decidir se, sem uma virtude de "Cuidado" no catálogo, vale habilitar a teórica do cuidado.
**Não resolve:** **ganho de diversidade geográfica, de universo e de período: zero** — EUA, século XX, `psicologia-ciencias-humanas`, exatamente onde o acervo já tem 4 habilitados. E não resolve o problema de fundo: a contribuição central dela **não tem virtude correspondente nas 48** (§1.10). Proponho-a por ser a lacuna de tradição que o Documento 14 nomeia explicitamente, e digo com clareza que ela não é um ganho de diversidade.

---

**6. Mogobe B. Ramose (1948– ) — África do Sul**
Fecha: **África austral**, e representa a tradição **Ubuntu** por quem a ela pertence — o Documento 14 §8 nomeia "Debates Akan, Ubuntu e outras tradições identificadas", e hoje `tradicao-filosofias-africanas` está com `autoresRelacionados: []` e `registrosNoCatalogo: []`.
Corpus: *African Philosophy through Ubuntu* (1999).
Fonte **parcialmente verificada por busca**: debate revisado por pares no *South African Journal of Philosophy* (troca Bewaji–Ramose, 2003) e leitura crítica de Maris (2020) no mesmo periódico; repositórios institucionais sul-africanos (UWC, UKZN) com dissertações que discutem a obra; registro de que tribunais sul-africanos invocaram ubuntu. **Não localizei entrada dedicada na SEP nem na IEP sobre Ubuntu ou sobre Ramose — declarar.**
Virtudes, por definição: **V31 Fraternidade** (*umuntu ngumuntu ngabantu*, "uma pessoa é pessoa através de outras pessoas", mapeia na definição "reconhecer a humanidade compartilhada e agir com solidariedade"), **V32 Respeito**, **V18 Justiça**.
Falta: fonte enciclopédica aberta de primeira linha; e leitura que ligue ubuntu a virtudes **individuais** — a bibliografia que achei trata de justiça, direito e crítica do racismo filosófico, não de ética da virtude. **Marcar como exigindo pesquisa adicional.**
**Não resolve:** não é mulher; é autor vivo, com corpus sob direito autoral; e há controvérsia acadêmica real sobre se ubuntu é filosofia sistemática ou ethos cultural — **CONTESTADO**, a ficha tem de registrar o debate.

---

**7. Murasaki Shikibu (c. 973 – depois de 1014) — Japão, corte Heian**
Fecha: **quatro lacunas de uma vez** — **Idade Média** (1/26), **mulher** (3/26), **universo `literatura-artes`** (0/26) e **tipo `voz-literaria-artistica`** (0), tudo isso no **leste asiático**, que hoje só tem vozes masculinas (Confúcio, Lao-Tsé, Musashi).
Corpus: *Genji monogatari* (*O Romance de Genji*) e o *Diário*; traduções para o português existem, **edição e tradutor a confirmar**.
Fonte: **NÃO CONFIRMADO.** Não localizei entrada na SEP nem na IEP sobre ela ou sobre o *Genji* como obra de pensamento moral; a bibliografia acadêmica de literatura japonesa é vasta, mas **não a verifiquei nesta auditoria**. Esta é a proposta com a base de fonte mais fraca das dez, e digo isso de frente.
Virtudes, por definição e **sempre por interpretação**: **V04 Atenção**, **V25 Empatia**, **V07 Paciência**, **V48 Contemplação**.
Falta: fonte acadêmica aberta; edição e tradução identificadas; e um método, porque o *Genji* é romance, não tratado.
**Não resolve:** **não** entrega doutrina moral mapeável — o Documento 14 §11.3 manda distinguir personagem, narrador e posição da autora, e qualquer relação aqui é **F3 na melhor das hipóteses**. Proponho-a porque é o único nome que fecha quatro lacunas simultâneas; não proponho que seja fácil.

---

**8. Zärʾa Yaʿəqob / Zera Yacob (*Ḥatäta*, atribuído a 1667) — Etiópia**
Fecha: **África antes do século XX** (0 habilitados, 0 candidatos) e o **século XVII**, hoje vazio.
Corpus: *Ḥatäta* (tratado em gueeze), com um segundo *Ḥatäta* atribuído a Walda Heywat.
Fonte **parcialmente verificada por busca**: volume acadêmico da De Gruyter organizado por Lea Cantor, Jonathan Egid e Fasil Merawi (2023), dedicado aos *Ḥatätas* e à questão de autoria; literatura anterior de Claude Sumner, Amsalu Aklilu e Alemayehu Moges. **Verifiquei que não há entrada na SEP.**
Virtudes, por definição: **V36 Amor à verdade**, **V05 Abertura intelectual**, **V33 Humildade intelectual**, **V30 Tolerância**.
**O que falta é decisivo, e é por isso que este nome entra como declaração, não como proposta de habilitação: a autoria está CONTESTADA.** Carlo Conti Rossini contestou-a em 1920, sugerindo falsificação por um missionário capuchinho do século XIX; Eugen Mittwoch acrescentou argumentos linguísticos em 1934. Amsalu Aklilu e Alemayehu Moges defenderam origem etíope com base no tom secular, na sintaxe e no uso particular do gueeze; Claude Sumner apontou padrões distintos de citação bíblica como indício de dupla autoria. A disputa **não está encerrada**.
**Não resolve:** não é mulher; não resolve África subsaariana ocidental ou austral; e, enquanto a autoria estiver em disputa, habilitar como `pensador-individual` seria afirmar o que a historiografia não afirma. **Recomendo DECLARAR esta lacuna e este nome, sem preencher agora.**

---

**9. Sor Juana Inés de la Cruz (1648–1695) — Nova Espanha (México)**
Fecha: **América Latina** (0/26), **mulher** (3/26), **século XVII**, e — pela poesia — faz ponte com `literatura-artes`.
Corpus: *Respuesta a Sor Filotea de la Cruz* (1691), defesa fundamentada do direito da mulher ao estudo; *Primero sueño*; *Carta atenagórica*. **Em domínio público, em espanhol.**
Fonte **verificada por busca**: nomeada como figura icônica na entrada SEP "Latin American Feminism" — https://plato.stanford.edu/entries/feminism-latin-america/ — e seu pensamento epistemológico é discutido na entrada SEP "Philosophy of Science in Latin America" — https://plato.stanford.edu/entries/phil-science-latin-america/. Entrada dedicada: **NÃO CONFIRMADA**.
Virtudes, por definição: **V34 Curiosidade** ("disposição para investigar, perguntar e ampliar o conhecimento sobre o mundo" — é exatamente o objeto da *Respuesta*), **V42 Autonomia**, **V33 Humildade intelectual**, **V12 Coragem**, **V36 Amor à verdade**.
Falta: edição e tradução para o português identificadas; e definir o universo principal, porque ela é simultaneamente poeta e autora de prosa argumentativa — decisão editorial, não minha.
**Não resolve:** **não é indígena**: é criolla, religiosa professa, dentro da ordem colonial e da Igreja. Fecha América Latina e mulher, **não** fecha povos indígenas. E a *Respuesta* não deve ser lida como feminismo moderno sem que a ficha registre a distância histórica.

---

**10. Chinua Achebe (1930–2013) — Nigéria, igbo**
Fecha: **África ocidental fora da filosofia acadêmica**, **universo `literatura-artes`** (0/26), **tipo `voz-literaria-artistica`** (0).
Corpus: *Things Fall Apart* (1958, traduzido no Brasil), *Arrow of God*, e os ensaios de *Hopes and Impediments*, incluindo "An Image of Africa", sua crítica a Conrad.
Fonte: **NÃO CONFIRMADO** na SEP/IEP; a bibliografia crítica acadêmica é abundante e os ensaios dele são fonte primária de posição explícita, mas **não verifiquei fonte enciclopédica aberta nesta auditoria**.
Virtudes, por definição e por interpretação: **V32 Respeito**, **V18 Justiça**, **V12 Coragem**, **V20 Integridade**.
Falta: fonte acadêmica aberta; e método por obra e personagem, como manda o Documento 14 §11.
**Não resolve:** corpus sob direito autoral integral; não é mulher; e — o ponto central — *Things Fall Apart* é construído para **recusar** a leitura moralizante: Okonkwo não é exemplo de virtude nem de vício. O cuidado que o Documento 14 §7.3 registra para Morrison vale igual aqui. Proponho-o como voz literária africana; não proponho que ele entregue preceitos.

## 3.2 Um nome que eu recomendo explicitamente NÃO incluir

**Rābiʿa al-ʿAdawiyya (séc. VIII–IX) — Basra, mística sufi.**
Seria uma inclusão tentadora: fecha **mulher**, **mundo islâmico**, **antiguidade/medievo** e **tradições espirituais** de uma só vez, e é um nome com reconhecimento público amplo. Não a proponho.
**FATO DOCUMENTADO, verificado por leitura direta:** a entrada "Medieval Philosophy" da SEP, §2.9, registra que **não há poemas sob o nome dela que possam ser atribuídos com segurança**. O que circula como "Rābiʿa" chega por hagiografia posterior, sobretudo ʿAṭṭār, séculos depois.
**JUÍZO.** Incluí-la seria exatamente o que o prompt adverte: cota preenchida com nome famoso, sem corpus acessível, piorando o acervo — e, pior, obrigaria a inventar ou a citar como dela passagens que a academia não lhe atribui, o que o protocolo §5 proíbe. A lacuna que ela fecharia é real. **Recomendo declará-la, não preenchê-la com ela.**

---

# 4. LACUNAS QUE RECOMENDO APENAS DECLARAR, SEM PREENCHER AGORA

Nomeando-as explicitamente, como o prompt pede. "Declarar" significa: registrar a ausência no documento de curadoria e na interface, com a razão, sem habilitar ninguém para fechá-la por ora.

1. **Mulher do mundo islâmico.** 0 no acervo, 0 entre os 28 candidatos, 0 entre as minhas 10 propostas. O nome óbvio (Rābiʿa) não tem corpus atribuível (§3.2). Preencher mal é pior que declarar.
2. **Mulher do sul da Ásia.** 0 em todos os recortes. Pistas para pesquisa futura, todas **NÃO CONFIRMADAS** nesta auditoria: Pandita Ramabai (*The High-Caste Hindu Woman*, 1887 — autoria própria, século XIX, domínio público); o *Therīgāthā* (que seria `tradicao-corpus`, não pessoa); as poetas bhakti Akka Mahadevi e Mirabai (atribuição de corpus por transmissão oral, mesmo problema de Rābiʿa em grau menor).
3. **Mulher africana.** 0 em todos os recortes, inclusive nas minhas propostas. Declarar.
4. **Mulher indígena.** 0 em todos os recortes. Declarar — e notar que os dois candidatos indígenas (Krenak, Kopenawa) são homens.
5. **Século XIX.** 1/26 habilitados (Mill). Nenhuma das minhas propostas o preenche, e dos 28 candidatos só Tagore encosta nele. Declarar como lacuna de período aberta.
6. **África antes do século XX.** O único nome que encontrei com corpus identificável é Zera Yacob, com autoria **CONTESTADA** desde 1920 (§3.1 nº 8). Declarar a lacuna **e** a controvérsia; não habilitar enquanto a disputa estiver aberta.
7. **Gestão, estratégia e artes práticas sem universo adequado.** Confirmado em §1.9 nº 8: nenhum dos 5 universos do Documento 14 §4 cobre o campo de Drucker e de Musashi, que estão acomodados por `nota` de caso híbrido. Declarar como limitação conhecida da taxonomia v1. **Não reclassificar ninguém** e **não criar universo novo** sem decisão humana que avalie impacto em schema, interface, seleção e snapshots (protocolo §10).
8. **Tipo `escola-corrente` sem nenhum habilitado, e 6 das 14 tradições sem vínculo algum.** `tradicao-judaismo`, `tradicao-islamismos`, `tradicao-daoismos`, `tradicao-filosofias-africanas`, `tradicao-pensamentos-indigenas` e `tradicao-filosofias-latino-americanas` têm `autoresRelacionados` **e** `registrosNoCatalogo` vazios. Declarar. Separadamente, propor como **decisão humana isolada** a correção dos dois vínculos faltantes que os próprios dados sustentam: `lao-tse` em `tradicao-daoismos` e `confucio` em `registrosNoCatalogo` de `tradicao-confucionismos` (§1.5). Fonte: os próprios arquivos do repositório.
9. **O catálogo de 48 virtudes não tem "Cuidado" nem virtude de interdependência / relação com a natureza.** (§1.10.) É a razão pela qual Gilligan, Krenak e Kopenawa — três nomes que fechariam lacunas grandes — têm a pior correspondência por definição. **Declarar como limitação do catálogo de virtudes, não dos candidatos.** Alterar o catálogo está fora do escopo da curadoria e teria impacto em `virtues.json`, nas 189 relações, nas famílias, nas dimensões e nos snapshots.
10. **Virtudes com voz única.** V11 Equanimidade (só Dalai Lama), V28 Gratidão (só Sêneca), V46 Fé (só Tomás de Aquino). Declarar como fragilidade de cobertura: a suspensão de uma única relação deixaria a virtude sem voz.
11. **Universo `literatura-artes` e tipo `voz-literaria-artistica` sem nenhum habilitado.** Esta é a única lacuna desta lista que eu **não** recomendo apenas declarar: há 4 candidatos já registrados que a fecham (Tiruvalluvar, Rumi, Morrison, Lispector) e 4 propostas minhas (Shaaban Robert, Murasaki, Achebe, e Sor Juana por ponte). Recomendo tratá-la como **próximo trabalho de curadoria**, não como ausência a declarar.

---

# 5. LIMITAÇÕES DESTE RELATÓRIO

Entram no relatório, como manda o protocolo §11.

1. **Não executei testes, typecheck nem build.** Este trabalho não alterou nenhum arquivo do repositório, portanto não havia o que verificar. Nenhum arquivo protegido foi tocado. Confirmo que não alterei `thinkers.json`, `classificacao.json`, `candidatos.json`, `tradicoes.json`, `thinker-virtues.json`, `virtues.json` nem qualquer snapshot.
2. **Gênero, origem e período são atribuição externa minha** (§0.2, §0.3), não dado do acervo. Qualquer outro critério produz outros números. O critério está declarado para que possa ser contestado.
3. **Não verifiquei todas as fontes que cito.** Verificadas por leitura direta da página: SEP "African Ethics" (autoria de Gyekye), SEP "Shaaban Robert's Virtue Ethics" (conteúdo e vocabulário de virtudes), SEP "Medieval Philosophy" §2.9 (mulheres medievais e a ausência de corpus de Rābiʿa), SEP "al-Ghazali", SEP "Śāntideva", SEP "Philosophy of Liberation", SEP "Latin American Feminism", SEP "Feminist Ethics", SEP "Chinese Ethics", e a inexistência de entradas SEP para Ambedkar, Tagore, Christine de Pizan (404), Hildegarda, Ibn Miskawayh e Zera Yacob. Verificadas por busca, sem abrir a página-fonte: poma.kb.dk / GKS 2232 4º; o debate Ramose no *South African Journal of Philosophy*; o volume De Gruyter sobre os *Ḥatätas*; a indicação de entrada IEP sobre Paulo Freire. **Não verificadas: Murasaki Shikibu, Chinua Achebe, Maimônides e Tiruvalluvar** — marcadas NÃO CONFIRMADO no corpo do texto.
4. **Não avaliei a qualidade individual das 189 relações nem das 49 evidências.** Esse é objeto de outra frente (DEC-CUR-08). Medi concentração e cobertura, não fundamentação. Nenhum F1–F4 foi atribuído por mim.
5. **Nenhuma relação, status, flag `council`, peso, critério, universo ou snapshot foi alterado ou proposto para alteração automática.** As duas correções de vínculo que proponho (§1.5, §4 nº 8) são decisões humanas isoladas, com a fonte sendo os próprios dados.
