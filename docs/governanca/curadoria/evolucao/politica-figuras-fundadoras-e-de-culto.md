# Política de curadoria para figuras fundadoras e objetos de culto

| Campo | Valor |
|---|---|
| Versão | 1.0 — **minuta para deliberação**, não vigente |
| Data | 2026-12-07 |
| Origem | Princípios estabelecidos pelo responsável pelo produto em 2026-12-07, sobre os pareceres das frentes C1 e C2 da Fase 4 (PEN-N-12). |
| Finalidade | Dar à curadoria um critério aplicável a qualquer tradição para decidir se, como e com que limites uma figura fundadora ou objeto de culto entra no acervo. |
| Estado | Aguarda aprovação. Nenhum registro foi criado, alterado ou habilitado sob esta política. |
| Lacuna que preenche | O Documento 14 não trata de fundadores de religião nem de figuras objeto de culto. `TipoParticipacao` tem cinco valores e nenhum deles descreve uma divindade ou um objeto de culto em tradição viva. |

## 1. Natureza desta política

Esta política **orienta a curadoria; não é filtro automático de exclusão.** Nenhum nome é recusado por ser religioso, e nenhum é admitido por ser venerado. Ela existe para que a decisão seja a mesma qualquer que seja a tradição, e para que o acervo possa dizer com precisão o que afirma e o que não afirma.

Ela se aplica a quatro situações que o acervo hoje não distingue:

1. **Pessoa histórica fundadora**, cuja existência a historiografia sustenta e cujo ensino chega por testemunho de terceiros.
2. **Pessoa histórica que é também objeto de culto** em tradição viva.
3. **Figura tradicional ou divindade**, sem substrato histórico estabelecido.
4. **Representação simbólica ou personagem**, inclusive de épico e de narrativa.

## 2. Os oito princípios

| Princípio | Regra |
|---|---|
| **Pluralidade** | Nenhuma tradição recebe privilégio epistemológico automático. O mesmo critério de fonte, de atribuição e de limite vale para todas. |
| **Historicidade** | Distinguir personagem histórico, figura tradicional e representação simbólica. A distinção é declarada no registro, não deixada ao leitor. |
| **Evidência** | Afirmações devem ter fontes identificáveis e **adequadas ao tipo de alegação**: uma datação pede fonte historiográfica; um conteúdo doutrinário pede o texto da tradição; uma afirmação sobre o que uma comunidade crê pede fonte sobre essa comunidade. |
| **Atribuição** | Não atribuir ensinamentos a uma figura sem fundamentação suficiente. Quando o ensino chega por compilação ou testemunho posterior, isso é dito no registro. |
| **Contextualização** | Considerar época, tradição, linguagem e contexto cultural. O conceito da fonte é nomeado no idioma original quando a tradução for disputada. |
| **Divergência** | Preservar interpretações concorrentes quando houver fundamento. Divergência fundamentada não é resolvida por escolha editorial nem por maioria. |
| **Não proselitismo** | O Conselho não converte, não catequiza e não desqualifica crenças. Não afirma nem nega a verdade de uma fé. |
| **Não autoridade absoluta** | Fundadores não são automaticamente autoridades incontestáveis. A importância religiosa de uma figura não eleva o nível de fundamentação de nenhuma relação. |

## 3. Como a política decide

### 3.1 Primeiro: qual das quatro situações

A classificação é a primeira decisão, e nenhuma outra pode ser tomada antes dela. O acervo já tem precedente para "pessoa sem corpus próprio" dentro de `pensador-individual`, com `nota` obrigatória — `socrates`, `confucio`, `lao-tse`, `epicteto`. **Nenhum desses quatro é objeto de culto**, e é aí que o precedente para de servir.

### 3.2 Depois: voz convocável ou corpus de apoio

A decisão tem consequência técnica medida, e não é reversível de graça. `papelDoTipo`, em `src/domain/curadoria.ts:266-270`, decide o papel na seleção:

- Mapeado para **`contextual_corpus`**: contextualiza, não ocupa vaga, **preserva os snapshots v1, v2 e v2.1 e as 79 entradas**.
- Mapeado para **`individual_voice`**: ocupa vaga e **muda a seleção**, exigindo comparação e regravação de snapshot — que o protocolo §10 veda sem autorização expressa.

Pelo princípio da não autoridade absoluta, a situação 3 (divindade) e a 4 (personagem) **não** recebem voz convocável: o campo `question` faria o produto falar na voz da figura, e isso é atribuição de fala sem fonte. Para elas, o caminho é o corpus que já existe, com nota de dados.

### 3.3 Sempre: separar a afirmação histórica da afirmação teológica

O acervo já tem o mecanismo e não o usa para isso: `vinculos.json` tipa o vínculo e marca a situação da fonte (`sustentado_por_fonte`, `a_confirmar`, `nao_afirmar`). O mesmo recurso que deixou VIN-DAL-05 como "não afirmar" serve para separar "a historiografia sustenta que existiu" de "a tradição afirma que é avatāra" — duas frases com regimes de verdade diferentes, que hoje o acervo não tem campo para distinguir.

