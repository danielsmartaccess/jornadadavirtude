# C2 — Avaliação curatorial de três nomes propostos: Ganesha, Shiva e Lobsang Rampa

| Campo | Valor |
|---|---|
| Agente | `historical-scholar` |
| Data | 2026-12-07 |
| Natureza | Pesquisa e parecer curatorial. **Nenhum arquivo do repositório foi alterado.** |
| Repositório lido | `<raiz do repositório>` |
| Regras aplicadas | `docs/governanca/curadoria/evolucao/protocolo-curadoria.md` (v1.0); Documento 14, §5, §8 e §9; ADR-CUR-02 (DEC-CUR-02, DEC-CUR-03, DEC-CUR-12, DEC-CUR-13) |
| Decisões | Nenhuma. Tudo abaixo é recomendação; habilitar, classificar, criar tipo ou alterar schema é **decisão humana** (protocolo §12) |

---

## 0. Método, limites e fontes

### 0.1 Base no repositório (conferida arquivo por arquivo)

| Fato do repositório | Onde |
|---|---|
| Cinco tipos de participação, e só cinco | `src/domain/curadoria.ts`, `type TipoParticipacao` (linhas 24–29) |
| `tradicao-corpus` e `escola-corrente` → `contextual_corpus`; `voz-literaria-artistica` → `literary_voice`; demais → `individual_voice` | `src/domain/curadoria.ts`, `papelDoTipo` |
| Corpus de apoio **não ocupa vaga** entre as 2–5 vozes | ADR-CUR-02, DEC-CUR-02, item 2 (`POLITICA_V2.corpusOcupaVaga = false`) |
| Não existe tipo para divindade, figura mítica ou figura religiosa objeto de culto | protocolo §7 (explícito) |
| 48 virtudes, cada uma com `definition`, `notConfuse`, `deficiency`, `excess` e `behaviors` | `src/data/virtues.json` (784 linhas, V01–V48) |
| `tradicao-hinduismo`: escopo **"Bhagavad Gita, Vedānta, Yoga e Bhakti"**; cuidado "Não tratar Hinduísmo como sistema único"; `corpora: ["corpus-bhagavad-gita"]`; `autoresRelacionados: []`; `registrosNoCatalogo: []` | `src/data/curadoria/tradicoes.json`, linha 5 |
| `corpus-bhagavad-gita`: `parteDe: tradicao-hinduismo`, `obras: ["W11"]`, `edicaoTraducao: "a confirmar"`, `conflito` registrando que o texto ocorre no início do sexto livro do Mahābhārata (IEP) | `tradicoes.json`, linha 6 |
| `bhagavad-gita` (catálogo): `kind: "tradicao"`, `council: false`, `workIds: ["W11"]` | `src/data/thinkers.json`, linhas 908–925 |
| Única relação do Gita com virtude: `TV-V11-bhagavad-gita` → V11 Equanimidade, `priority: 2`, `status: "proposta"`, justificativa genérica ("justificativa detalhada pendente de curadoria") | `src/data/thinker-virtues.json`, linhas 711–726 |
| Classificação do Gita: `tipo: "tradicao-corpus"`, universo `tradicoes-espirituais` | `src/data/curadoria/classificacao.json`, linha 47 |

**FATO DOCUMENTADO (repositório):** uma varredura por `ganesh|ganeśa|shiva|śiva|siva|rampa|lobsang|hoskin` em `src/` e `docs/` não retorna **nenhum** registro dos três nomes. Os três seriam registros novos. O único material hindu do acervo é o trio `bhagavad-gita` / `corpus-bhagavad-gita` / `tradicao-hinduismo`, mais os candidatos de escopo indiano em `candidatos.json` (Tagore, Tiruvalluvar, B. R. Ambedkar — todos `habilitado: false`).

### 0.2 Fontes abertas e lidas

