# C1 — Buda, Krishna e Jesus de Nazaré: avaliação curatorial

| Campo | Valor |
|---|---|
| Agente | `historical-scholar` |
| Data | 2026-12-07 |
| Natureza | Pesquisa e parecer. **Nenhum arquivo do repositório foi alterado.** |
| Pedido | Avaliar três nomes propostos pelo responsável do produto como possíveis novos registros do Conselho |
| Base normativa lida | `docs/governanca/curadoria/evolucao/protocolo-curadoria.md`; `docs/DOCUMENTO-14-curadoria-ampliada-do-conselho.md` §5, §8, §9; `docs/governanca/decisoes/ADR-CUR-02-papel-das-tradicoes-e-corpora.md`; `src/domain/curadoria.ts`; `src/data/curadoria/classificacao.json`; `src/data/curadoria/tradicoes.json`; `src/data/virtues.json`; `src/data/thinkers.json`; `src/data/thinker-virtues.json`; `src/data/works.json`; `src/data/curadoria/candidatos.json`; `src/domain/gita.ts` |
| Status | Parecer para revisão cruzada (`curation-red-team`) e decisão humana. Nada aqui habilita, classifica ou altera relação. |

---

## 0. Enquadramento: o que o acervo permite hoje

**FATO DOCUMENTADO (repositório).** `TipoParticipacao`, em `src/domain/curadoria.ts` (linhas 24–29), tem exatamente cinco valores: `pensador-individual`, `perspectiva-cientifica-profissional`, `voz-literaria-artistica`, `tradicao-corpus`, `escola-corrente`. `TIPO_PARTICIPACAO` (linhas 310–316) descreve os dois últimos como "Não é uma pessoa". `papelDoTipo` (linhas 266–270) mapeia tradição/corpus e escola/corrente para `contextual_corpus`; voz literária para `literary_voice`; o restante para `individual_voice`. Pela DEC-CUR-02, `contextual_corpus` não ocupa vaga entre as 2 a 5 vozes (`POLITICA_V2.corpusOcupaVaga = false`).

**FATO DOCUMENTADO (protocolo, §7).** "Não há tipo para divindade, figura mítica ou figura religiosa objeto de culto. Registrar uma delas como `pensador-individual` é erro de categoria. Propor um tipo novo é decisão humana, com impacto em schema, interface, seleção e testes."

**FATO DOCUMENTADO (precedentes de "pessoa sem corpus próprio").** `classificacao.json` já resolve quatro casos análogos **dentro** de `pensador-individual`, sempre com `nota` explícita:

| Id | Nota registrada (resumo literal) |
|---|---|
| `socrates` | "Pensador individual sem corpus autoral próprio conhecido… reconstruído principalmente a partir de testemunhos e representações produzidos por terceiros" |
| `confucio` | "cuja tradição textual foi transmitida por discípulos: os Analectos (Lunyu) resultam de compilação por discípulos de primeira e segunda geração" |
| `lao-tse` | "Figura tradicionalmente associada ao Tao Te Ching… A historicidade de Lao-Tsé e a atribuição do corpus são objeto de debate acadêmico." |
| `epicteto` | "cujos ensinamentos foram registrados por seu discípulo Arriano… A transmissão textual deve ser distinguida de autoria direta" |

**INFERÊNCIA.** O acervo distingue, de fato, duas coisas que o tipo único `pensador-individual` não distingue: (a) ausência de corpus autoral próprio — já tratada por `nota`; (b) ser objeto de culto numa tradição viva — **não tratada em nenhum registro existente**. Nenhum dos quatro precedentes é objeto de culto. É exatamente nessa segunda dimensão que os três nomes propostos diferem dos precedentes, e é aí que o §7 do protocolo incide.

---

## 1. BUDA (Siddhartha Gautama)

### 1.A Natureza ontológica

**Classificação proposta pela pesquisa: pessoa histórica sem corpus próprio (pensamento transmitido por terceiros), com camada hagiográfica e devocional sobreposta.**

- **FATO DOCUMENTADO (fonte).** A SEP trata Gautama como indivíduo histórico: "the historical individual, traditionally called Gautama, who is identified by modern scholars as the founder of Buddhism" (Introdução). Fonte: https://plato.stanford.edu/entries/buddha/
- **CONTESTADO (datação).** A IEP: "There is no complete agreement among scholars and Buddhist traditions regarding the dates of the historical Buddha" e "Although there is no conclusive evidence for any specific date"; a maioria dos estudiosos atuais situa a vida dele no século V a.C. (seção *Interpreting the Historical Buddha, a. Dates*). A SEP registra que "many scholars now hold that he must have died around 405 BCE" (§1). Fontes: https://iep.utm.edu/buddha/ e https://plato.stanford.edu/entries/buddha/
- **INTERPRETAÇÃO ACADÊMICA (gênero das narrativas).** IEP, seção *d. Significance*: "the narratives of the Buddha are perhaps better understood as hagiographies rather than as biographies"; "The historical truth behind hagiographies is impossible to determine"; e "The answers to these questions are a matter of faith". A IEP, seção *c. Life*: "The first complete biographies of the Buddha as well as the Jātaka stories about his former lives appeared centuries later."
- **FATO DOCUMENTADO (camada devocional).** A SEP adota postura agnóstica quanto ao "superhuman status and powers that some Buddhists attribute to buddhas" (§1) e, sobre uma passagem em que o Buda reivindica poderes cognitivos supra-humanos (M I.68), registra que "at least some scholars take this passage to be not the Buddha's own words but an expression of later devotionalist concerns" (§5). A mesma seção observa que a tradição é "careful not to attribute to the Buddha the sort of omniscience usually ascribed to an all-perfect being", e que as capacidades do buda são "acquired through a specific course of training", de modo que "others may reasonably aspire to as well".
- **NÃO CONFIRMADO.** Nenhuma das duas fontes lidas discute o status jurídico-litúrgico do Buda como objeto de culto nas tradições contemporâneas. Que ele seja objeto de veneração é informação que **não** foi conferida em fonte acadêmica nesta pesquisa; a SEP apenas registra que *alguns* budistas atribuem a budas status supra-humano. **Não tratar essa lacuna como prova contrária.**

**Diferença em relação ao caso Krishna e ao caso Jesus:** a existência histórica de Gautama não é apresentada como contestada por nenhuma das duas enciclopédias lidas. O que é contestado são as datas, a biografia e a recuperabilidade das palavras.

### 1.B Corpus e transmissão

- **FATO DOCUMENTADO.** IEP, seção *b. Sources*: "The historical Buddha did not write down any of his teachings, they were passed down orally from generation to generation for at least three centuries." → **Buda não tem corpus autoral próprio.**
- **FATO DOCUMENTADO.** SEP §1: os textos "were not written down until several centuries after his death"; estão em línguas "other than the one he is likely to have spoken"; e "disagree in important respects".
- **INTERPRETAÇÃO ACADÊMICA (primeira escrita).** IEP, *b. Sources*: uma grande coleção de textos budistas "was written down for the first time in Sri Lanka during the first century B.C.E." — a entrada apresenta isso como **possibilidade**, não como fato estabelecido.
- **FATO DOCUMENTADO (desenvolvimento histórico do cânone).** IEP, *b. Sources*: "the extant Pāli canon shows clear signs of historical development in terms of both content and language."
- **FATO DOCUMENTADO (camadas internas).** IEP, *b. Sources*: "the Sūtra Piṭaka is older than the Vinaya Piṭaka, and the Abhidharma Piṭaka represents scholastic developments" posteriores; "Even within the Sūtra Piṭaka it is possible to detect older and later texts."
- **FATO DOCUMENTADO (filiação escolar do cânone pāli).** IEP, *b. Sources*: o cânone pāli pertence a "the only surviving school of that period, namely, the Theravāda school, prevalent in Sri Lanka and Southeast Asia". Os textos pāli são "historically and linguistically closer to the cultural context of the Buddha" que os sūtras Mahāyāna em sânscrito, tibetano e chinês.
- **INTERPRETAÇÃO ACADÊMICA (camada pré-escolar).** IEP, *b. Sources*: paralelos com os Āgamas chineses sugerem que o material comum "belongs to a common textual tradition probably prior to the existence of Buddhist schools".
- **CONTESTADO (relato tradicional).** IEP, *b. Sources*: o relato tradicional de que Ānanda "recited the sutras just as he had heard them from the Buddha" é qualificado pela entrada como "questionable" do ponto de vista acadêmico.
- **FATO DOCUMENTADO (disputa sectária na transmissão).** SEP §1: "textual transmission involved processes of insertion and deletion in aid of one side or another in sectarian disputes"; um lado podia disputar se um texto citado é "authoritatively the word of the Buddha".
- **CONTESTADO / aberto (recuperabilidade).** IEP, *b. Sources*: "Whether these sources are faithful to the actual thought and teachings of the historical Buddha is an unanswerable question." A SEP §1 registra que alguns estudiosos "are more sanguine than others about the possibility of overcoming this difficulty" e declara que sua própria interpretação "may or may not be faithful to his intentions".
- **FATO DOCUMENTADO (nomenclatura das coleções).** A SEP não usa o termo "Pali Canon": fala de "texts known as the *Nikāyas* or *Āgamas*".
- **FATO DOCUMENTADO (compilação tardia de listas doutrinais).** SEP §2: "Modern scholarship has established that this list is a later compilation" (sobre a cadeia causal de doze elos).
- **FATO DOCUMENTADO (pluralidade de escolas e de ética).** SEP, "Ethics in Indian Buddhism", §2: as formas "can be grouped into three traditions: Theravāda, Mahāyāna, and Vajrayāna"; "The Theravāda is the only surviving tradition of Buddhism that is not Mahāyāna"; "The Vajrayāna can be seen as a branch of the Mahāyāna". §3: "We should not necessarily assume that all forms of Buddhism have the same structure at the level of ethical theory." Fonte: https://plato.stanford.edu/entries/ethics-indian-buddhism/
- **NÃO CONFIRMADO.** A língua falada pelo Buda histórico. A SEP diz apenas que os textos estão em línguas "other than the one he is likely to have spoken", sem nomeá-la. **Não inventar "magadhi".**
- **NÃO CONFIRMADO.** Edição crítica de referência do Cânone Pāli, tradutor e localização de qualquer passagem. Nenhuma passagem foi conferida nesta pesquisa. Pelo protocolo §3, **o teto de fundamentação de qualquer relação derivada deste parecer é F2.**