### 3.4 Nunca: projetar o catálogo sobre a figura

Afinidade temática não é relação, e o Documento 14 §3 já o diz. Os pareceres mediram três falsos cognatos graves que esta política existe para barrar: *dharma* lido como V18 Justiça ("direitos, deveres e bem comum"); *prajñā* lido como V02 Sabedoria, quando a fonte diz que é intuitiva e "can only partially be put into words"; e V42 Autonomia atribuída a um texto cujo movimento é o oposto. Ler um corpus religioso como catálogo de virtudes é o erro que esta seção proíbe.

## 4. O que a política decide sobre os seis nomes propostos

Aplicação direta dos princípios, **sem decidir habilitação**, que segue sendo decisão humana caso a caso:

| Nome | Situação (§2 Historicidade) | O que a política permite | O que a política barra |
|---|---|---|---|
| Buda | 1 e 2 — pessoa histórica fundadora e objeto de culto | registro com `nota` de transmissão, se houver decisão de tipo | voz convocável sem resolver a sobreposição com cinco loci budistas e com as três virtudes do Dalai Lama (V11, V26, V27) |
| Jesus de Nazaré | 1 e 2 | o mesmo, com separação histórico/teológica obrigatória (§3.3) | registro-pessoa antes da decisão de schema; e qualquer redação que endosse ou relativize a fé |
| Krishna | 3 e 4 — divindade e personagem de épico | nota de dados em `corpus-bhagavad-gita`, dizendo que o locutor é Kṛṣṇa, descrito pela fonte como avatāra de Viṣṇu e, no texto, como Īśvara/Bhagavān | voz convocável, e um quinto locus que o personifique — o produto já tem `TITULO_ENSINAMENTOS = 'Ensinamentos de Krishna'` e a rota `/gita/ensinamentos` |
| Ganesha | 3 — divindade | advertência de fonte, se houver recorte que a comporte | V02 e V03: o episódio do escriba está **excluído da edição crítica** (Sukthankar, *Prolegomena*, Apêndice I nº 1) e o verbete de Courtright não menciona sabedoria nem aprendizado |
| Shiva | 3 — divindade e, no śaivismo da Caxemira, consciência absoluta | `tradicao-corpus` "Śaivismos", no plural, e o candidato Abhinavagupta | "a perspectiva de Shiva", que contradiz a tradição que pretenderia representar; e o uso de `tradicao-hinduismo`, cujo escopo registrado não cobre śaivismo, Purāṇas nem Āgamas |
| Lobsang Rampa | nenhuma das quatro — autor contemporâneo com alegação refutada | advertência de fonte em `conflito`/`cuidado` de `tradicao-budismos` | qualquer voz e qualquer relação: quatro especialistas nomeados rejeitaram o manuscrito antes da publicação, e Penicka registra que "Hoskin himself could not read any Tibetan" |

Pelo princípio da pluralidade, **a decisão de tipo vale para os três casos de culto de uma vez** (Buda, Jesus, Krishna) e não caso a caso: decidir um por vez produz incoerência visível na interface.

Sobre Lobsang Rampa, a aplicação do princípio da evidência é literal e vale registrar em separado: distinguir **o autor contemporâneo Cyril Henry Hoskin** das alegações de experiência e origem tibetanas presentes na obra, e **não apresentar essas alegações como fatos comprovados**. Isso não é juízo sobre a obra como literatura; é a exigência de adequação entre a alegação e a fonte.

## 5. O que esta política não resolve

1. **Não cria tipo de participação.** Criar um sexto valor em `TipoParticipacao` é alteração de schema, com efeito em `papelDoTipo`, na interface e possivelmente na seleção. Fica como decisão humana (PEN-N-12, alternativa de modelagem).
2. **Não decide habilitação de ninguém.** Nenhum dos seis nomes é recomendado para cadastro por esta minuta.
3. **Não toca o catálogo de virtudes.** As três virtudes cristãs que já existem — V29, V45 e V47 em `tradicoes-cristas`, todas `proposta`, todas com `workIds` vazio e justificativa genérica — seguem como estão até revisão própria.
4. **Não revê a DEC-CUR-02.** Se o efeito prático daquela decisão sobre a voz budista for revisto, isso é mudança de seleção e precisa ser declarada como tal.

## 6. Limitações desta minuta

Escrita a partir dos pareceres das frentes C1 e C2, que foram **contestados apenas em parte**: a contestação independente desta fase incidiu sobre a Frente A, não sobre eles. Nenhuma passagem religiosa foi conferida em edição e tradução identificadas no curso desta minuta, de modo que o teto de fundamentação para qualquer relação derivada daqui é **F2** (protocolo §3). As fontes decisivas citadas na §4 vêm dos pareceres e estão nomeadas lá, com os bloqueios de acesso que cada um registrou.