| # | Fonte | Natureza | Como foi lida |
|---|---|---|---|
| F1 | V. S. Sukthankar, *Prolegomena* ao Ādiparvan da edição crítica do Mahābhārata (Bhandarkar Oriental Research Institute, 1933). PDF: https://gretil.sub.uni-goettingen.de/gretil_elib/Suk933__Sukthankar_ProlegomenaMBh1.pdf | **Fonte primária da crítica textual** | PDF baixado (HTTP 200, 24,0 MB) e convertido com `pdftotext -layout`; trechos lidos literalmente. A conversão **perde os diacríticos** ("Gaea" = Gaṇeśa) e perde parte da numeração de páginas |
| F2 | Paul B. Courtright, verbete "Gaṇeśa", *Encyclopedia of Religion* (1987), reproduzido em https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/ganesa | Enciclopédia acadêmica, verbete assinado | WebFetch (leitura mediada por modelo) |
| F3 | Internet Encyclopedia of Philosophy, "Kashmiri Shaiva Philosophy": https://iep.utm.edu/kashmir/ | Enciclopédia acadêmica revisada | WebFetch |
| F4 | *The Concise Oxford Dictionary of World Religions*, verbete "Śaivism", reproduzido em https://www.encyclopedia.com/environment/encyclopedias-almanacs-transcripts-and-maps/saivism | Dicionário acadêmico de referência, verbete **não assinado** | WebFetch |
| F5 | D. Goodall, S. Hatley, H. Isaacson e S. Raman (orgs.), Introdução a *Śaivism and the Tantric Traditions: Essays in Honour of Alexis G.J.S. Sanderson*, Gonda Indological Studies 22, Brill, 2020. DOI 10.1163/9789004432802_002, licença CC BY-NC 4.0 | Volume acadêmico, acesso aberto | **Lida em espelho de terceiros** (https://vishvasa.github.io/AgamaH_shaivaH/meta/articles/shaivism_and_the_Tantric_Traditions/0/Introduction) porque o original na OAPEN falhou. Verificação **média**: o DOI e a licença constam no espelho e coincidem com os metadados do editor |
| F6 | Agehananda Bharati, "Fictitious Tibet: The Origin and Persistence of Rampaism", *Tibet Society Bulletin*, vol. 7, 1974. Reprodução: http://www.serendipity.li/baba/rampa.html | Artigo de antropólogo acadêmico (Syracuse University) que **foi um dos pareceristas do manuscrito** | WebFetch e, depois, cópia local para leitura literal de trechos longos |
| F7 | "Religion: Private v. Third Eye", *Time*, 17 de fevereiro de 1958: https://time.com/archive/6800392/religion-private-v-third-eye/ | **Reportagem de época** | WebFetch |
| F8 | Sarah Penicka, "Lobsang Rampa: The Lama of Suburbia", *Sydney Studies in Religion*, número "On a Panegyrical Note: Studies in Honour of Garry W Trompf", 2008, pp. 113–125: https://openjournals.library.sydney.edu.au/SSR/article/view/128 | Artigo em periódico universitário | PDF convertido com `pdftotext`; **lido integralmente e literalmente** |
| F9 | Donald S. Lopez Jr., "Lobsang Rampa: The Mystery of the Three-Eyed Lama", *Tricycle*, inverno de 1998: https://tricycle.org/magazine/lobsang-rampa-mystery-three-eyed-lama/ | Texto do principal tibetólogo que estudou o caso, em revista não acadêmica; corresponde ao material de *Prisoners of Shangri-La* (University of Chicago Press, 1998) | WebFetch |

### 0.3 URLs que falharam (protocolo §5)

| URL | Código / erro | Consequência |
|---|---|---|
| https://www.journals.uchicago.edu/doi/10.1086/462590 (Doniger O'Flaherty, *History of Religions*) | **HTTP 403** | Metadados e paráfrase vêm de resumo de busca, não da página do editor. **Nenhuma citação literal** foi feita dessa fonte |
| https://www.sanskritdocuments.org/mirrors/mahabharata/Suk933__Sukthankar_ProlegomenaMBh1.txt | **HTTP 301 → HTTP 403** | Substituída pelo PDF da GRETIL (F1), que abriu |
| https://is.muni.cz/el/phil/podzim2007/RLB229/um/3951549/Bharati_Fictitious_Tibet.txt?lang=en | HTTP 200, mas o corpo era um **desafio anti-robô em JavaScript**, sem texto | Substituída pela reprodução em serendipity.li (F6) |
| https://library.oapen.org/bitstream/20.500.12657/42543/1/9789004432802.pdf | **HTTP 403** (curl) e **ECONNRESET** (WebFetch) | Introdução lida em espelho (F5), com verificação declarada como média |
| https://library.oapen.org/handle/20.500.12657/42543 | **ECONNRESET** | Metadados do volume não conferidos na página do repositório |

**Declaração sobre cabeçalhos (protocolo §5).** Nenhum bloqueio foi contornado. Em uma única requisição (serendipity.li) passei `-A "Mozilla/5.0"` por hábito de script; aquele site **não estava bloqueando** — o mesmo conteúdo já havia sido obtido por WebFetch sem cabeçalho algum, e os dois resultados coincidem. Nos casos em que houve bloqueio real (uchicago, OAPEN, sanskritdocuments), **não houve nova tentativa com cabeçalho falso**: a fonte foi substituída ou a afirmação foi rebaixada.

### 0.4 Limites desta rodada

- Não li as monografias de referência: Courtright, *Gaṇeśa: Lord of Obstacles, Lord of Beginnings* (Oxford UP, 1985); R. Brown (org.), *Ganesh: Studies of an Asian God* (SUNY, 1991); G. Bailey, *Gaṇeśapurāṇa, Part I* (Harrassowitz, 1995); Doniger O'Flaherty, *Asceticism and Eroticism in the Mythology of Śiva* (Oxford UP, 1973); Sanderson, "The Śaiva Literature", *Journal of Indological Studies* 24–25 (2014); Lopez, *Prisoners of Shangri-La* (Chicago, 1998). Cito-as como **referências bibliográficas não lidas**, nunca como sustentação de passagem ou datação.
- Não li nenhuma página de jornal de 1958 em fac-símile.
- Cobertura **fraca** de Vīraśaiva/Liṅgāyat: só o verbete de dicionário (F4). Basava e a literatura *vacana* não foram verificados.
- Não li nenhuma fonte primária sânscrita, tâmil ou tibetana. Nenhuma passagem, verso, página ou tradução é citada a partir de memória.

---

## 1. GANESHA (Gaṇeśa)

### A. Natureza ontológica

**FATO DOCUMENTADO (F2).** Gaṇeśa é uma **divindade hindu**, com cabeça de elefante, filho de Śiva e Pārvatī, chefe dos *gaṇas* (acompanhantes) de Śiva. Tem templos próprios e aparece como guardião de portal em templos de outras divindades; é cultuado por hindus de muitas filiações sectárias. Os **Gāṇapatyas**, que o tomam como divindade principal, concentram-se no sul e no oeste da Índia.

**FATO DOCUMENTADO (F2).** O verbete qualifica as origens como "obscure" e registra três balizas, que não coincidem entre si: a evidência numismática sugere origem no **século I d.C.** ("Numismatic evidence suggests that Gaṇeśa originated in the first century ce"); a evidência escultórica situa a entrada no panteão **cerca de quatro séculos depois** ("Sculptural evidence places his entry into the Hindu pantheon about four centuries later"); e ele está "well established in myth and cult by the fifth century". O mesmo verbete registra que a literatura dos Dharmasūtras, **anterior aos mitos de Gaṇeśa**, prescreve rituais **contra** os *vināyakas*, demônios de iconografia anã semelhante à dele, e que alguns estudiosos consideram que ele pode ter se originado como um desses demônios.

**FATO DOCUMENTADO (F2).** As referências védicas a um *gaṇapati* e a *hastimukha* "elefante-faced" são, segundo o verbete, mais provavelmente referências a Bṛhaspati, Indra ou Śiva do que a Gaṇeśa, embora devotos as leiam como prova de raízes védicas.

**Conclusão.** Nenhuma fonte acadêmica lida trata Gaṇeśa como pessoa histórica. Não há nascimento, morte, biografia, corpus autoral nem testemunho de contemporâneos — não há, portanto, o objeto que o tipo `pensador-individual` pressupõe ("pessoa com corpus autoral identificável", `src/domain/curadoria.ts`, `TIPO_PARTICIPACAO`). **INFERÊNCIA (forte, sustentada por F2):** Gaṇeśa é objeto de culto e personagem de corpus mítico, não sujeito de uma obra.

**Observação de respeito (protocolo §6).** A afirmação de fé de que Gaṇeśa existe e age não é confirmada nem refutada pela historiografia. O que se diz acima é sobre o **registro documental da figura** e sobre a categoria do acervo, não sobre a fé de ninguém.

### B. Corpus e transmissão

**FATO DOCUMENTADO (F2).** O verbete remete o mito do nascimento e da decapitação "aos Purāṇas e às tradições de folclore vernacular", sem nomear obra.

**Achado decisivo — o Mahābhārata não sustenta Gaṇeśa. FATO DOCUMENTADO, fonte primária da crítica textual (F1).** A associação textual mais conhecida de Gaṇeśa — a de escriba do Mahābhārata, sob ditado de Vyāsa — está **excluída da edição crítica**:

- O episódio é relegado ao **Apêndice I, nº 1** da edição crítica do Ādiparvan. Sukthankar: *"It is unnecessary to dilate on the Gaṇeśa episode, which, on the face of it, is a later addition, and which has been dealt with so often by different critics."*
- Sobre os manuscritos da versão caxemirense: *"...while K4.6 have found place even for the venerable elephant-headed Gaṇeśa, who is unquestionably a late Northern intruder."*
- Sobre a história em si, na **p. LXXV** dos *Prolegomena*: *"Only a very late interpolation in some inferior Devanāgarī manuscripts speaks of the text as having been written down by Gaṇeśa to the dictation of Vyāsa, a fantastic story that we may ignore with an easy conscience."*
- O trecho é ausente de toda a recensão do Sul: *"...the Gaṇeśa passage, which is found only in certain Northern manuscripts and is entirely missing in the Southern manuscripts."*
- O mesmo documento registra que o *Specimen* de H. Lüders (Leipzig, 1908) já traziam a "interpolação Brahmā-Gaṇeśa" num **apêndice**.

Localização: trechos acima nos *Prolegomena*; a frase sobre a interpolação tardia está na p. LXXV. As demais ocorrências estão nas seções sobre a versão K e sobre as "omissões" de V, cujos números de página **não são legíveis** na conversão OCR do fac-símile da GRETIL — registrado como limite, não suprido por presunção.

**CONTESTADO / verificação fraca.** O *Gaṇeśa Purāṇa* e o *Mudgala Purāṇa* são os *upapurāṇas* dedicados a ele. A datação é disputada na literatura (atribuições recolhidas em resumo de busca, não nas obras originais: Preston para 1100–1400; Farquhar para 900–1350; Stevenson para o séc. XVII ou depois; Brockington para os sécs. XIV–XV; Hazra e Granoff divergindo sobre qual dos dois textos é anterior; sem edição crítica; tradução e estudo da *Upāsanākhaṇḍa* por Greg Bailey, 1995). **Não li nenhuma dessas obras.** Essas datações **não devem entrar no repositório** com base neste relatório: exigem leitura de Bailey, Granoff e Brockington.

**Conclusão sobre transmissão.** O corpus de Gaṇeśa é purânico e litúrgico, de camadas tardias e datação disputada, sem edição crítica para os *upapurāṇas* que lhe são dedicados. Não há autoria, não há tradutor nem edição identificáveis, e a associação épica mais famosa é uma interpolação reconhecida. **Pelo protocolo §3, o teto de fundamentação para qualquer relação seria F2, e realisticamente F3 ou F4.**

### C. Pertinência às 48 virtudes, pela definição do catálogo

Leitura de `src/data/virtues.json`: cada uma das 48 entradas é definida como **disposição, capacidade ou hábito de uma pessoa**, com três campos que só fazem sentido para um agente humano em formação — `deficiency`, `excess` e `behaviors`. Os `behaviors` são atos humanos concretos e verificáveis ("Evita consultar o celular durante conversas importantes", V04 Atenção; "Cumpre horários", V38 Disciplina; "Verifica informações", V36 Amor à verdade).

- **Falso cognato nº 1 — "Sabedoria" (V02) e "Discernimento" (V03).** A atribuição popular de sabedoria e inteligência a Gaṇeśa **não aparece** no verbete acadêmico lido: F2 descreve remoção *e criação* de obstáculos, a senhoria sobre os *gaṇas*, a ordem de Śiva para que ele seja adorado antes de qualquer empreendimento, e funções protetoras — e **não menciona sabedoria nem aprendizado**. O verbete observa ainda que "Lord of beginnings" aparece ali apenas no título do livro citado, não como descrição. Registrar V02 ou V03 seria importar atribuição devocional e popular como se fosse achado textual.
- **Falso cognato nº 2 — remover obstáculos ≠ virtude.** "Senhor dos obstáculos" é uma **função divina exercida em favor do devoto**, não uma disposição que o devoto adquire por exercício. No vocabulário do catálogo, não existe virtude correspondente; a aproximação com V14 Perseverança ou V13 Fortaleza inverteria o agente (quem persevera é a pessoa; quem removeria o obstáculo seria a divindade).
- **Falso cognato nº 3 — V46 Fé.** Aqui a incompatibilidade é estrutural: uma divindade é **objeto** de fé, nunca portadora dela. A própria nota de V46 em `virtues.json` ancora a virtude na tradição de Tomás de Aquino, como virtude teologal de um sujeito humano. Atribuir V46 a Gaṇeśa é inversão de categoria.
- **Anacronismo.** O catálogo das 48 é construído a partir de categorias aristotélicas, tomistas e da psicologia contemporânea (a estrutura `deficiency`/`excess`/`excessApparent` é a doutrina da mediania). Projetá-lo sobre uma figura purânica é exatamente o que o Documento 14 §3.4 proíbe: aplicações contemporâneas devem ser identificadas como interpretações, não como posições de autores antigos — e aqui não há nem autor.
- **Veredito.** **Nenhuma** das 48 virtudes é sustentável para Gaṇeśa com base nas fontes lidas. Qualquer relação proposta seria F3 na melhor hipótese, e F4 pelo critério "vaga, anacrônica… ou sem fonte adequada" (Documento 14 §9.1) — e F4 é decisão humana que retira a relação da seleção (protocolo §3).

### D. Riscos, incluindo sobreposição com o acervo

1. **Erro de categoria (risco certo, não eventual).** Não há tipo. Registrar como `pensador-individual` é o erro que o protocolo §7 nomeia textualmente.
2. **Sobreposição com `tradicao-hinduismo`, com efeito perverso.** O escopo registrado é "Bhagavad Gita, Vedānta, Yoga e Bhakti". Material purânico e gāṇapatya **não está nesse escopo**. Logo, há só duas saídas e as duas exigem decisão humana: ou se amplia o recorte de `tradicao-hinduismo` para além do que o Documento 14 §8 transcreve, ou Gaṇeśa entra como registro órfão, sem tradição que o contextualize.
3. **Sobreposição com `bhagavad-gita` / `corpus-bhagavad-gita` / W11.** A sobreposição **não é textual** — o Gita é material vaiṣṇava, de Kṛṣṇa, e nada no corpus de Gaṇeśa coincide com ele. A sobreposição é **de vaga e de universo**: os dois ocupariam o mesmo recorte visível ("Hinduísmo") no universo `tradicoes-espirituais`, com a diferença de que o Gita já tem registro, obra (W11), classificação e uma relação cadastrada (TV-V11), e Gaṇeśa não teria nenhuma fonte elegível. O resultado seria piorar a qualidade média do universo, não ampliá-lo.
4. **Homogeneização.** Gaṇeśa é cultuado transversalmente (śaiva, smārta, gāṇapatya) e tem formas fora do hinduísmo e fora da Índia. Um registro único achataria essa pluralidade — o oposto do `cuidado` já inscrito em `tradicao-hinduismo`.
5. **Risco de desrespeito e de credibilidade.** O Conselho faz perspectivas falarem sobre dilemas do usuário. Pôr uma divindade viva de culto nessa posição aproxima o produto de **ventriloquismo religioso**: a DEC-CUR-02 item 6 e o Documento 14 §5 já proíbem que um corpus receba biografia ou fale em primeira pessoa; com uma divindade o problema é maior, porque o registro pareceria *falar por* um objeto de devoção de centenas de milhões de pessoas. Isso expõe a plataforma a crítica legítima de apropriação, sem ganho curatorial.

### E. Classificação proposta ou declaração de que não cabe

**Declaração: Gaṇeśa não cabe em nenhum dos cinco tipos existentes.**

| Tipo | Por que não serve |
|---|---|
| `pensador-individual` | Não é pessoa e não tem corpus autoral |
| `perspectiva-cientifica-profissional` | Não há pesquisa, prática nem teoria de um campo |
| `voz-literaria-artistica` | Não é autor; é personagem e objeto de culto. A voz literária do tipo pressupõe "autor cuja obra oferece representação" |
| `tradicao-corpus` | A divindade não é o corpus. O corpus seria "literatura purânica e gāṇapatya" — outro registro, com outro nome |
| `escola-corrente` | A escola é o **gāṇapatya**, não a divindade. Também outro registro |

**Se o responsável pelo produto quiser incluí-lo de todo modo**, seria necessário um tipo novo (p. ex. `divindade-figura-mitica`), com este impacto, todo ele decisão humana:

- **Schema/domínio:** novo valor na união `TipoParticipacao`; nova entrada no mapa `TIPO_PARTICIPACAO`; tratamento explícito em `papelDoTipo`, que **tem de devolver `contextual_corpus`** — caso contrário o novo tipo cairia no `return 'individual_voice'` final e passaria a **ocupar vaga** entre as 2–5 vozes, alterando o comportamento da seleção (invariante do protocolo §10).
- **Dados:** entrada em `classificacao.json` e, se houver recorte, em `tradicoes.json`; nenhuma entrada em `thinkers.json` sem decisão sobre a contagem histórica dos 27/34.
- **Interface:** rótulo próprio na biblioteca e na página de detalhe (hoje `PAPEL_SELECAO` só tem três textos); filtros por tipo; texto que deixe claro que não é pessoa e não fala em primeira pessoa.
- **Seleção:** verificação de que os snapshots v1, v2 e v2.1 e as 79 entradas de referência **não mudam**; se mudarem, é alteração intencional de seleção e exige registro próprio (ADR).
- **Testes:** teste que fixe `papelDoTipo` do novo tipo; teste que prove que nenhuma divindade é convocável como voz; teste que prove que nenhum snapshot mudou; e teste de que o novo tipo não recebe relação com virtude sem evidência F1–F3.

**Enquadramento honesto alternativo (sem tipo novo):** um registro `tradicao-corpus` de **"Corpus purânico e gāṇapatya"**, ou um `escola-corrente` **"Gāṇapatyas"**, em que Gaṇeśa apareça no `escopo` como **tema e objeto** do corpus, nunca como voz. Isso é compatível com o schema atual, não ocupa vaga e é honesto quanto ao que a literatura sustenta. Ainda assim exige pesquisa própria (datação, edições, recorte) antes de qualquer relação com virtude.

### F. Recomendação

**Não incluir Ganesha como perspectiva do Conselho, em nenhum dos cinco tipos.** Base: é divindade e não pessoa (F2); o corpus é tardio, de datação disputada e sem edição crítica para os textos que lhe são dedicados; a associação textual mais citada é interpolação excluída da edição crítica (F1); e nenhuma das 48 virtudes se sustenta pela definição do catálogo.

Alternativas, em ordem de preferência:

1. **Nada.** O acervo não fica pior sem Gaṇeśa; fica pior com um registro sem fonte elegível.
2. **Se o objetivo for cobrir o hinduísmo além do Gita:** decisão humana que (a) amplie explicitamente o escopo de `tradicao-hinduismo` ou crie um recorte novo (p. ex. "Śaivismos" ou "Corpus purânico"), e (b) registre **autores reais** como candidatos `pensador-individual` — Śaṅkara, Rāmānuja, Abhinavagupta são pessoas com corpus autoral identificável e literatura acadêmica abundante. Isso resolve a lacuna real: hoje a filosofia hindu está representada no acervo apenas por um corpus anônimo com uma relação genérica.
3. **Se o objetivo for figura indiana reconhecível:** `tiruvalluvar` e `rabindranath-tagore` **já são candidatos registrados** (`candidatos.json`), com obra identificável e sem nenhum dos problemas acima. Ativar a pesquisa deles custa menos e entrega mais.

---

## 2. SHIVA (Śiva)

### A. Natureza ontológica

**FATO DOCUMENTADO (F4).** No śaivismo cultua-se "Śiva ou uma de suas formas ou símbolos"; no Trika, "Deus (Śiva)" é uma das três categorias, ao lado de energia (*śakti*) e indivíduo (*aṇu*). Śiva é tratado ali predominantemente como **divindade**.

**FATO DOCUMENTADO (F3).** Na filosofia śaiva da Caxemira, Śiva é ao mesmo tempo divindade e **princípio metafísico**: a *śakti* é "incorporated into the metaphysical essence of the God Shiva"; Śiva é o *Śaktiman*, que a abarca "within his androgynous nature as his integral power and consort"; em Somānanda, Śiva "emanates a real universe that remains identical with himself"; e, na leitura de Utpaladeva e Abhinavagupta, "All sentient and insentient beings are essentially one awareness".

**Consequência decisiva.** Em parte da própria tradição, Śiva **não é sequer um indivíduo com ponto de vista**: é a consciência absoluta de que tudo é modo. "Perspectiva de Shiva" é, nesse quadro, uma contradição interna à tradição que se pretenderia representar. Isso é mais forte do que o argumento genérico "não é pessoa histórica": aqui a própria teologia desautoriza a personificação como opinante.

**NÃO CONFIRMADO / CONTESTADO.** F4 associa Śiva, "lord of yogis and animals", a uma figura cornuda e itifálica em postura iógica em selos do Vale do Indo, e qualifica as origens do śaivismo como "probably non-Vedic". A identificação do "proto-Śiva" do Indo é objeto de longa controvérsia acadêmica; **não li, nesta rodada, nenhuma fonte que a discuta ou contestasse**. Não usar essa associação como datação nem como origem no repositório.

Nenhuma fonte lida trata Śiva como pessoa histórica.

### B. Corpus, camadas e transmissão

**FATO DOCUMENTADO (F4).** "Śaiva literature only flourished with the Śaiva Purāṇas (4th–9th cents. CE)." Os **Śaiva-Āgamas** tratam de iniciação, ritual, yoga, mantra e construção de templos — o verbete **não lhes dá data**. Os Vedas **não** são corpus śaiva segundo esse verbete. Tirumurai tâmil e os Śāstras do Śaiva Siddhānta não são nomeados ali; o verbete menciona apenas os poetas *bhakti* tâmeis (Nāyaṉmārs).

**FATO DOCUMENTADO (F5).** A *Niśvāsatattvasaṃhitā* é "perhaps the earliest surviving Śaiva tantra" (sem data atribuída na Introdução lida). A Introdução registra ainda, com datas: Bhaṭṭa Rāmakaṇṭha II, "the most prolific and influential of the early Śaiva Siddhānta exegetes (c. 950–1000)"; Somānanda c. 900–950; Utpaladeva c. 925–975; Abhinavagupta c. 975–1025; Jayaratha, início do séc. XIII; *Matsyendrasaṃhitā*, séc. XIII; *Amṛtasiddhi*, c. séc. XI; e o período tratado por Nemec, c. 900–1250 d.C.

**FATO DOCUMENTADO (F3).** Datas concordantes e complementares: as tradições monistas floresceram na Caxemira "from the latter centuries of the first millennium C.E. through the early centuries of the second"; Vasugupta no séc. IX transmitiu o *Śiva Sūtra*; Kallaṭa associado à *Spanda Kārikā*; Somānanda (c. 900–950) escreveu a *Śivadṛṣṭi*, "the first full-fledged scholastic work in the Trika tradition"; Utpaladeva (c. 925–975) fundou a filosofia Pratyabhijñā; Abhinavagupta (c. 975–1025) a elaborou e sistematizou a teologia tântrica no *Tantrāloka*; Kṣemarāja c. 1000–1050. O *Vijñāna-Bhairava* é tratado como escritura śaiva.

**Camadas estruturais. FATO DOCUMENTADO (F5).** Desde o artigo de Sanderson de 1988, "the division of Śaivism into Atimārga and Mantramārga has become commonplace among students of Śaivism": **Atimārga** é "the ascetic path associated with the Pāśupatas and Lākulas"; **Mantramārga**, "the 'higher' tantric path with its various subdivisions". A mesma Introdução registra a **crítica interna** de Bisschop: a divisão reflete "a purely Mantramārga perspective on Śaivism", pois as fontes do Atimārga aparentemente não usam o termo "Atimārga". Ou seja: até a taxonomia acadêmica da tradição está em debate.

### C. Diversidade interna — não homogeneizar

**FATO DOCUMENTADO (F4).** Escolas nomeadas e regiões: **Trika / śaivismo da Caxemira** (Caxemira); **Śaiva Siddhānta** (sul tâmil), descrito como sistema **dualista** que se tornou *bhakti* pelos Nāyaṉmārs; **Vīraśaiva / Liṅgāyat** (sul canarês); **Pāśupata** (Gujarat); e também Kāpālika, Kālāmukha, Smārta e Nātha, sem região atribuída. As seitas śaivas variam no ascetismo, do voto estrito a práticas antinômicas.

**FATO DOCUMENTADO (F3).** As tradições monistas da Caxemira "must be distinguished from a dualistic Shaiva Siddhānta tradition that also flourished in medieval Kashmir" — isto é, dualismo e monismo coexistiram **no mesmo lugar e no mesmo período**, e confundi-los é erro elementar.

**Conclusão.** Não existe "o ponto de vista de Shiva". Um Siddhāntin dualista e um autor Pratyabhijñā monista **discordam sobre o que Śiva é** — se é senhor distinto das almas ou a única consciência de que as almas são modos. Um registro único chamado "Shiva" produziria exatamente a homogeneização que o `cuidado` de `tradicao-hinduismo` ("Não tratar Hinduísmo como sistema único") e o Documento 14 §8 proíbem — e com um agravante: achataria também a diferença entre śaivismo e vaiṣṇavismo, que é a única tradição hindu hoje presente no acervo, via Gita.

**Limite declarado.** Vīraśaiva/Liṅgāyat está sustentado apenas por F4. Basava, a literatura *vacana* e o debate sobre a identidade liṅgāyat **não foram verificados** e não devem ser afirmados.

### D. Qualidades morais que a literatura efetivamente associa a Śiva

**INTERPRETAÇÃO ACADÊMICA, verificação fraca (fonte com HTTP 403).** Wendy Doniger O'Flaherty, "Asceticism and Sexuality in the Mythology of Śiva", *History of Religions* (University of Chicago Press), em duas partes, DOI 10.1086/462590, sustenta que o **paradoxo** é central à mitologia śaiva e que os polos ascético e erótico não são contradição simples, porque *tapas* (calor do asceta, criador e destrutivo) e *kāma* (calor do desejo) são duas formas de calor. A mesma autora publicou *Asceticism and Eroticism in the Mythology of Śiva* (Oxford UP, 1973), reeditado como *Śiva: The Erotic Ascetic* (1981). **Não abri a página do editor (HTTP 403) nem li o livro**: isto é referência e paráfrase a partir de resumo, não citação. Não registrar paginação nem trecho literal.

**Consequências para o catálogo:**

- **Falso cognato — V10 Autodomínio e V06 Temperança.** Śiva "senhor dos iogues" convida a essas duas. Mas a literatura que o descreve como asceta é a **mesma** que insiste no polo erótico e destrutivo, e trata os dois como um par irredutível. Importar só metade do par é selecionar a fonte para caber na virtude — o inverso do Documento 14 §3.3 ("fonte antes da associação").
- **Falso cognato — V48 Contemplação.** O catálogo define V48 como "observar e refletir profundamente sobre a realidade, sem reduzir a experiência à utilidade imediata", com comportamentos como "Reserva momentos para reflexão". *Tapas*, na literatura, é calor ascético gerador de **poder**. São conceitos diferentes com tradução parecida: anacronismo conceitual.
- **Falso cognato — V08 Serenidade e V11 Equanimidade.** Śiva Bhairava é a forma terrível; a destruição é função teológica. Atribuir serenidade seria escolher uma iconografia e ignorar as outras.
- **V46 Fé:** mesma inversão de categoria que em Gaṇeśa — Śiva é objeto, não portador.
- **A categoria é da tradição? Em parte, e não no sentido do catálogo. INFERÊNCIA.** As tradições hindus têm sim categorias internas para qualidades divinas — epítetos, *nāma-stotra*, *guṇa*, e o próprio nome "Śiva" significa "auspicioso". Mas essas são **qualificações litúrgicas e teológicas de um ser perfeito**, não disposições adquiridas por exercício, com deficiência e excesso, que é o que `virtues.json` define. A tradição também prescreve virtudes — **para o devoto**, não para a divindade. Logo: atribuir "virtudes" a Śiva, no sentido do catálogo, é **projeção externa**; atribuir-lhe *qualidades auspiciosas* é categoria interna, mas não é o que o catálogo mede. **Não li fonte específica sobre a doutrina dos *kalyāṇaguṇa*; este parágrafo é inferência declarada, não achado documental.**

**Veredito.** Nenhuma das 48 virtudes é sustentável para Śiva pela definição do catálogo. Qualquer relação seria F3 ou F4.

### E. Riscos e sobreposição com o acervo

1. **Erro de categoria.** Idêntico ao de Gaṇeśa, com o agravante do item 2.A: em parte da tradição, Śiva não é indivíduo.
2. **Sobreposição com `tradicao-hinduismo`:** o escopo registrado ("Bhagavad Gita, Vedānta, Yoga e Bhakti") **não cobre śaivismo, Āgamas, Purāṇas śaivas, Trika, Siddhānta nem Vīraśaiva**. Śiva entraria fora do recorte documentado; ampliar o recorte é decisão humana que mexe em texto transcrito do Documento 14 §8.
3. **Sobreposição com o Gita:** mesma observação do item 1.D.3 — sem sobreposição textual (o Gita é material de Kṛṣṇa), mas com disputa pela mesma vaga visível de "Hinduísmo" e pelo mesmo universo, com fundamentação muito pior.
4. **Homogeneização de uma tradição viva e plural**, contra o `cuidado` já inscrito e contra F3 e F4.
5. **Desrespeito e credibilidade:** divindade viva de culto posta a aconselhar usuários. Mesmo risco de ventriloquismo religioso descrito em 1.D.5.
6. **Risco de contágio:** aberto o precedente para uma divindade, não há critério documental para recusar as próximas; a seleção do Conselho passaria a depender de popularidade e não de fonte.

### F. Classificação proposta ou declaração de que não cabe, e recomendação

**Declaração: Śiva não cabe em nenhum dos cinco tipos**, pelas mesmas razões da tabela em 1.E, e por uma razão adicional: em Trika e Pratyabhijñā, Śiva é o absoluto, não um titular de perspectiva. O impacto de criar um tipo novo é idêntico ao descrito em 1.E (união `TipoParticipacao`, `TIPO_PARTICIPACAO`, `papelDoTipo` devolvendo `contextual_corpus`, `classificacao.json`, rótulos e filtros na interface, verificação dos snapshots v1/v2/v2.1 e das 79 entradas, testes novos) — **decisão humana**.

**Recomendação: não incluir Shiva como perspectiva.** Alternativas, em ordem de preferência:

1. **Registro `tradicao-corpus` "Śaivismos"** (plural, no padrão já adotado em "Budismos" e "Cristianismos"), com `escopo` nomeando Atimārga e Mantramārga, Śaiva Siddhānta, Trika, Vīraśaiva e Pāśupata, e os corpora (Āgamas, Purāṇas śaivas, Tirumurai), e `cuidado` dizendo que dualismo e monismo coexistiram e não se confundem. Compatível com o schema atual, não ocupa vaga, e o acervo passa a ter o śaivismo — que hoje não tem — sem personificar divindade.
2. **Um ou dois candidatos `pensador-individual` reais:** **Abhinavagupta** (c. 975–1025) é o mais documentado e o de literatura acadêmica mais acessível, com obra identificável (*Tantrāloka*, comentários à *Īśvarapratyabhijñā*); Utpaladeva e Somānanda são alternativas. São pessoas, com corpus autoral, e resolvem a lacuna real.
3. **Nada**, se não houver capacidade de pesquisa própria. Um registro de tradição sem edição, sem recorte conferido e sem relação fundamentada não melhora o acervo.

Em qualquer das alternativas: **nenhuma relação com virtude** antes de leitura de fonte primária ou de tradução reconhecida, com localização conferida. Pelo protocolo §3, sem trecho conferido o teto é F2.

---

## 3. LOBSANG RAMPA

> Advertência metodológica cumprida: as alegações do autor sobre origem e experiência tibetanas **não são apresentadas abaixo como fatos** e **não são tratadas como questão aberta**, porque a evidência documental as resolve. O que permanece em aberto é dito como tal.

### Cronologia factual, com datas e fontes

| Data | Fato | Rótulo | Fonte |
|---|---|---|---|
| 8 de abril de 1910 | Nascimento de **Cyril Henry Hoskin**, em **Plympton, Devonshire**, Inglaterra, filho do encanador da aldeia | Local e filiação: **FATO DOCUMENTADO** (F7, F8, F9). Data exata: **NÃO CONFIRMADO** por fonte que eu tenha lido | F9 ("a native of Plympton, Devonshire, the son of a village plumber and a high school dropout"); F8 ("this apparent fraud from Plympton"); F7 ("plain Cyril Henry Hoskin, and he is the son of a Devon plumber"). A data de 8/4/1910 circula em enciclopédia colaborativa que cita obituário do *The Times* de 31/1/1981 — **não li o obituário** |
| 1940 | Hoskin muda-se para Londres e trabalha num fabricante de artigos cirúrgicos ("surgical fittings manufacturer"); depois, como escriturário numa escola por correspondência | FATO DOCUMENTADO | F9; F8 ("son of a plumber and himself a surgical goods manufacturer and sometime photographer") |
| Fins dos anos 1940 | Hoskin **muda legalmente de nome**; passa a se apresentar como **Kuan-Suo** e rapa a cabeça | FATO DOCUMENTADO quanto ao conteúdo da declaração do autor e ao relato do detetive | F9 (declaração "A Statement by the Author" na reedição; relato de Burgess) |
| Junho de 1949 | Segundo a declaração do próprio autor, sofre concussão ao **cair de uma árvore ao fotografar um pássaro**; ao acordar, diz não ter memória da vida inglesa, só de uma vida tibetana | **ALEGAÇÃO DO AUTOR**, registrada como tal pela fonte. F9 diz **"pássaro"**, não coruja, e **não indica local** | F9 |
| 1950–1953 | Período que o detetive **não conseguiu reconstituir**; um conhecido o ouviu chamar-se "criminal and accident photographer" | FATO DOCUMENTADO (como lacuna da investigação) | F9 |
| 1954 | Reaparece em Bayswater, Londres, como **Dr. Kuan-Suo** | FATO DOCUMENTADO | F9; F8 (foi com esse nome que primeiro procurou a Secker & Warburg) |
| meados dos anos 1950 | O manuscrito de *The Third Eye*, atribuído a "Lama Lobsang Rampa", é submetido a parecer. **Quatro especialistas reprovam, de forma independente e idêntica**: Agehananda Bharati; **Hugh Richardson**, último Residente britânico e indiano em Lhasa; **Marco Pallis**, estudioso-viajante britânico; **Heinrich Harrer**, autor de *Seven Years in Tibet*. Veredito: "the book is a fraud, and the man is a fake" | FATO DOCUMENTADO, por testemunho de um dos pareceristas | F6 (Bharati, 1974, em primeira pessoa) |
| 1956 | **Secker & Warburg publica *The Third Eye* em Londres**, contra os pareceres, com um prefácio curto e não comprometido, antecipando o potencial de vendas. Edição norte-americana pela Doubleday | FATO DOCUMENTADO | F8; F6; F7 (Doubleday); F9 |
| 1956–1958 | **300 000 exemplares** em 18 meses na Grã-Bretanha e Europa; nove tiragens em capa dura em dois anos só no Reino Unido; cerca de 80 mil em seis edições britânicas e cerca de 100 mil na tradução alemã | FATO DOCUMENTADO; os números de F6 e F8/F9 **não coincidem** e são registrados lado a lado, sem média | F8 (300 000 / 18 meses); F9 (nove tiragens; mais de 4 milhões no conjunto da obra); F6 (80 mil britânicos, 100 mil alemães) |
| — | Recepção de especialistas: resenha de **David Snellgrove** abre com *"This is a shameless book"*; **Pallis** declara o livro uma fabricação selvagem e uma difamação do Tibete e de sua religião; a resenha de **Harrer** é tão severa que o editor alemão ameaça ação por difamação; **Hugh Richardson** escreve no *Daily Telegraph* sobre "innumerable wild inaccuracies about Tibetan life and manners", chamando a magia e o mistério de "indifferent juvenile fiction" | FATO DOCUMENTADO (resenhas citadas por Lopez; Pallis e Richardson também listaram imprecisões concretas) | F8 (citando Lopez, pp. 96–97); F9; F7 (castiçais de ouro, desconhecidos no Tibete; mãe com um único brinco, privilégio reservado a certos funcionários homens) |
| Janeiro de 1957 | A **Scotland Yard** pede a "Rampa" que apresente passaporte ou autorização de residência tibetana. Ele se muda para a **Irlanda** | FATO DOCUMENTADO | F9 |
| c. 1957–1958 | Os especialistas contratam **Clifford Burgess**, "a leading Liverpool private detective". A apuração leva **um mês** | FATO DOCUMENTADO quanto ao detetive e à duração. **Quem contratou é CONTESTADO** — ver §3.G | F9; F7; F8; F6 |
| 1 e primeira semana de fevereiro de 1958 | Divulgação na imprensa britânica: F9 refere o **Scottish Daily Mail de 1/2/1958** (em legenda de foto) e uma série do **Daily Express**, "The FULL truth about the Bogus Lama", na primeira semana de fevereiro. Hoskin é localizado em **Dublin** e recusa falar à imprensa, alegando ordem médica e coração fraco | FATO DOCUMENTADO que houve divulgação em jornal britânico em fevereiro de 1958. **Qual jornal publicou primeiro: NÃO CONFIRMADO**; não li nenhuma página de jornal de 1958 | F9; F6 ("These findings were published in the British press, and booksellers were warned about the matter") |
| 17 de fevereiro de 1958 | *Time* publica "Religion: Private v. Third Eye": Burgess (com uma assistente) identificou "plain Cyril Henry Hoskin… son of a Devon plumber". Em gravação para a televisão britânica, Hoskin declara que, após uma concussão, "my body was actually taken over by the spirit of an Easterner". A Secker & Warburg **suspende** o livro seguinte, *Medical Lama*. Porta-voz da Doubleday: "We expected that people would think it was good reading, but not necessarily true." | FATO DOCUMENTADO, reportagem de época | F7 |
| depois de 1958 | **Resposta do autor:** não nega ter nascido Cyril Henry Hoskin; sustenta que a alma de Hoskin partiu e que o corpo passou a ser ocupado pela do lama tibetano Tuesday Lobsang Rampa, cujo próprio corpo teria falhado em razão de torturas. Em *The Rampa Story* (1960), os lamas arranjam a transferência e o inglês é "duly instructed to fall out of a tree" | **ALEGAÇÃO DO AUTOR**, registrada como tal. F8 observa que é afirmação **não testável empiricamente**: matéria de fé | F8; F9; F7 |
| 1959–1971 | Sequência de obras, todas posteriores à exposição pública: *Doctor from Lhasa* (Londres, 1959); *The Rampa Story* (1960); *The Cave of the Ancients* (1963); *Living with the Lama* (Corgi, 1964); *The Hermit* (1971); *Feeding the Flame* (1971). F9 contabiliza "dez livros mais" depois de *The Third Eye*; a autobiografia sozinha tem três volumes | FATO DOCUMENTADO | F8 (com ano e local por obra); F9; F6 |
| 1964 | *Living with the Lama* traz, na folha de rosto, autoria de **"Mrs. Fifi Greywhiskers PSC, translated from the Siamese Cat language by T Lobsang Rampa"** — a gata siamesa cega do autor | FATO DOCUMENTADO | F8 (nota 24; "PSC" = "Pedigree Siamese Cat") |
| 1974 | Bharati publica "Fictitious Tibet: The Origin and Persistence of Rampaism" (*Tibet Society Bulletin* 7), cunhando "Rampaísmo" e chamando a obra de "arch-paradigm of esoteric phoniness" e "fantastically fraudulent output" | FATO DOCUMENTADO | F6 |
| 25 de janeiro de 1981 | Morte, em **Calgary**, Canadá, aos 70 anos. Até o fim sustentou que tudo nos seus livros era verdade | Morte em Calgary em 1981: **FATO DOCUMENTADO** (F9). Dia exato: amplamente repetido, apoiado em obituário do *The Times* de 31/1/1981 que **não li** → **NÃO CONFIRMADO** por fonte lida | F9 ("Rampa died in 1981 in Calgary"); F6 registra mudança para Toronto e fundação de um centro |

### A. Natureza ontológica

**FATO DOCUMENTADO.** Lobsang Rampa é o pseudônimo de **Cyril Henry Hoskin**, pessoa histórica real, autor britânico do século XX, sem formação tibetana, sem linhagem, sem mestre e **sem leitura de tibetano** ("Hoskin himself could not read any Tibetan", F8, p. 120).

**A evidência documental resolve a questão da origem tibetana**, e por três vias independentes:
1. **Identificação civil**, por investigação encomendada e por relato do próprio autor, que **não negou** ter nascido Cyril Henry Hoskin (F7, F8, F9).
2. **Juízo técnico convergente de quatro especialistas**, dado **antes** da publicação e sem conhecimento recíproco: "All of these people concurred, and gave the publishers independent, identical reports: the book is a fraud, and the man is a fake" (F6).
3. **Conteúdo**, julgado por um dos pareceristas: "The first two pages convinced me the writer was not a Tibetan, the next ten that he had never been either in Tibet or India, and that he knew absolutely nothing about Buddhism of any form, Tibetan or other" (F6). Bharati aponta como erro dirimente a frase "for we know there is a God", impossível para um budista, e argumenta a distinção entre *lha/deva* (deuses) e Deus.

**A alegação de transferência ou ocupação de corpo** é afirmação de fé, não testável empiricamente (F8). Pelo protocolo §6, a historiografia não a confirma nem a refuta — e **isso não a torna uma questão aberta sobre a identidade do autor**, que está documentalmente resolvida. A alegação não cria um lama tibetano para fins de catálogo: cria uma doutrina sobre a pessoa de Hoskin.

**Natureza correta do registro, se houver registro:** autor contemporâneo de obra apresentada como relato factual e documentalmente estabelecida como invenção — pseudoepígrafe no sentido de obra atribuída a uma persona inexistente. **Não** mestre de tradição tibetana. **Não** voz do budismo.

### B. Corpus e transmissão

**FATO DOCUMENTADO.** As obras existem, são identificáveis e datáveis (tabela acima). Mas **não há transmissão**:

- Não há linhagem, mosteiro, preceptor, ordenação, nem instituição que o reconheça. Nenhuma fonte lida aponta qualquer vínculo.
- **Não há aparato textual.** F8, p. 120: "Rampa's books are, however, not particularly scholarly: his thoughts are sometimes disordered, he never quotes references and refers to texts extremely rarely." E: embora descreva uma educação religiosa dependente de intensa familiaridade com grande volume de escrituras, "Rampa almost never quoted from these and certainly did not encourage his readership to obtain and scrutinise them."
- **O conteúdo não é tibetano.** F8 documenta: Atlântida e cápsulas do tempo tecnológicas em *The Cave of the Ancients*; uma raça alienígena, "the Gardeners of the Earth", em *The Hermit*; terra oca e Agharta; yetis; pipas que carregam monges; viagem astral; vidas paralelas; cirurgia craniana para abrir o "terceiro olho". Lopez caracteriza a mistura como "garden variety spiritualism and Theosophy", oferecendo "an exotic route through Tibet back to the familiar themes of Victorian and Edwardian spiritualism, in which Tibet often serves as a placeholder" (F8, citando Lopez, p. 103).
- **O autor se desvincula explicitamente do budismo.** F8 cita *The Third Eye*, cap. 10, p. 132: o "Lamaísmo" "departs from Buddhism in that ours is a religion of hope and a belief in the future. Buddhism, to us, seems negative, a religion of despair". Isto é, a própria obra afirma não ser budismo — o que torna insustentável apresentá-la como transmissão de sabedoria budista tibetana, mesmo nos termos do autor.

### C. Pertinência às 48 virtudes

**Nenhuma.** E aqui há **negação explícita de conteúdo moral por especialista**, não apenas ausência de fonte. F6, Bharati: *"the tales contained in The Third Eye do not even qualify as parables, since no moral qualities attach to mystical surgery and kite-flying and the whole lot of events the author has generated in his comic strip."* Bharati também recusa, no mesmo parágrafo, a defesa estética e a defesa da "inspiração".

Na escala do Documento 14 §9.1, qualquer relação proposta cairia em **F4** ("vaga, anacrônica, contraditória ou sem fonte adequada"). Pelo protocolo §3, F4 é juízo após análise e **decisão humana**, porque altera a seleção.

Há ainda um ponto que o próprio catálogo levanta contra a inclusão: **V19 Honestidade** ("evitando engano, fraude e ocultação intencional de fatos relevantes") e **V36 Amor à verdade** ("buscar, reconhecer e respeitar a verdade, mesmo quando ela contraria crenças ou interesses pessoais", com o comportamento "Verifica informações"). Um produto que ensina essas duas virtudes e apresenta *The Third Eye* como sabedoria tibetana contradiz, na prática, o que afirma na definição.

### D. Riscos, incluindo sobreposição com o acervo

1. **Credibilidade da plataforma — o risco central.** Apresentar a obra como transmissão de sabedoria tibetana seria: contrariar reportagem de época (F7), quatro tibetólogos nomeados (F6), um artigo acadêmico (F8) e o principal especialista na recepção ocidental do budismo tibetano (F9). O custo é desproporcional e verificável por qualquer leitor em uma busca. Um único registro assim desqualifica, por contágio, o trabalho de curadoria do restante do acervo.
2. **Dano educacional documentado.** F8: "There can be no doubt that Rampa has encouraged beliefs about Tibetan culture and Buddhism among his followers that are difficult to rectify." Um produto educativo que reponha essas crenças produz dano que a própria literatura descreve como difícil de reverter.
3. **Incoerência interna com a DEC-CUR-03.** O acervo submeteu o 14º Dalai Lama a um padrão severíssimo: o VIN-DAL-03 voltou a "a confirmar" porque a fonte acadêmica era uma **expressão incidental** num artigo revisado por pares. Admitir Rampa como voz tibetana, com evidência documental **contrária**, tornaria aquele rigor seletivo e indefensável. É o risco de governança mais grave aqui.
4. **Sobreposição com o acervo.** Rampa cairia no mesmo universo (`tradicoes-espirituais`) e no mesmo recorte ("budismo tibetano") de (a) `tradicoes-budistas` / `tradicao-budismos`, cujo escopo inclui "tradições tibetanas", e (b) `dalai-lama`, único integrante habilitado com recorte tibetano, com apoio contextual registrado em `vinculos.json`. Ou seja: Rampa ocuparia, com a pior fundamentação possível, o espaço do registro mais cuidadosamente documentado do acervo.
5. **Risco reputacional e jurídico.** Há herdeiros, uma obra ainda em catálogo comercial e um público ativo. Rotular mal é evitável; a correção posterior é pública e custosa.
6. **Precedente de critério.** Admitido por popularidade, cai o critério de fonte, e com ele o Documento 14 §3.3.

### E. Classificação proposta ou declaração de que não cabe

Rampa é o único dos três que é **pessoa real**; o problema aqui não é ontológico, é de **natureza da obra e de fundamentação**. Três enquadramentos possíveis, com parecer:

| Enquadramento | Cabe no schema? | Parecer |
|---|---|---|
| `pensador-individual` | Formalmente sim (pessoa com obra) | **Rejeitar.** Não há corpus de pensamento fundamentado nem relação com virtude sustentável; e o rótulo "Pensador" na interface validaria a persona |
| `voz-literaria-artistica` | Sim | **Rejeitar, apesar de ser formalmente admissível.** Dois motivos: (i) `papelDoTipo` devolve `literary_voice`, que **ocupa vaga** entre as 2–5 vozes — Rampa competiria com Morrison, Lispector, Tiruvalluvar e Rumi; (ii) reclassificar como "literatura" o que o autor apresentou e sustentou até a morte como relato factual **lava a fraude** em lugar de registrá-la. Acrescente-se que o Documento 14 §7.3 e §11 exigem mobilizar voz literária por obra, personagem e situação, e **proíbem** relações automáticas com virtudes — e aqui não há nenhuma relação sustentável a mobilizar |
| **Objeto de estudo de recepção** | **Não existe tipo** | **É o único enquadramento honesto.** Ver abaixo |

**Enquadramento honesto recomendado, sem tipo novo e sem alteração de schema.** Registrar o caso como **advertência de fonte dentro de um registro de corpus já existente** — concretamente, em `conflito` ou `cuidado` de `tradicao-budismos` (o campo `conflito` já é usado exatamente assim naquele registro e em `corpus-bhagavad-gita`, por DEC-CUR-12 e DEC-CUR-13), dizendo em substância: *"The Third Eye (Secker & Warburg, 1956) e suas sequências, assinadas 'T. Lobsang Rampa', não são fonte do budismo tibetano. A identificação civil do autor como Cyril Henry Hoskin foi estabelecida por investigação encomendada por tibetólogos e divulgada na imprensa britânica em fevereiro de 1958; quatro especialistas reprovaram o manuscrito antes da publicação. Não usar como fonte; o caso interessa apenas como estudo de recepção do budismo no Ocidente."* Impacto: **nenhum** na seleção, no schema, nos pesos ou nos snapshots; apenas texto de dado e um teste que fixe a presença da advertência. Ainda assim é **decisão humana**, porque altera dado curatorial (protocolo §12).

**Se o responsável quiser um registro de primeira classe**, seria preciso um tipo novo (p. ex. `objeto-de-estudo-de-recepcao`), com o mesmo pacote de impacto descrito em 1.E: união `TipoParticipacao`; mapa `TIPO_PARTICIPACAO`; `papelDoTipo` devolvendo obrigatoriamente `contextual_corpus` (para não ocupar vaga); `classificacao.json`; rótulo e filtro na biblioteca e na página de detalhe; verificação de snapshots v1/v2/v2.1 e das 79 entradas de referência; e testes novos, inclusive um que impeça que um objeto de estudo receba relação com virtude. **Decisão humana.**

### F. Recomendação

**Não registrar Lobsang Rampa como voz do Conselho, em nenhum tipo, e em nenhuma hipótese como mestre ou fonte de tradição tibetana.**

Alternativas, em ordem de preferência:

1. **Advertência de fonte** em `tradicao-budismos`, conforme §3.E. Custo quase nulo, protege a curadoria, e é a forma correta de aproveitar o caso.
2. **Nada.** Também é resposta aceitável.
3. **Se o interesse real for a perspectiva budista tibetana:** o acervo já tem `dalai-lama` habilitado e `santideva`, `thich-nhat-hanh` e `nagarjuna` como candidatos registrados. Novos candidatos com corpus autoral e literatura acadêmica — Tsongkhapa, Gampopa, Patrul Rinpoche — resolvem a lacuna com fonte.
4. **Se o interesse for o fenômeno de recepção e orientalismo** (que é um tema legítimo e interessante): o lugar disso é um texto de governança ou editorial sobre critérios de fonte, com F6, F8 e F9 na bibliografia — **não** uma entrada no acervo de perspectivas.

### G. Divergências abertas sobre o caso Rampa (CONTESTADO)

Registradas, não votadas (protocolo §8). Nenhuma delas altera a conclusão.

1. **Quem encomendou a investigação.** *Time*, 17/2/1958 (F7): Marco Pallis e Hugh Richardson contrataram o investigador, e Heinrich Harrer se juntou a eles. Penicka 2008 (F8): "Pallis and other European scholars". Lopez (F9): "the scholars who were skeptical", sem nomear. Bharati 1974 (F6): "Mr. Richardson and some other irate scholars then took the initiative into their own hands, to trace and subdue the writer" — **e não menciona detetive algum**. Páginas não acadêmicas atribuem a contratação a Harrer. **Consenso:** houve investigação encomendada por tibetólogos e conduzida por **Clifford Burgess**, detetive privado de Liverpool, concluída em cerca de um mês. **Disputado:** quem assinou a contratação.
2. **Qual editor mandou o manuscrito a Bharati.** F6, em primeira pessoa: "Messrs. Secker & Warburg… sent me a manuscript for evaluation". F8: a **E. P. Dutton** recebeu o manuscrito primeiro e o circulou entre especialistas (Bharati, Pallis, Harrer, Richardson), e só depois, rejeitado, foi oferecido à Secker & Warburg, que consultou seu próprio painel. **Disputado.** Não altera o fato de que houve pareceres negativos convergentes antes da publicação.
3. **Origem de Hoskin.** F6 o chama de "an Irish ex-plumber". F7, F8 e F9 dizem filho de encanador de **Devon**, natural de **Plympton**, e ele próprio operário de artigos cirúrgicos e escriturário. **A versão de Devon prevalece**, porque vem do relatório da investigação e de reportagem de época. **INFERÊNCIA:** o "irlandês" de Bharati é, plausivelmente, confusão com a mudança posterior de Hoskin para a Irlanda (F9, janeiro de 1957). Registrado como inferência, não como fato.
4. **Qual jornal publicou primeiro.** F7 e a maioria dos relatos apontam o *Daily Mail*, fevereiro de 1958; F9 refere o *Scottish Daily Mail* de 1/2/1958 em legenda de foto e uma série do *Daily Express* na primeira semana de fevereiro; Richardson escreveu no *Daily Telegraph*. **NÃO CONFIRMADO** qual veio primeiro. Não li nenhuma página de jornal de 1958.
5. **Título do livro seguinte.** F7 (1958): *Medical Lama*, suspenso. F8: o segundo livro publicado é *Doctor from Lhasa* (1959). F6: "Doctor in Chunking". **Disputado / provável variação de título entre o anúncio e a publicação.** Não registrar nenhum dos três como fato isolado.
6. **Datas de nascimento e morte.** Morte em Calgary em 1981: bem sustentada (F9). Dia 25/1/1981 e nascimento em 8/4/1910: amplamente repetidos e ancorados em obituário do *The Times* de 31/1/1981 que **não li**; uma fonte wiki dá 10/4/1910. **NÃO CONFIRMADO** por fonte lida.
7. **Pássaro ou coruja; local da queda.** F9, a partir da declaração do autor, diz **pássaro** e **não dá local**. A versão popular ("coruja", "Thames Ditton") é **NÃO CONFIRMADA**. *Time* (F7) registra apenas concussão, sem árvore nem ave.
8. **Números de vendas.** F8: 300 000 em 18 meses. F9: nove tiragens em dois anos no Reino Unido e mais de 4 milhões no conjunto da obra. F6: cerca de 80 mil britânicos em seis edições e cerca de 100 mil em alemão. Incompatíveis entre si em escopo e método; registrados lado a lado.

---

## 4. Síntese e pontos para decisão humana

| Nome | Natureza | Cabe nos cinco tipos? | Recomendação |
|---|---|---|---|
| **Ganesha** | Divindade hindu purânica; não pessoa histórica (F2) | **Não** | Não incluir. Se houver interesse no tema: `tradicao-corpus` "Corpus purânico e gāṇapatya" ou `escola-corrente` "Gāṇapatyas"; e autores reais como candidatos |
| **Shiva** | Divindade; em Trika/Pratyabhijñā, princípio metafísico e consciência absoluta, não indivíduo (F3) | **Não** | Não incluir. Preferir `tradicao-corpus` **"Śaivismos"** e o candidato `pensador-individual` **Abhinavagupta** |
| **Lobsang Rampa** | Pessoa real: **Cyril Henry Hoskin**, autor britânico do séc. XX de obra pseudoepígrafe; **não** mestre tibetano (F6, F7, F8, F9) | Formalmente só como `voz-literaria-artistica`, e **isso deve ser rejeitado** | Não registrar como voz. Preferir **advertência de fonte** em `tradicao-budismos` |

**Pontos que exigem decisão humana explícita (nenhum deles decidido aqui):**

1. Criar, ou não, um tipo de participação para divindade/figura mítica — e, se criar, garantir que `papelDoTipo` o devolva como `contextual_corpus`, sem ocupar vaga, com snapshots conferidos e teste próprio.
2. Ampliar, ou não, o escopo de `tradicao-hinduismo` para além do texto transcrito do Documento 14 §8, e/ou criar o recorte "Śaivismos".
3. Registrar, ou não, a advertência sobre *The Third Eye* em `tradicao-budismos`.
4. Promover, ou não, novos candidatos `pensador-individual` de tradição hindu (Abhinavagupta, Śaṅkara, Rāmānuja) e tibetana (Tsongkhapa, Gampopa, Patrul Rinpoche).
5. Reabrir, se desejado, as fontes que ficaram bloqueadas ou lidas em espelho: Doniger O'Flaherty em *History of Religions* (HTTP 403); Introdução de Goodall et al. 2020 na OAPEN (HTTP 403 / ECONNRESET); o obituário do *The Times* de 31/1/1981; e as páginas de jornal britânico de fevereiro de 1958.

**Revisão cruzada pendente (protocolo §8).** Este relatório não passou por `curation-red-team`. Até passar, é parecer, não recomendação consolidada.