**Consequência direta para o acervo:** por §3 do protocolo ("Sem trecho conferido, o teto é F2") e por §9.3 do Documento 14, nenhuma relação Buda–virtude poderia hoje ser cadastrada acima de F2, e nenhuma com `localizacao` diferente de "a confirmar".

### 1.C Pertinência às 48 virtudes (usando a DEFINIÇÃO do catálogo)

Base: `src/data/virtues.json`. Fonte dos termos budistas: SEP "Ethics in Indian Buddhism" §2 — seis perfeições (pāramitā): "generosity (dāna), moral discipline (śīla), patient endurance (kṣānti), perseverance (vīrya), meditative stability (dhyāna), and wisdom (prajñā)"; e os quatro *Divine Abidings*: "lovingkindness (Pāli metta), compassion (karuṇā), joy (pamudita) and equanimity (upekkhā)", praticados também na Theravāda.

| Virtude | Pertinência | Observação crítica |
|---|---|---|
| **V11 Equanimidade** — "equilíbrio interior diante de experiências agradáveis e desagradáveis, sem se deixar dominar por apego ou aversão" | **Defensável (a mais forte das três)** | Corresponde a `upekkhā`, um dos quatro *Divine Abidings* (SEP). A própria definição do catálogo usa "apego" e "aversão", vocabulário budista. O "NÃO CONFUNDIR" ("Indiferença, frieza ou ausência de empatia") coincide com a advertência da SEP de que os brahmavihāras não são emoções comuns. |
| **V26 Compaixão** — inclui "orientação para o cuidado e a ação" | **Defensável** | `karuṇā` (SEP). A exigência de orientação para a ação é compatível. |
| **V27 Benevolência** — "desejar e promover o bem de outras pessoas" | **Defensável** | `mettā` / lovingkindness (SEP). |
| **V24 Generosidade** | Defensável com ressalva | `dāna` (SEP). **Falso cognato parcial:** o "NÃO CONFUNDIR" do catálogo exclui "dar indiscriminadamente"; a `dāna` das pāramitā Mahāyāna é narrada em graus que incluem o despojamento radical. A ressalva precisa constar em `limites`. |
| **V14 Perseverança** | Defensável com ressalva | `vīrya`, traduzido por "perseverance" na SEP. **Deslocamento:** V14 é perseverança em "objetivo legítimo"; `vīrya` é energia no caminho soteriológico. F2/F3, nunca F1 sem passagem conferida. |
| **V07 Paciência** | **Risco de falso cognato** | `kṣānti` = "patient endurance". A SEP avisa: `kṣānti` "is a complex concept, difficult to render with a single English word". O "NÃO CONFUNDIR" de V07 exclui "tolerância a situações abusivas"; parte da literatura sobre `kṣānti` trata precisamente de suportar o dano causado por outros. **Conflito potencial de definição; exige leitura de passagem antes de qualquer relação.** |
| **V02 Sabedoria** — "compreender princípios fundamentais… orientar a vida por uma visão mais ampla do bem" | **Falso cognato provável** | `prajñā` é descrita pela SEP como "often described as intuitively based and can only partially be put into words", e seu objeto, na literatura budista, é a natureza da realidade (impermanência, não-eu), não "uma visão mais ampla do bem" no sentido teleológico do catálogo. Não equiparar. |
| **V06 Temperança / V10 Autodomínio / V38 Disciplina** | Risco de falso cognato | `śīla` = "moral discipline" (SEP), isto é, observância de preceitos. V38 define disciplina como organizar ações "em direção a compromissos e objetivos" — enquadramento gerencial, não preceitual. |
| **V04 Atenção / V48 Contemplação** | **Risco de anacronismo** | O que a SEP lista é `dhyāna` = "meditative stability", não "atenção". A tradução de `sati` por "atenção plena" é recorte contemporâneo. Qualquer relação aqui é interpretação curatorial (F3), e o acervo **já tem** `TV-V04-tradicoes-budistas` com `priority: 2` apoiada na rubrica W12. |
| **V08 Serenidade / V17 Constância / V28 Gratidão / V29 Perdão** | Não sustentadas por nada que foi lido | Existem como relações de `tradicoes-budistas` no acervo, todas apoiadas em W12 (rubrica bibliográfica, não obra — DEC-CUR-13). Nenhuma fonte lida nesta pesquisa as sustenta. Isso **não** é prova contrária; é lacuna. |
| **V46 Fé** | **Não avaliar sem decisão humana** | A definição do catálogo ("realidades transcendentes, conforme a tradição filosófica ou religiosa adotada") é formalmente permissiva, mas relacionar o fundador de uma religião a uma virtude chamada "Fé" tem efeito de endosso. Fora do escopo de um parecer historiográfico. |
| **V16 Resiliência, V21 Responsabilidade, V33 Humildade intelectual, V34 Curiosidade, V37 Objetividade, V42 Autonomia** | **Anacronismo** | Conceitos de psicologia, epistemologia e direito modernos. Nenhuma fonte lida os atribui ao Buda ou ao cânone. |

**Ressalva estrutural (INTERPRETAÇÃO ACADÊMICA).** O catálogo das 48 virtudes está organizado como disposições de caráter com excesso e deficiência (campos `excess`, `deficiency`, `excessApparent`) — estrutura de ascendência aristotélica. As pāramitā e os brahmavihāras são qualidades de um caminho soteriológico. A SEP adverte explicitamente contra supor estrutura ética comum entre formas de budismo (§3, "Ethics in Indian Buddhism"). Qualquer correspondência é tradução conceitual, não identidade.

### 1.D Riscos

1. **Sobreposição com registros existentes (ALTO).** Já existem no acervo cinco loci budistas:
   - `tradicoes-budistas` — `thinkers.json`, `kind: tradicao`, **`council: true`** (habilitado legado), 11 relações (V04, V07, V08, V11, V14, V17, V24, V26, V27, V28, V29), todas com `workIds: ["W12"]`;
   - `tradicao-budismos` — recorte curatorial em `tradicoes.json`, 0 relações, com `conflito` registrado pela DEC-CUR-02/DEC-CUR-12;
   - `dalai-lama` — `pensador-individual`, `council: true`, relações V11, V26, V27, com oito vínculos em `vinculos.json` (VIN-DAL-01 a 08) e recorte tibetano;
   - `santideva` — candidato `doc14-prioritario`, "Bodhicitta, compaixão e pāramitās";
   - `thich-nhat-hanh` — candidato `doc14-prioritario`, "Atenção plena, paz e ação compassiva".

   Um registro "Buda" seria o **sexto**. As virtudes que mais se sustentam na pesquisa (V11, V26, V27) são **exatamente** as três do Dalai Lama e estão entre as 11 de `tradicoes-budistas`. Documento 14 §10: "Evitar concentração repetitiva de um autor quando houver alternativas igualmente pertinentes" e "Não convocar tradição e representante como vozes independentes sem explicitar o ganho".

