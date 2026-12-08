# Matriz evolutiva de fontes e qualidade documental

| Campo | Valor |
|---|---|
| Data da geração | 2026-12-07 |
| Finalidade | Acompanhar as obras e referências do acervo, o que foi conferido e o que falta. |
| Geração | Arquivo gerado a partir dos dados do repositório por `scratchpad/fase4/gerar-matrizes.mjs`. Não editar à mão: regerar. |
| Natureza | Inventário de acompanhamento. Não altera dado, status nem classificação. |

Uma obra ligada a um autor **não** fundamenta cada virtude dele. A coluna `Em evidência` conta quantas evidências citam a obra.

## 1. Obras do catálogo

| ID | Título | Autor | Relações que a citam | Em evidência | Procedência registrada |
|---|---|---|---|---:|---|
| W01 | Ética a Nicômaco | aristoteles | 30 | 30 | Referências dos Documentos 03 e 04 |
| W02 | A República | platao | 10 | 9 | Referências dos Documentos 03 e 04 |
| W03 | Protágoras | platao | 10 | 0 | Referências dos Documentos 03 e 04 |
| W04 | Manual | epicteto | 4 | 0 | Referências dos Documentos 03 e 04 |
| W05 | Cartas a Lucílio | seneca | 6 | 0 | Referências dos Documentos 03 e 04 |
| W06 | Meditações | marco-aurelio | 12 | 0 | Referências dos Documentos 03 e 04 |
| W07 | Suma Teológica | tomas-de-aquino | 10 | 0 | Referências dos Documentos 03 e 04 |
| W08 | Tratado das Virtudes (Suma Teológica, I-II, qq. 49–67) | tomas-de-aquino | 10 | 0 | Referências dos Documentos 03 e 04 |
| W09 | Analectos | confucio | 18 | 0 | Referências dos Documentos 03 e 04 |
| W10 | Tao Te Ching | lao-tse | 3 | 0 | Referências dos Documentos 03 e 04 |
| W11 | Bhagavad Gita | bhagavad-gita | 1 | 0 | Referências dos Documentos 03 e 04 |
| W12 | Textos budistas sobre as Paramitas | tradicoes-budistas | 11 | 0 | Referências dos Documentos 03 e 04 |
| W13 | Fundamentação da Metafísica dos Costumes | kant | 7 | 0 | Referências dos Documentos 03 e 04 |
| W14 | Carta sobre a Tolerância | john-locke | 2 | 0 | Referências dos Documentos 03 e 04 |
| W15 | Sobre a Liberdade | john-stuart-mill | 3 | 0 | Referências dos Documentos 03 e 04 |
| W16 | Uma Teoria da Justiça | john-rawls | 2 | 0 | Referências dos Documentos 03 e 04 |
| W17 | A Arte de Amar | erich-fromm | 2 | 0 | Referências dos Documentos 03 e 04 |
| W18 | Em Busca de Sentido | viktor-frankl | 3 | 0 | Referências dos Documentos 03 e 04 |
| W19 | Rápido e Devagar | daniel-kahneman | 3 | 0 | Referências dos Documentos 03 e 04 |
| W20 | Pensando em Sistemas | donella-meadows | 3 | 0 | Referências dos Documentos 03 e 04 |
| W21 | Antifrágil | nassim-taleb | 2 | 0 | Referências dos Documentos 03 e 04 |

## 2. Referências-base

O identificador está no campo `workId`, que **não** guarda ID de obra de `works.json`: os 12 valores são do padrão `REF-*`. O nome do campo é enganoso e está registrado como divergência.

| workId | Pessoa | Referência | Relação com a pessoa |
|---|---|---|---|
| REF-SOC-01 | socrates | Apologia de Sócrates | source_witness_for |
| REF-SOC-02 | socrates | Memorabilia | source_witness_for |
| REF-SOC-03 | socrates | As Nuvens | source_witness_for |
| REF-MUS-01 | musashi | The Book of Five Rings | autor_de |
| REF-WEI-01 | simone-weil | Gravity and Grace | autor_de |
| REF-FEY-01 | richard-feynman | "Surely You're Joking, Mr. Feynman!": Adventures of a Curious Character | autor_de |
| REF-FEY-02 | richard-feynman | The Character of Physical Law | autor_de |
| REF-POP-01 | karl-popper | The Logic of Scientific Discovery | autor_de |
| REF-STE-01 | edith-stein | On the Problem of Empathy | autor_de |
| REF-FRA-01 | benjamin-franklin | The Autobiography of Benjamin Franklin | autor_de |
| REF-DRU-01 | peter-drucker | The Effective Executive | autor_de |
| REF-DAL-01 | dalai-lama | Ethics for the New Millennium | autor_de |

## 3. Edições e traduções usadas nas evidências

| Edição | Tradutor | Evidências |
|---|---|---:|
| The Internet Classics Archive (classics.mit.edu) | W. D. Ross | 30 |
| The Internet Classics Archive (classics.mit.edu) | B. Jowett | 19 |

## 4. Lacunas documentais conhecidas

| Lacuna | Medida |
|---|---|
| Relações sem nenhuma obra ligada | 57 de 189 |
| Obras do catálogo ainda não citadas em nenhuma evidência | 19 de 21: W03, W04, W05, W06, W07, W08, W09, W10, W11, W12, W13, W14, W15, W16, W17, W18, W19, W20, W21 |
| Evidências com obra descrita por extenso, fora de `works.json` | 10 |
| Edições em português conferidas em catálogo | 0. Todos os títulos em português são títulos de referência, com edição não conferida (pendência DH-T-15). |
| Paginação canônica | Aristóteles citado por livro e capítulo, sem Bekker; Platão por livro ou passagem, sem Stephanus. |
