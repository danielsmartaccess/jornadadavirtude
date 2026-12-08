# Matriz evolutiva das 189 relações pensador–virtude

| Campo | Valor |
|---|---|
| Data da geração | 2026-12-07 |
| Finalidade | Acompanhar o andamento da revisão por lotes. O inventário relação por relação está em ../inventario-relacoes-v1.md e não é duplicado aqui. |
| Geração | Arquivo gerado a partir dos dados do repositório por `scratchpad/fase4/gerar-matrizes.mjs`. Não editar à mão: regerar. |
| Natureza | Inventário de acompanhamento. Não altera dado, status nem classificação. |

Este arquivo acompanha **o andamento**. O detalhe de cada relação fica no inventário gerado por teste (`RELATORIOS=1 npx vitest run tests/unit/relatorios-curadoria.test.ts`).

## 1. Situação geral

| Indicador | Valor |
|---|---:|
| Relações | 189 |
| Com status `proposta` | 189 |
| Validadas | 0 |
| Com ao menos uma evidência | 49 |
| Sem nenhuma avaliação | 140 |
| Evidências registradas (uma relação pode ter mais de uma) | 49 |

Níveis atribuídos até agora, todos com a evidência em `em_revisao`:

| Nível | Evidências |
|---|---:|
| F1 | 23 |
| F2 | 18 |
| F3 | 8 |
| F4 | 0 |

## 2. Andamento por autor

| Autor | Papel | Relações | Com evidência | Falta | Obras ligadas |
|---|---|---:|---:|---:|---|
| Aristóteles | voz | 30 | 30 | 0 | W01 |
| Confúcio | voz | 18 | 0 | 18 | W09 |
| Marco Aurélio | voz | 12 | 0 | 12 | W06 |
| Tradições budistas | corpus de apoio | 11 | 0 | 11 | W12 |
| Platão | voz | 10 | 10 | 0 | W02, W03 |
| Tomás de Aquino | voz | 10 | 0 | 10 | W07, W08 |
| Sócrates | voz | 9 | 9 | 0 | — |
| Immanuel Kant | voz | 7 | 0 | 7 | W13 |
| Miyamoto Musashi | voz | 6 | 0 | 6 | — |
| Sêneca | voz | 6 | 0 | 6 | W05 |
| Epicteto | voz | 4 | 0 | 4 | W04 |
| Estoicismo | não habilitado | 4 | 0 | 4 | — |
| Simone Weil | voz | 4 | 0 | 4 | — |
| Benjamin Franklin | voz | 3 | 0 | 3 | — |
| Cícero | não habilitado | 3 | 0 | 3 | — |
| Dalai Lama (Tenzin Gyatso) | voz | 3 | 0 | 3 | — |
| Daniel Kahneman | voz | 3 | 0 | 3 | W19 |
| Donella Meadows | voz | 3 | 0 | 3 | W20 |
| John Stuart Mill | voz | 3 | 0 | 3 | W15 |
| Karl Popper | voz | 3 | 0 | 3 | — |
| Lao-Tsé | voz | 3 | 0 | 3 | W10 |
| Peter Drucker | voz | 3 | 0 | 3 | — |
| Richard Feynman | voz | 3 | 0 | 3 | — |
| Tradições cristãs | não habilitado | 3 | 0 | 3 | — |
| Viktor Frankl | voz | 3 | 0 | 3 | W18 |
| Erich Fromm | voz | 2 | 0 | 2 | W17 |
| John Locke | voz | 2 | 0 | 2 | W14 |
| John Rawls | voz | 2 | 0 | 2 | W16 |
| Nassim Taleb | voz | 2 | 0 | 2 | W21 |
| Tradições humanistas | não habilitado | 2 | 0 | 2 | — |
| Adam Smith | não habilitado | 1 | 0 | 1 | — |
| Bertrand Russell | não habilitado | 1 | 0 | 1 | — |
| Bhagavad Gita | não habilitado | 1 | 0 | 1 | W11 |
| Edith Stein | voz | 1 | 0 | 1 | — |
| Ernst Bloch | não habilitado | 1 | 0 | 1 | — |
| Francis Bacon | não habilitado | 1 | 0 | 1 | — |
| Søren Kierkegaard | não habilitado | 1 | 0 | 1 | — |
| Leonardo da Vinci | não habilitado | 1 | 0 | 1 | — |
| Tradições contemplativas | não habilitado | 1 | 0 | 1 | — |
| Tradições religiosas | não habilitado | 1 | 0 | 1 | — |
| Voltaire | não habilitado | 1 | 0 | 1 | — |
| William James | não habilitado | 1 | 0 | 1 | — |

## 3. Cobertura por virtude

Vozes convocáveis com relação para cada virtude, e quantas dessas relações já têm evidência.