2. **Efeito indireto sobre a seleção (ALTO, governança).** A DEC-CUR-02 retirou a voz budista da seleção em 19 das 79 entradas de referência, por decisão humana declarada. Incluir "Buda" como `pensador-individual` devolveria uma voz budista à disputa por vaga — não pela via do corpus, mas pela via de uma pessoa que não escreveu. Protocolo §10: "Evidência curatorial não é mecanismo para mudar a seleção por via indireta." A reintrodução precisa ser decidida como mudança de seleção, explicitamente, nunca como consequência de um cadastro.

3. **Atribuição de fala a quem não escreveu (ALTO).** `thinkers.json` tem campo `question` que o app exibe (ex.: do Dalai Lama, "Como responder de modo que reduza o sofrimento, o seu e o do outro?"). Uma pergunta atribuída ao "Buda" seria formulação do app sobre um texto redigido séculos depois, em língua que ele provavelmente não falava (SEP), sujeito a "insertion and deletion in aid of one side or another in sectarian disputes" (SEP §1).

4. **Tradição viva tratada como objeto encerrado (MÉDIO-ALTO).** Theravāda, Mahāyāna, Vajrayāna e Zen são vivas e, segundo a SEP, divergem até no nível da teoria ética. Documento 14 §8: "Não tratar budismo como bloco homogêneo." Um registro-pessoa chamado "Buda" é a forma mais eficiente de homogeneizar.

5. **Endosso ou relativização de fé (MÉDIO).** Apresentar o Buda como "um pensador entre 27" pode ser lido como negação implícita do que a tradição afirma sobre ele; apresentá-lo com os atributos da tradição seria endosso. O acervo não tem campo que sustente a distinção.

6. **Anacronismo (MÉDIO).** Já tratado em 1.C. Agravado pelo fato de a rubrica W12 ("Textos budistas sobre as Paramitas") **não ser uma obra identificada** (DEC-CUR-13): as 11 relações existentes já estão fragilizadas, e uma sexta entrada herdaria a mesma fragilidade.

### 1.E Classificação proposta

**Cabe nos tipos existentes, com ressalva séria — e a escolha é decisão humana.**

- O tipo tecnicamente aplicável é **`pensador-individual`**, com `nota` obrigatória no modelo de `socrates` / `epicteto`: pessoa histórica sem corpus autoral próprio, pensamento transmitido oralmente por terceiros durante ao menos três séculos, cânone com sinais claros de desenvolvimento histórico, fidelidade às palavras do Buda histórico declarada "unanswerable question" pela IEP.
- **Por que a ressalva é séria:** nenhum dos quatro precedentes do acervo é objeto de culto. O protocolo §7 veda `pensador-individual` para "figura religiosa objeto de culto". O parecer não resolve esse ponto: ele depende de o responsável decidir se o Buda, para efeito do acervo, é tratado como (i) pessoa histórica cujo pensamento chegou por terceiros — caminho Sócrates, tipo existente serve; ou (ii) figura religiosa objeto de culto — nenhum tipo serve.
- **`tradicao-corpus` não serve**, porque descaracterizaria a pessoa; o corpus já está representado por `tradicao-budismos` e `tradicoes-budistas`.
- **Se a decisão for (ii)**, seria necessário um tipo novo, com o seguinte impacto (não é recomendação técnica; é o custo a considerar):
  - `src/domain/curadoria.ts`: união `TipoParticipacao`; mapa `TIPO_PARTICIPACAO`; `papelDoTipo`; e revisão de `papelDoRegistro`;
  - **seleção:** se o novo tipo mapear para `contextual_corpus`, os snapshots v1, v2 e v2.1 ficam intactos; se mapear para `individual_voice`, a seleção muda e exigiria regravar snapshot de referência — o que o protocolo §10 proíbe sem autorização expressa, e §11 proíbe fazer "para teste passar";
  - `classificacao.json` (schema de dados e testes que fixam o conjunto de tipos);
  - interface: `CouncilPages.tsx` e os cartões da biblioteca, que hoje dizem "Corpus de apoio — não convocado como pessoa";
  - testes: suítes `conselho-tradicoes-dht02`, `conselho-referencias-dht03`, os testes de impressão digital dos dados e os E2E de biblioteca.

### 1.F Recomendação e decisão humana necessária

**Recomendação do agente: não criar registro "Buda" nesta etapa.** Razão principal: o ganho de perspectiva é baixo (as três virtudes mais sustentáveis já estão cobertas por `dalai-lama` e por `tradicoes-budistas`) e o custo de governança é alto (reintrodução de voz budista na seleção, que a DEC-CUR-02 retirou por decisão humana).

| Alternativa | Consequência |
|---|---|
| **A1 — Nada agora (recomendada).** Manter os cinco loci budistas e executar a revisão já planejada na DEC-CUR-13 (substituir a rubrica W12 por referências explícitas: Bodhicaryāvatāra para as seis perfeições Mahāyāna; Buddhavaṃsa e o tratado de Dhammapāla para as dez Theravāda) | Nenhuma mudança de seleção. Melhora real da evidência das 11 relações existentes. Custo baixo. Não atende ao desejo de ter "o Buda" visível. |
| **A2 — Priorizar `santideva` e/ou `thich-nhat-hanh`** (já candidatos, com corpus autoral identificável) | Entrega perspectiva budista com autoria real, sem erro de categoria e sem a questão do culto. Requer ficha, bibliografia e relações individualizadas (Doc 14 §12). **É a melhor rota para o objetivo editorial.** |
| **A3 — Registrar "Buda" como `pensador-individual` com nota, `council: false`, `status: proposta`** | Fica visível na biblioteca sem entrar na seleção. Risco residual: o §7 do protocolo é literal quanto a figura religiosa objeto de culto; e teto de evidência F2. |
| **A4 — Criar tipo novo** | Resolve a ontologia, mas custo de schema, interface e testes descrito em 1.E, e abre precedente para Krishna, Jesus e qualquer outro fundador. Decisão arquitetural, não curatorial. |

**Decisão humana necessária (3 pontos):** (1) o Buda é tratado como pessoa histórica sem corpus (caminho Sócrates) ou como figura religiosa objeto de culto (sem tipo)? (2) admite-se reintroduzir uma voz budista na disputa por vaga, revertendo em parte o efeito prático da DEC-CUR-02? (3) se sim, isso é declarado como mudança de seleção, com comparação de snapshots?

---

## 2. KRISHNA

### 2.A Natureza ontológica

**Classificação proposta pela pesquisa: divindade / figura mítica na tradição hindu, e personagem de um épico. Não há, nas fontes lidas, pessoa histórica com corpus.**

Separando explicitamente, como pedido:

**(i) A figura divina da tradição hindu — FATO DOCUMENTADO.**
- IEP, "The Bhagavad Gita", sumário de abertura: Kṛṣṇa é "also an avatar of the god Viṣṇu". Seção 1 (Introdução): Viṣṇu aparece "in *avatāra* form" e, no *Mahābhārata*, "he is Kṛṣṇa"; ali ele "shows awareness of his own identity as Īśvara or Bhagavān". Seção 5: no Gītā "Viṣṇu is the one who delivers the lecture". Fonte: https://iep.utm.edu/bhagavad-gita/
- IEP, "Hindu Philosophy": "Both Kṛṣṇa and Rāma are traditionally regarded as human incarnations of Viṣṇu"; e, na seção sobre politeísmo, a referência a "the popular Hindu deity Kṛṣṇa". Fonte: https://iep.utm.edu/hindu-ph/
- Ou seja: **quem fala no Gītā, segundo a fonte acadêmica, é Deus**, com autoconsciência da própria identidade divina. Não é um mestre humano cujo ensinamento foi registrado.

**(ii) Qualquer discussão sobre substrato histórico — NÃO CONFIRMADO / CONTESTADO.**
- **FATO sobre as fontes:** a IEP "The Bhagavad Gita" **não discute a historicidade de Kṛṣṇa**; a IEP "Hindu Philosophy" também não.
- **INTERPRETAÇÃO ACADÊMICA (camadas literárias, não prova de pessoa).** Kevin McGrath, "Heroic Kṛṣṇa: Portrait of a Charioteer", hospedado pelo Center for Hellenic Studies (Harvard): o papel de Kṛṣṇa no épico é "principally and originally heroic"; trata-se de "the mortal Kṛṣṇa", que depois "does become divine"; a divindade "comes to the cult of Kṛṣṇa" nos primeiros séculos da era comum; no poema ele aparece como "a superhuman and heroic figure". O ensaio **não argumenta** se um Kṛṣṇa histórico existiu: trata o Kṛṣṇa heroico como representação cultural de um auriga indo-ário da Idade do Bronze, e descreve a forma anterior como "what I envision to be an earlier and thoroughly heroic status of the poem". Fonte: https://chs.harvard.edu/kevin-mcgrath-heroic-k%E1%B9%9B%E1%B9%A3%E1%B9%87a-portrait-of-a-charioteer
- **Leitura correta disso:** McGrath sustenta uma tese sobre **estratos do texto** (herói primeiro, divindade depois), não sobre a existência de um indivíduo. Usar esse ensaio para afirmar "Krishna foi uma pessoa histórica" seria distorção da fonte.
- **NÃO CONFIRMADO.** Nenhuma fonte lida nesta pesquisa afirma, nega ou avalia a existência de um Kṛṣṇa histórico. Isso **não** é prova contrária; é ausência de base. Pelo protocolo §6, a afirmação de fé da tradição Vaiṣṇava **não é confirmada nem refutada** por nada aqui.

**Conclusão ontológica:** para efeito do acervo, Krishna é a figura divina / personagem do épico. Não há, nas fontes lidas, nem pessoa histórica identificada, nem corpus autoral atribuível a um indivíduo.

### 2.B Corpus e transmissão

**Conflito já registrado no repositório — lido antes de pesquisar.** `src/data/curadoria/tradicoes.json`, recorte `corpus-bhagavad-gita`, campo `conflito`: "Segundo a fonte consultada (Internet Encyclopedia of Philosophy, verbete 'The Bhagavad Gita'), o texto ocorre no início do sexto livro do Mahābhārata. O recorte o descreve como obra/corpus independente (Documento 14), mas ele integra o épico, e esta curadoria não atribui a ele um autor individual. A obra W11 e o registro 'bhagavad-gita' ficam preservados como estão; edição e tradução seguem 'a confirmar'." O `escopo` do recorte, transcrito do Documento 14, diz "Obra/corpus independente, com edição e tradução próprias"; o `cuidado` diz que a edição e a tradução usadas no módulo de leitura do app "ainda não registradas: a confirmar antes de qualquer validação". `edicaoTraducao: "a confirmar"`; `parteDe: "tradicao-hinduismo"`. A pesquisa desta rodada **confirma e não corrige** esse registro.

- **FATO DOCUMENTADO (localização).** IEP: o Gītā "occurs at the start of the sixth book of the *Mahābhārata*" (sumário e Introdução).
- **FATO DOCUMENTADO (interpolação).** IEP, seção 5 ("Vedic Pre-History to the *Gītā*"): o Gītā "appears to be an interpolation in the wider epic"; e o sumário diz que ele era "originally part of a work of literature". IEP "Hindu Philosophy": o Gītā "forms a portion of the Mahābhārata", mas "it is often regarded as a stand-alone text", sendo "the most philosophically famous portion of the itihāsa literature".
- **INTERPRETAÇÃO ACADÊMICA (datação).** IEP "The Bhagavad Gita", sumário: o épico foi "formulated at the start of the Common Era (C.E.)" — a entrada dá essa data **para o *Mahābhārata*, não separadamente para o Gītā**. IEP "Hindu Philosophy": "the focal events of the two epics likely occurred between 1000 B.C.E. and 700 A.D." (atribuído a Thapar, p. 31), e as versões sânscritas finais dos épicos são situadas "in the first two centuries of the common era".
- **NÃO CONFIRMADO (datação do Gītā).** Nenhuma das fontes lidas datou o Gītā isoladamente. **Não inventar datação.**
- **FATO DOCUMENTADO (autoria).** IEP, seção 5, refere-se a "the authors of the *Mahābhārata* and especially the *Gītā*" — **sem nomear autor algum**. Coincide com a decisão já registrada no repositório de não atribuir autor individual (DEC-CUR-13).
- **NÃO CONFIRMADO (língua do Gītā).** A IEP "The Bhagavad Gita" não discute a língua do Gītā. A IEP "Hindu Philosophy" fala das "final Sanskrit versions" dos épicos — o sânscrito está documentado **para o épico**, não isoladamente para o Gītā nas fontes lidas.
- **FATO DOCUMENTADO (estado editorial interno).** IEP, seção 2 ("The Eighteen Chapters of the *Gītā*"): os capítulos "were originally untitled", e por isso as edições costumam acrescentar títulos.
- **NÃO CONFIRMADO (crítica textual).** A IEP **não discute edições críticas nem tradições manuscritas**. Buscas acadêmicas retornaram referências à edição crítica do *Mahābhārata* do Bhandarkar Oriental Research Institute (Poona), sob direção geral de V. S. Sukthankar, em resumos de resultados de busca (JSTOR, Brill, dissertações do eScholarship). **Não abri nem li essas fontes**: volumes, anos, editores e o tratamento do Bhīṣma parvan **não estão conferidos** e não devem ser citados como verificados. Fica como pendência nomeada, não como fato.
- **FATO DOCUMENTADO (recepção como escritura).** IEP: os estudiosos Vedānta consideram o Gītā "a remembered or historical text" (*smṛti*), mas o tratam com a autoridade dos Upaniṣads, vistos como tendo "intuited content" (*śruti*).

**O ponto decisivo de B:** o "pensamento de Krishna" não é um corpus transmitido por discípulos de um mestre humano (caso Buda, Sócrates, Epicteto). É o discurso de um personagem divino, dentro de um poema épico de autores desconhecidos, provavelmente interpolado no épico, cujos capítulos nem sequer tinham títulos originais. Atribuir "pensamento" a Krishna é atribuir pensamento a uma figura divina composta literariamente.

### 2.C Pertinência às 48 virtudes

Base conceitual da fonte (IEP "The Bhagavad Gita" e "Hindu Philosophy"): *svadharma* (dever próprio), *karma-yoga*, *bhakti-yoga*; "Kṛṣṇa represents the regulative ideal of yoga"; Rāmānuja: "Doing one's duty is itself a means of devotion"; bhakti yoga é "the radically procedural option, which does away with teleological considerations altogether"; no fim, Krishna insta Arjuna a "abandon all ethical claims (dharmas) and come to him" (Gītā 18:66, conforme a entrada); e no Gītā "one offers the fruits of one's actions to God".

| Virtude | Pertinência | Observação crítica |
|---|---|---|
| **V11 Equanimidade** | Defensável, **mas já existe no acervo** | A relação `TV-V11-bhagavad-gita` (priority 2, W11) já está cadastrada no registro do catálogo. A ideia de não se deixar dominar por apego nem aversão tem apoio na oferta dos frutos da ação a Deus (IEP). Teto F2 (nenhum verso conferido). Um registro "Krishna" **duplicaria** essa relação. |
| **V48 Contemplação** | Plausível como interpretação curatorial (F3) | O Gītā discute disciplina meditativa. Nenhuma passagem foi conferida. |
| **V46 Fé** | **Não avaliar sem decisão humana** | *Bhakti* é devoção a Deus (IEP). A definição do catálogo — "Confiança profunda em princípios, valores ou realidades transcendentes, conforme a tradição filosófica ou religiosa adotada" — é formalmente compatível, e é justamente por isso que é perigosa: relacionar **a própria divindade** à virtude "Fé" faria a plataforma hospedar o objeto de devoção como se fosse sujeito de uma disposição. |
| **V18 Justiça** — "reconhecer e respeitar o que é devido a cada pessoa, considerando direitos, deveres e bem comum" | **Falso cognato grave** | Traduzir *dharma* por "justiça" no sentido do catálogo (direitos, bem comum) é anacronismo. O *svadharma* de Arjuna no Gītā é o dever de um kṣatriya, e o próprio texto, segundo a IEP, chega a instar o abandono de "all ethical claims (dharmas)" em favor da devoção (18:66). São lógicas distintas. |
| **V21 Responsabilidade / V40 Compromisso / V38 Disciplina** | **Risco de anacronismo** | *Svadharma* é dever de posição social, não compromisso assumido por escolha (V40 exige "obrigação assumida"). V42 Autonomia — "sem dependência indevida de aprovação ou comando externo" — é, na leitura da IEP, o **oposto** do movimento do Gītā, que subordina a deliberação pessoal ao dever e à devoção. |
| **V12 Coragem / V15 Determinação** | **Risco editorial, não só conceitual** | O contexto é a exortação a entrar numa batalha fratricida. Documento 14 §11 exige preservar ambiguidade e conflito moral e distinguir personagem, narrador e posição do autor. Mapear isso como "coragem" é moralização de um texto que a própria curadoria classificou como obra a ser lida com cuidado. |
| **V05 Abertura intelectual / V30 Tolerância / V32 Respeito / V37 Objetividade** | **Anacronismo** | Enquadramentos modernos (pluralismo, dignidade, controle de vieses). Nada nas fontes lidas os sustenta. |

**Ressalva estrutural.** O acervo já tem **uma** relação com o corpus do Gītā (V11). A pesquisa não encontrou base, nas fontes lidas, para ampliar o conjunto. Nenhuma correspondência adicional é proposta aqui — conforme o pedido, apenas avaliei pertinência.