| Virtude | Relações | De vozes convocáveis | Com evidência (todas) | Com evidência (só vozes) |
|---|---:|---:|---:|---:|
| V01 Prudência | 5 | 5 | 2 | 2 |
| V02 Sabedoria | 4 | 4 | 3 | 3 |
| V03 Discernimento | 6 | 6 | 2 | 2 |
| V04 Atenção | 4 | 2 | 0 | 0 |
| V05 Abertura intelectual | 3 | 3 | 1 | 1 |
| V06 Temperança | 4 | 4 | 2 | 2 |
| V07 Paciência | 4 | 3 | 1 | 1 |
| V08 Serenidade | 6 | 4 | 0 | 0 |
| V09 Moderação | 4 | 4 | 2 | 2 |
| V10 Autodomínio | 4 | 4 | 2 | 2 |
| V11 Equanimidade | 4 | 1 | 0 | 0 |
| V12 Coragem | 4 | 4 | 2 | 2 |
| V13 Fortaleza | 5 | 4 | 1 | 1 |
| V14 Perseverança | 4 | 3 | 1 | 1 |
| V15 Determinação | 3 | 3 | 1 | 1 |
| V16 Resiliência | 4 | 3 | 0 | 0 |
| V17 Constância | 4 | 3 | 1 | 1 |
| V18 Justiça | 6 | 6 | 2 | 2 |
| V19 Honestidade | 4 | 4 | 2 | 2 |
| V20 Integridade | 4 | 4 | 2 | 2 |
| V21 Responsabilidade | 5 | 5 | 1 | 1 |
| V22 Equidade | 3 | 3 | 1 | 1 |
| V23 Fidelidade | 3 | 2 | 1 | 1 |
| V24 Generosidade | 3 | 2 | 1 | 1 |
| V25 Empatia | 3 | 2 | 0 | 0 |
| V26 Compaixão | 4 | 3 | 0 | 0 |
| V27 Benevolência | 4 | 3 | 1 | 1 |
| V28 Gratidão | 3 | 1 | 0 | 0 |
| V29 Perdão | 4 | 2 | 0 | 0 |
| V30 Tolerância | 3 | 2 | 0 | 0 |
| V31 Fraternidade | 3 | 2 | 0 | 0 |
| V32 Respeito | 4 | 3 | 0 | 0 |
| V33 Humildade intelectual | 4 | 3 | 1 | 1 |
| V34 Curiosidade | 4 | 3 | 2 | 2 |
| V35 Sinceridade | 3 | 3 | 1 | 1 |
| V36 Amor à verdade | 5 | 5 | 3 | 3 |
| V37 Objetividade | 3 | 2 | 0 | 0 |
| V38 Disciplina | 4 | 4 | 1 | 1 |
| V39 Diligência | 4 | 4 | 1 | 1 |
| V40 Compromisso | 4 | 4 | 1 | 1 |
| V41 Iniciativa | 3 | 3 | 1 | 1 |
| V42 Autonomia | 4 | 4 | 1 | 1 |
| V43 Serviço | 3 | 2 | 0 | 0 |
| V44 Humildade | 5 | 5 | 1 | 1 |
| V45 Esperança | 4 | 2 | 0 | 0 |
| V46 Fé | 3 | 1 | 0 | 0 |
| V47 Amor | 4 | 3 | 2 | 2 |
| V48 Contemplação | 4 | 3 | 2 | 2 |

## 4. Pontos de atenção medidos nos dados

| Ponto | Medida |
|---|---|
| Relações que citam W07 e W08 juntas (mesmo texto contado duas vezes, DH-T-04) | 10: V01, V03, V06, V13, V18, V22, V39, V44, V45, V46 |
| Relações que citam W12, rubrica sem obra identificada (DH-T-03) | 11 |
| Relações que citam W02 e W03 juntas (obras distintas; nenhuma evidência cita W03) | 10 |
| Relações com justificativa genérica ("Referência indicada…") | 23 |
| Relações com justificativa de campo do autor ("Campo de contribuição…") | 161 |
| Relações com justificativa do Documento 04 §3.2 | 5 |
| Relações com outro padrão de justificativa | 0 |
| Relações de registros não habilitados (A) | 23 |
| Relações classificadas como corpus ou escola (B) | 23 |
| **A ∩ B** — registros que são corpus **e** não habilitados | 12 |
| **A ∪ B** — total de relações fora das vozes individuais habilitadas | 34 |
| Relações sem obra ligada | 57 |

Os quatro padrões de justificativa somam 189 de 189. Somar só os dois primeiros dá 184, e foi assim que uma versão anterior desta matriz apresentou como partição de 189 um total que deixava 5 relações de fora.

**A e B não se somam.** Os dois conjuntos têm 12 relações em comum, e as 11 restantes de B pertencem a `tradicoes-budistas`, o único corpus habilitado. Somar as duas linhas conta 12 relações duas vezes.