### 2.D Riscos

1. **Erro de categoria (MUITO ALTO — o risco central).** Krishna é, nas fontes acadêmicas lidas, uma divindade (avatāra de Viṣṇu, Īśvara/Bhagavān). Registrá-lo como `pensador-individual` é precisamente o que o protocolo §7 nomeia como erro de categoria. Nenhum dos cinco tipos existentes o acomoda.

2. **Sobreposição e quádrupla representação (ALTO).** O repositório já trata o Gītā em quatro lugares:
   - `bhagavad-gita` — `thinkers.json`, `kind: tradicao`, `council: false`, 1 relação (`TV-V11-bhagavad-gita`), `workIds: ["W11"]`;
   - `corpus-bhagavad-gita` — recorte em `tradicoes.json`, 0 relações, com o `conflito` registrado e `edicaoTraducao: "a confirmar"`;
   - `W11` em `works.json` — título "Bhagavad Gita", `source: "Referências dos Documentos 03 e 04"`;
   - **o módulo de leitura do app**: `src/domain/gita.ts` define `TITULO_ENSINAMENTOS = 'Ensinamentos de Krishna'` e a rota `/gita/ensinamentos`, com a nota literal "Transcrição de um quadro de estudo. O esquema dos três gunas foi redesenhado a partir do quadro." Páginas: `src/features/gita/EnsinamentosPage.tsx`, `ChapterPage.tsx`, `ChapterSidebar.tsx`, `GitaLayout.tsx`; conteúdo no Supabase.
   
   **Achado relevante para a decisão:** o produto **já expõe "Ensinamentos de Krishna"**, fora do Conselho, e a própria nota do app declara que a base é um quadro de estudo, não uma edição crítica. Um registro "Krishna" no Conselho seria o quinto locus e o **primeiro a personificá-lo**, criando divergência interna: num lugar do app ele é a fonte de um quadro de estudo transcrito; no outro, uma perspectiva convocável do Conselho.

3. **Atribuição de fala a quem não escreveu (MUITO ALTO).** As palavras são de um personagem divino num poema de autores desconhecidos, interpolado no épico, com capítulos originalmente sem título, sem edição nem tradução registradas no acervo ("a confirmar"). O campo `question` do Conselho faria o app formular uma pergunta na voz de uma divindade.

4. **Endosso ou relativização de fé (MUITO ALTO).** Colocar uma divindade hindu como voz ao lado de Kant, Kahneman e Popper comunica uma de duas coisas, ambas problemáticas: que a plataforma trata a divindade como pensador histórico (negando implicitamente a afirmação da tradição), ou que endossa a teologia Vaiṣṇava. O protocolo §6 manda dizer o que a fonte sustenta e parar — e um registro-pessoa não é "parar".

5. **Precedente (ALTO).** Admitida uma divindade, não há critério de parada defensável: Viṣṇu, Śiva, e qualquer figura divina de qualquer tradição passam a ser candidatas pelo mesmo argumento.

6. **Tradição viva como objeto encerrado (MÉDIO-ALTO).** A IEP "Hindu Philosophy" é explícita: "there is no single, comprehensive philosophical doctrine shared by all Hindus", e "Hinduism itself, as a religion, resists identification with any well worked out doctrine". Documento 14 §8: "Não tratar Hinduísmo como sistema único." Krishna é objeto de devoção viva de milhões de pessoas.

7. **Anacronismo (ALTO).** Ver 2.C: *dharma*→Justiça e *svadharma*→Responsabilidade/Autonomia são os dois falsos cognatos mais fortes encontrados nos três casos.

### 2.E Classificação proposta

**NÃO CABE em nenhum dos cinco tipos existentes.** Afirmo isso sem ressalva.

- `pensador-individual`, `perspectiva-cientifica-profissional`, `voz-literaria-artistica`: todos pressupõem **pessoa**. As fontes lidas apresentam Krishna como divindade/avatāra e personagem; nenhuma sustenta pessoa histórica.
- `tradicao-corpus` / `escola-corrente`: aplicáveis ao **texto**, e já aplicados — `corpus-bhagavad-gita` e `tradicao-hinduismo` existem. Rotular "Krishna" como corpus seria confundir o locutor com a obra.
- **O acervo já representa adequadamente o que é representável.** O conteúdo do Gītā está em `corpus-bhagavad-gita` + `bhagavad-gita` + W11; a figura do locutor está nomeada no módulo de leitura.

**O que seria necessário se o responsável quisesse um registro próprio** (descrição de custo, **não** recomendação técnica):
- tipo novo em `TipoParticipacao` (p. ex. uma categoria para figura divina ou mítica), com entrada em `TIPO_PARTICIPACAO` e mapeamento em `papelDoTipo`;
- **decisão crítica de seleção:** se o tipo mapear para `contextual_corpus`, os snapshots v1, v2 e v2.1 e as 79 entradas de referência ficam intactos; se mapear para `individual_voice` ou `literary_voice`, a seleção muda e exige regravar snapshot — vedado pelo protocolo §10 sem autorização expressa;
- schema e testes de `classificacao.json` / `tradicoes.json`;
- interface: rótulos em `CouncilPages.tsx`, cartões da biblioteca e a frase hoje usada ("Corpus de apoio — não convocado como pessoa") precisariam de uma terceira formulação que não personifique nem endosse;
- coerência com o módulo da Gītā, para que o app não trate Krishna de dois modos incompatíveis;
- testes novos e revisão das suítes `conselho-tradicoes-dht02`, `conselho-referencias-dht03`, impressões digitais de dados e E2E de biblioteca.

### 2.F Recomendação e decisão humana necessária

**Recomendação do agente: não criar registro "Krishna". É o caso mais claro dos três.** O acervo já cobre o Gītā, e o único ganho de um registro novo seria personificar uma divindade — exatamente o que o Documento 14 §5 e o protocolo §7 proíbem.

| Alternativa | Consequência |
|---|---|
| **B1 — Nada (recomendada)** | Nenhum risco novo. O Gītā segue representado por `corpus-bhagavad-gita`, `bhagavad-gita` e W11, com o `conflito` já registrado. Pendências existentes continuam: edição/tradução "a confirmar"; *parva* não identificado; datação do Gītā sem fonte. |
| **B2 — Nota de dados no recorte existente** (sem registro novo): acrescentar em `corpus-bhagavad-gita` que o locutor do texto é Kṛṣṇa, descrito pela fonte acadêmica como avatāra de Viṣṇu e, no texto, como Īśvara/Bhagavān; e que esta curadoria não o registra como pessoa nem lhe atribui corpus autoral | Torna a figura explícita **sem personificá-la**, usando o mesmo mecanismo da DEC-CUR-13. Custo: um campo de texto, teste de proteção e decisão humana. Efeito na seleção: nenhum. **É a única via que atende ao interesse editorial sem erro de categoria.** |
| **B3 — Tipo novo para figura divina/mítica** | Resolve a ontologia, mas abre o precedente para qualquer divindade, mexe em schema, interface, seleção e testes, e exige uma política editorial sobre religiões que o Documento 14 não tem. |
| **B4 — Registrar como `pensador-individual`** | **Contraindicado.** Erro de categoria expresso no protocolo §7; cria divergência com o módulo da Gītā; expõe a plataforma a leitura de endosso ou de negação de fé. |

**Decisão humana necessária:** (1) aceitar B1 ou B2; (2) se houver interesse em B3, decidir antes a política editorial sobre figuras religiosas objeto de culto — para os três nomes de uma vez, não caso a caso; (3) independentemente disso, resolver as pendências já abertas do Gītā (edição, tradução, *parva*, datação), que são pré-requisito de qualquer validação.

---

## 3. JESUS DE NAZARÉ

### 3.A Natureza ontológica

**Classificação proposta pela pesquisa: figura religiosa histórica com camada teológica — e, como os outros dois, pessoa sem corpus próprio.**

Separando, como pedido, o que a historiografia sustenta do que é afirmação teológica. Fonte principal: Dale B. Martin, RLST 152 "Introduction to New Testament History and Literature", Open Yale Courses (Universidade de Yale), aula 13 "The Historical Jesus" — https://oyc.yale.edu/religious-studies/rlst-152/lecture-13

**O que a historiografia sustenta (consenso):**
- **FATO DOCUMENTADO (sobre o estado da disciplina).** "reputable historical scholars all admit that Jesus of Nazareth existed". A aula registra que um estudioso alemão do século XIX negou a existência de Jesus, como caso isolado.
- **FATO DOCUMENTADO.** O debate real, segundo a aula, é sobre **quanto do material evangélico é historicamente confiável** — não sobre a existência.

**O que é debatido ou considerado improvável pela historiografia (CONTESTADO):**
- As narrativas de nascimento e as cenas de julgamento são tratadas com ceticismo pela aula.
- A autocompreensão messiânica: "I think this is a really big problem."
- **INTERPRETAÇÃO ACADÊMICA (conclusão do curso).** "Jesus was an apocalyptic prophet, an apocalyptic Jewish prophet." Elementos de apoio: provavelmente seguidor de João Batista; camponês judeu de classe baixa que falava sobretudo aramaico; provavelmente escolheu doze discípulos em alusão às doze tribos; executado por sedição, como "King of the Jews". E: "Jesus, himself, I believe, never saw himself as the founder of Christianity." Essas são posições do professor, declaradas como tais, não consenso universal.
- **FATO DOCUMENTADO (origem).** Jesus era provavelmente de Nazaré.

**O que é afirmação teológica — e onde a historiografia para:**
- **FATO DOCUMENTADO (limite epistemológico, na própria fonte).** "The historical Jesus is not the same thing as the theological Jesus." Questões como se Deus estava em Jesus Cristo são coisas sobre as quais os historiadores **não podem** "pronounce about one way or another". A aula define o "Jesus histórico" como "an account of Jesus that modern historians construct" com ferramentas históricas — não o Jesus "real", nem o Jesus da fé cristã.
- **Pelo protocolo §6, este parecer para aqui.** A afirmação de fé não é confirmada nem refutada por nada acima. O que se registra é: a historiografia aceita a existência; declara-se incompetente quanto à afirmação teológica; e considera a camada de divinização dos textos como produto da comunidade autora (ver 3.B, Evangelho de João).

**Método histórico aplicado — FATO DOCUMENTADO (aula 13):** quatro critérios: **atestação múltipla** ("more than one independent source that has a saying or an event about Jesus"); **dissimilaridade** ("Something that swims against the tide of early Christian expectation" é mais provavelmente histórico); **coerência social** (material que reflete a vida posterior da igreja, como as regras eclesiásticas de Mateus 18, é tratado como anacrônico); e **coerência**, que a aula chama "a very loose kind of criterion to use for historical purposes".

**Fontes não cristãs — NÃO CONFIRMADO nesta pesquisa.**
- **FATO sobre a fonte:** a aula 13 de Yale **não menciona Josefo nem Tácito**. Suas únicas referências não cristãs são a Platão e Xenofonte, usados como analogia para a dificuldade de reconstruir Sócrates.
- As buscas retornaram apenas fontes terciárias (espelhos de Wikipédia, site de divulgação) e duas páginas acadêmicas que **falharam** (ver §4: HTTP 404 e HTTP 403). O artigo de acesso aberto que abri (van Henten, HTS 2015) trata de Josefo e do Templo e **não** sustenta nada sobre o *Testimonium Flavianum* na página lida.
- Portanto: **não afirmo nada** sobre o conteúdo, a autenticidade ou o valor probatório de Tácito (*Annales*) ou de Josefo (*Antiguidades* 18 e 20). Isso é lacuna de pesquisa, **não** prova contrária. Pendência nomeada em §5.

### 3.B Corpus e transmissão

- **FATO DOCUMENTADO (não escreveu).** Nada nas aulas lidas atribui escrito algum a Jesus; o corpus é integralmente de terceiros. **Jesus não tem corpus autoral próprio.**
- **FATO DOCUMENTADO (tradição oral antes dos textos).** Aula 2, "From Stories to Canon": "We know that there were oral traditions about Jesus. People would tell stories about Jesus in their churches"; e "different disciples of Jesus were remembering some of his sayings and passing them around". Sobre Pápias: ele "trusted that traditional living voice more than he trusted written documents". Fonte: https://oyc.yale.edu/religious-studies/rlst-152/lecture-2
- **FATO DOCUMENTADO (anonimato e atribuição posterior).** Aula 2: "Basically, what modern scholars believe is that all four of these gospels were anonymously published"; "What happened was, these names got attached to these documents"; "People thought that these documents eventually were written by the people whose names that they possess."
- **FATO DOCUMENTADO (Marcos).** Aula 6, "The Gospel of Mark": "I believe that the Gospel of Mark may have been written right before 70 or right around 70"; "Some people believe it was written after 70"; o título "it doesn't say 'according to Mark' in the title because that name was added later"; e "we don't believe that it was the historical John Mark who wrote the Gospel". A aula 2 resume: "It probably was written around the year 70." Fonte: https://oyc.yale.edu/religious-studies/rlst-152/lecture-6
- **FATO DOCUMENTADO (Mateus).** Aula 7: "I think Matthew was written after the year 70"; "Most of the scholars date it to somewhere in the 80s"; "maybe not earlier then the year 80, maybe not later than the year 90, we're guessing on this". Fonte: https://oyc.yale.edu/religious-studies/rlst-152/lecture-7
- **FATO DOCUMENTADO (Lucas e prioridade de Marcos).** Aula 2: "Matthew and Luke were both written after Mark, and they used Mark as sources." Aula 6: Lucas acrescenta a destruição do Templo, o que a aula toma como indício de data posterior. Aula 7: Mateus e Lucas estavam "using Mark as a source".
- **FATO DOCUMENTADO (questão sinótica e Q).** Aula 7: Mateus "probably used Q, this hypothetical document because we find that by comparing Luke and Matthew"; "we don't have Q as a physical document to actually compare it with"; e a reconstrução de Q é "all of course pure speculation". A aula 2 apresenta a questão sinótica como problema de "Who was written first, who copied whom, who used whom".
- **FATO DOCUMENTADO (crítica da redação).** Aula 7: "It just means paying attention to how the Gospel writers edited their sources to get out their own message." Exemplos citados pela aula: Mateus **omite** a observação de Marcos de que Jesus "declared all foods clean"; **acrescenta** o episódio de Pedro caminhando sobre as águas ("added that whole little chunk"); e **reordena** o material da fundação da igreja (Pedro como rocha, as chaves do reino) em relação a Marcos.
- **FATO DOCUMENTADO (João: camada teológica explícita).** Aula 11, "Johannine Christianity: the Gospel": "Johannine literature also presents a high Christology that equates Jesus with God"; "In no other Gospel do we get the idea that Jesus existed before his birth"; sobre João 5:18, a frase "thereby making himself equal to God" é acréscimo do autor — "The Gospel writer is editorializing because this is what he believes"; e o detalhe da excomunhão em João 9 é "outright anachronistic". Sobre autoria: "the Gospel of John doesn't tell us it was John", e o discípulo amado — "We don't know who he is". Fonte: https://oyc.yale.edu/religious-studies/rlst-152/lecture-11
- **NÃO CONFIRMADO (data de João).** A aula 11 não data o evangelho; apenas implica data posterior à vida de Jesus. **Não inventar datação.**
- **FATO DOCUMENTADO (língua falada).** Aula 13: Jesus era um camponês judeu que falava sobretudo aramaico.
- **NÃO CONFIRMADO (língua dos evangelhos).** Que os evangelhos canônicos estejam em grego é notório, mas **não foi afirmado em nenhum dos trechos lidos nesta pesquisa**. Registro como não conferido, conforme o protocolo §5.
- **NÃO CONFIRMADO.** Edição crítica, tradução, capítulo e versículo de qualquer passagem. Nenhuma passagem bíblica foi conferida. **Teto F2** para qualquer relação derivada deste parecer.

**O ponto decisivo de B:** há uma distância documentada de aproximadamente quatro a seis décadas (ou mais) entre o acontecimento e o primeiro texto, com transmissão oral no intervalo, publicação anônima, atribuição de autoria posterior, dependência literária entre os sinóticos, uma fonte hipotética que não existe fisicamente, e um quarto evangelho cujo autor, segundo a fonte acadêmica, edita o material para expressar a própria convicção teológica.

### 3.C Pertinência às 48 virtudes

| Virtude | Pertinência | Observação crítica |
|---|---|---|
| **V29 Perdão / V45 Esperança / V47 Amor** | Plausíveis — **mas já cadastradas no acervo** | `TV-V29-tradicoes-cristas`, `TV-V45-tradicoes-cristas`, `TV-V47-tradicoes-cristas`, todas `proposta`, **todas com `workIds: []`** e a justificativa genérica "Referência indicada nos documentos do projeto para esta virtude; justificativa detalhada pendente de curadoria." Um registro "Jesus" duplicaria as três sem acrescentar fonte. |
| **V26 Compaixão / V24 Generosidade / V43 Serviço / V31 Fraternidade / V44 Humildade** | Plausíveis como F2/F3, **se e só se** apoiadas em passagem identificada com edição e tradução | Nenhuma fonte lida nesta pesquisa trata dessas disposições. Afirmá-las agora seria "afinidade temática", vedada pelo Documento 14 §3, princípio 3. E, pela própria natureza do corpus, qualquer relação é com **o que um texto redigido décadas depois lhe atribui**, não com o que ele disse. |
| **V46 Fé** | **Não avaliar sem decisão humana** | Mesma razão de Buda e Krishna, agravada: relacionar Jesus à virtude "Fé" num produto educacional seria lido como posicionamento confessional. |
| **V18 Justiça** | **Falso cognato** | A definição do catálogo é jurídico-política moderna ("direitos, deveres e bem comum"). A pregação reconstruída pela aula 13 é apocalíptica judaica, centrada no reino iminente. Categorias distintas. |
| **V42 Autonomia** — "sem dependência indevida de aprovação ou comando externo" | **Falso cognato forte** | É quase o inverso do enquadramento evangélico de obediência ao Pai. |
| **V30 Tolerância** | **Anacronismo** | Pluralismo moderno de crenças; nada nas fontes lidas o sustenta. |
| **V20 Integridade / V16 Resiliência / V34 Curiosidade / V05 Abertura intelectual / V37 Objetividade** | **Anacronismo** | Conceitos de psicologia, gestão e epistemologia modernas. |

**Ressalva estrutural (a mais importante das três fichas).** A conclusão historiográfica da fonte lida é que Jesus foi um **profeta apocalíptico judeu** — não um teórico do caráter. Ler os evangelhos como catálogo de virtudes é precisamente o tipo de leitura que o Documento 14 §3 (princípio 4, contextualização histórica) e §11 (preservar ambiguidade, distinguir personagem, narrador e posição do autor) mandam evitar. Além disso, há um problema de atribuição em dois níveis: a virtude é atribuída a Jesus, mas o texto que a sustenta é atribuído a um autor anônimo que, no caso de João, a fonte descreve editorializando conforme a própria fé.

### 3.D Riscos

1. **Risco de parecer endossar ou relativizar uma fé (MUITO ALTO — o maior dos três).** Duas leituras simétricas, ambas danosas: para o usuário cristão, incluir Jesus como "uma das 2 a 5 perspectivas", ao lado de Kant e Kahneman, relativiza o que a fé afirma; para o usuário não cristão, pode parecer que a plataforma prega. O acervo não tem campo que sustente a distinção que a própria fonte acadêmica faz ("The historical Jesus is not the same thing as the theological Jesus"). Agravante de contexto: o produto é educacional e já tem um módulo de leitura de um texto religioso (a Gītā); acrescentar um registro-pessoa de Jesus consolida um padrão de hospedar figuras religiosas como vozes.

2. **Atribuição de fala a quem não escreveu (MUITO ALTO).** O campo `question` do Conselho faria o app formular uma pergunta na voz de Jesus, derivada de textos anônimos, redigidos décadas depois, em dependência literária entre si, com acréscimos e omissões documentados (aula 7) e com um autor que "is editorializing because this is what he believes" (aula 11).

3. **Sobreposição com registros existentes (ALTO).** Três loci cristãos já existem:
   - `tradicoes-cristas` — `thinkers.json`, `kind: tradicao`, `council: false`, **campos `field`, `concepts`, `question`, `limits` vazios**, 3 relações (V29, V45, V47) sem obra;
   - `tradicao-cristianismos` — recorte em `tradicoes.json`, 0 relações, cuidado "Diferenciar autores, instituições e épocas";
   - `tradicoes-religiosas` — agregado temático legado, com a `nota` da DEC-CUR-12 declarando escopo insuficiente.
   
   E há quatro pessoas do acervo cuja obra é cristã e **autoral**: `tomas-de-aquino`, `kierkegaard`, `edith-stein`, `simone-weil`. Um registro "Jesus" seria o único registro-pessoa cristão **sem corpus próprio** e, ao mesmo tempo, o de maior exposição simbólica.

4. **Erro de categoria (ALTO, mas de natureza diferente do caso Krishna).** Jesus **é** pessoa histórica (existência aceita pela fonte acadêmica). Logo não é "divindade ou figura mítica" para efeito do §7 — mas é inequivocamente "figura religiosa objeto de culto", a terceira hipótese do mesmo parágrafo. O acervo não tem tipo para "pessoa histórica, sem corpus próprio, objeto de culto numa tradição viva". **Este é o caso em que a lacuna do schema aparece com mais clareza.**

5. **Tradição viva tratada como objeto encerrado (ALTO).** O Documento 14 §8 fala de "Cristianismos", no plural, e manda "Diferenciar autores, instituições e épocas". Um registro-pessoa "Jesus" tenderia a funcionar como representante de todas as igrejas — e nenhuma fonte o autoriza a isso. É o mesmo padrão de erro que a DEC-CUR-03 corrigiu no caso do Dalai Lama, cujo vínculo VIN-DAL-05 ("Líder de todos os budismos") ficou como **"não afirmar"** justamente por falta de fonte.

6. **Anacronismo (ALTO).** Ver 3.C.

7. **Efeito sobre a seleção (MÉDIO-ALTO).** `tradicoes-cristas` tem `council: false`: hoje não há voz cristã-tradicional convocável. Um registro "Jesus" com `council: true` criaria uma, mudando a composição efetiva do Conselho. Protocolo §10: invariante — não alterar comportamento da seleção sem autorização expressa.

### 3.E Classificação proposta

**NÃO CABE sem decisão humana prévia sobre o schema.** Mais exatamente:

- **`pensador-individual` é tecnicamente possível e normativamente problemático.** Tecnicamente, há precedente para "pessoa sem corpus próprio" (`socrates`). Normativamente, o protocolo §7 veda expressamente usar `pensador-individual` para "figura religiosa objeto de culto", e Jesus é o exemplo mais nítido dessa descrição no acervo.
- **`tradicao-corpus` / `escola-corrente` não servem:** descaracterizariam a pessoa, e o corpus já está em `tradicoes-cristas` e `tradicao-cristianismos`.
- **`voz-literaria-artistica` não serve:** ele não é autor de obra literária.
- **Diagnóstico honesto:** falta ao acervo um tipo para **pessoa histórica cujo pensamento chegou só por terceiros e que é objeto de culto numa tradição viva**. Buda e Jesus caem os dois nessa lacuna; Krishna cai numa lacuna diferente (divindade / personagem).

**O que seria necessário** (descrição de custo, **não** recomendação técnica):
- tipo novo em `TipoParticipacao` + `TIPO_PARTICIPACAO` + `papelDoTipo`;
- **decisão de seleção explícita:** mapear para `contextual_corpus` preserva os snapshots v1/v2/v2.1 e as 79 entradas de referência, mas significa que a figura **não** é convocada como voz; mapear para `individual_voice` muda a seleção e exigiria regravar snapshot — vedado pelo protocolo §10 sem autorização expressa, e §11 proíbe regravar para fazer teste passar;
- campo ou mecanismo de **separação entre afirmação histórica e afirmação teológica** na ficha, no espírito de `vinculos.json` (tipo de vínculo + situação `sustentado_por_fonte` / `a_confirmar` / `nao_afirmar`), que é o mecanismo que o acervo já possui e que resolveria exatamente este problema sem inventar nada;
- interface: `CouncilPages.tsx`, cartões, e uma formulação que não personifique nem endosse;
- política editorial sobre fundadores de religião, inexistente no Documento 14;
- testes novos e revisão das suítes existentes (`conselho-tradicoes-dht02`, `conselho-referencias-dht03`, impressões digitais, E2E de biblioteca).

### 3.F Recomendação e decisão humana necessária

**Recomendação do agente: não criar registro-pessoa "Jesus de Nazaré" nesta etapa.** Razão: o risco de o produto parecer endossar ou relativizar uma fé é o mais alto dos três, o ganho de perspectiva é baixo (as três virtudes plausíveis já estão cadastradas, ainda que mal fundamentadas), e o acervo tem trabalho pendente mais útil no mesmo terreno.

| Alternativa | Consequência |
|---|---|
| **C1 — Nada agora, e revisar as três relações cristãs existentes (recomendada)** | V29, V45 e V47 de `tradicoes-cristas` estão hoje sem obra e com justificativa genérica. Dar-lhes obra identificada, edição, tradução e localização (ou declarar "a confirmar") é ganho real de qualidade, sem risco novo. `tradicoes-cristas` tem `council: false`: nenhuma mudança de seleção. Custo baixo. Não atende ao desejo de ter "Jesus" visível. |
| **C2 — Fortalecer `tradicao-cristianismos` com `escopo`/`cuidado` mais finos e remissão às quatro pessoas cristãs autorais do acervo** | Entrega perspectiva cristã com autoria real (Aquino, Kierkegaard, Stein, Weil), sem personificar o fundador. Efeito na seleção: nenhum. |
| **C3 — Registrar como candidato de pesquisa** (`candidatos.json`, `habilitado: false`, `status: proposta`), **sem entrada em `thinkers.json` e sem `council`** | Deixa o nome rastreável e o debate documentado sem expor o produto. Exige a nota ontológica completa. Risco residual: a presença do nome na biblioteca de candidatos já comunica algo. |
| **C4 — Tipo novo** | Resolve a ontologia e permitiria usar o mecanismo de `vinculos.json` para separar o histórico do teológico — tecnicamente a solução mais honesta. Mas custo alto, precedente aberto para qualquer fundador, e exige política editorial religiosa que o Documento 14 não tem. Decisão arquitetural e editorial, não curatorial. |
| **C5 — `pensador-individual` com nota** | **Contraindicado.** Contraria a letra do protocolo §7 para figura religiosa objeto de culto; se vier com `council: true`, muda a seleção; e nenhuma relação poderia passar de F2 hoje. |

**Decisão humana necessária (4 pontos):** (1) existe política editorial do produto sobre fundadores de religião? Se não, ela precede qualquer cadastro, e deve valer para os três nomes de uma vez; (2) se houver registro, ele é voz convocável (muda a seleção, exige comparação de snapshots e autorização expressa) ou corpus de apoio (não muda)? (3) o acervo adota um mecanismo de separação entre afirmação histórica e afirmação teológica, no modelo de `vinculos.json`? (4) as três relações cristãs existentes são revistas primeiro?

---

## 4. Registro de acesso às fontes (protocolo §5)

### 4.1 Fontes abertas e lidas

| URL | Código | Natureza | Alcance da leitura |
|---|---|---|---|
| https://plato.stanford.edu/entries/buddha/ | 200 | Enciclopédia acadêmica (SEP) | Lida; citações das seções Introdução, 1, 2 e 5 |
| https://iep.utm.edu/buddha/ | 200 | Enciclopédia acadêmica (IEP) | Lida; citações das seções *a. Dates*, *b. Sources*, *c. Life*, *d. Significance* |
| https://plato.stanford.edu/entries/ethics-indian-buddhism/ | 200 | Enciclopédia acadêmica (SEP) | Lida; citações das seções 1, 2, 3, 4, 6, 7 |
| https://iep.utm.edu/bhagavad-gita/ | 200 | Enciclopédia acadêmica (IEP) | **Parcial em duas passagens:** caracteres 0–100 000 e 100 000–125 238. Nenhuma seção foi lida integralmente em verbatim |
| https://iep.utm.edu/hindu-ph/ | 200 | Enciclopédia acadêmica (IEP) | **Parcial:** caracteres 0–100 000 de 105 874; os 5 874 finais não foram lidos |
| https://chs.harvard.edu/kevin-mcgrath-heroic-k%E1%B9%9B%E1%B9%A3%E1%B9%87a-portrait-of-a-charioteer | 200 | Publicação acadêmica institucional (Center for Hellenic Studies, Harvard) | **Parcial:** caracteres 0–100 000 de 174 025; os 74 025 finais não foram lidos |
| https://oyc.yale.edu/religious-studies/rlst-152 | 200 | Universidade (Open Yale Courses) — índice do curso | Lida (lista de 26 aulas) |
| https://oyc.yale.edu/religious-studies/rlst-152/lecture-2 | 200 | Universidade (transcrição de aula, Dale B. Martin) | Lida |
| https://oyc.yale.edu/religious-studies/rlst-152/lecture-6 | 200 | idem | Lida |
| https://oyc.yale.edu/religious-studies/rlst-152/lecture-7 | 200 | idem | Lida |
| https://oyc.yale.edu/religious-studies/rlst-152/lecture-11 | 200 | idem | Lida |
| https://oyc.yale.edu/religious-studies/rlst-152/lecture-13 | 200 | idem | Lida |
| https://hts.org.za/index.php/hts/article/view/2944 | 200 | Artigo revisado por pares, acesso aberto (van Henten, J. W., "Josephus, fifth evangelist, and Jesus on the Temple", *HTS Teologiese Studies / Theological Studies* 71(1), art. a2944, 2015; DOI 10.4102/hts.v71i1.2944) | **Só a página de resumo.** O texto completo não foi aberto. **Não sustenta nenhuma afirmação deste relatório.** |

### 4.2 Fontes que falharam — registradas com o código, sem contorno

| URL | Código | Observação |
|---|---|---|
| https://bibleinterp.arizona.edu/node/3155 | **HTTP 404 Not Found** | "Extrabiblical Evidence for Jesus' Historicity" (hospedado pela University of Arizona). Apareceu em resultado de busca; a URL não resolve |
| https://www.bibleodyssey.org/articles/jesus/ | **HTTP 403 Forbidden** | Bible Odyssey (Society of Biblical Literature). **Não foi tentado contorno com cabeçalho de navegador falso**, conforme o protocolo §5 |

### 4.3 Resultados de busca não usados como base

Buscas retornaram, entre outros: espelhos de Wikipédia; `history.com`; `ebsco.com` (*research starters*); `wikiwand.com`; páginas de JSTOR, Brill, Cambridge e Oxford University Press **apenas como resumos de resultado**, sem abertura das páginas; e um *substack*. **Nada disso foi usado como fundamento de qualquer afirmação deste relatório.** Em particular:

- A datação da primeira escrita do Cânone Pāli no século I a.C. é afirmada aqui **só** com base na IEP lida, e como possibilidade, não como fato estabelecido. Convergências relatadas em resumos de busca (Oxford Research Encyclopedia, EBSCO, Anālayo/Universidade de Hamburgo) **não** foram conferidas.
- A edição crítica do *Mahābhārata* do Bhandarkar Oriental Research Institute (direção geral de V. S. Sukthankar) aparece aqui **como pendência nomeada**, não como fato: volumes, anos, editores e o tratamento do Bhīṣma parvan não foram conferidos em fonte aberta.
- Sobre Tácito, Josefo, Suetônio e Plínio o Jovem: **nenhuma afirmação de conteúdo**, porque as duas páginas acadêmicas tentadas falharam (404 e 403).

---

## 5. Pendências de pesquisa que este parecer deixa abertas

| # | Pendência | Para quê |
|---|---|---|
| 1 | Fontes não cristãs sobre Jesus (Tácito, *Annales* 15.44; Josefo, *Antiguidades* 18 e 20), em fonte acadêmica aberta e lida | Completar 3.A. Rotas sugeridas: texto completo de van Henten (HTS, DOI 10.4102/hts.v71i1.2944); Bible Odyssey por outra rota; *New Testament Studies* (Cambridge) |
| 2 | Datação e autoria do Evangelho de João em fonte lida | 3.B deixou em NÃO CONFIRMADO |
| 3 | Língua dos evangelhos canônicos, em fonte lida | 3.B deixou em NÃO CONFIRMADO (notório, não conferido) |
| 4 | Datação do Bhagavad Gītā isoladamente do épico, e identificação do *parva* (pendência que já existia no repositório, DEC-CUR-13) | 2.B; e pendência já aberta do acervo |
| 5 | Língua do Gītā, em fonte específica | 2.B deixou em NÃO CONFIRMADO |
| 6 | Estado da crítica textual do Gītā dentro da edição crítica do *Mahābhārata* | 2.B; nenhuma fonte lida trata do assunto |
| 7 | Língua provavelmente falada pelo Buda histórico | 1.B deixou em NÃO CONFIRMADO; a SEP recusa-se a nomeá-la |
| 8 | Status do Buda e de Krishna como objetos de culto nas tradições contemporâneas, em fonte acadêmica | 1.A e 2.D; afirmado aqui só como risco, não como fato conferido |
| 9 | Edições críticas e traduções de referência para qualquer passagem dos três corpora | Pré-requisito para sair do teto F2 (protocolo §3) |
| 10 | Parte final não lida de três fontes: IEP "Hindu Philosophy" (5 874 caracteres), CHS/McGrath (74 025), IEP "The Bhagavad Gita" (lida em duas passagens, sem verbatim integral) | Reabertura antes de qualquer validação |

## 6. O que este parecer NÃO fez

- Não alterou nenhum arquivo do repositório (trabalho somente de leitura, conforme o pedido).
- Não propôs nenhuma relação pensador–virtude. A seção C de cada ficha **avalia pertinência**, como pedido, e não propõe relação.
- Não classificou ninguém. As seções E são análise de encaixe nos tipos, e toda conclusão fica como decisão humana.
- Não atribuiu nível F1–F4 a nada. Registrou apenas que, sem trecho conferido, o teto é F2 (protocolo §3).
- Não confirmou nem refutou nenhuma afirmação de fé.
- Não inventou datação, obra, passagem, citação, edição, tradutor nem paginação.
- Não contornou os dois bloqueios encontrados (HTTP 404 e HTTP 403).

**Próximo passo previsto pelo protocolo §8:** contestação independente por `curation-red-team` antes de este parecer virar recomendação.
