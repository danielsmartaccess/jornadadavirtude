# Fase 5.0 — Proposta de harmonização da régua F1–F4

| Campo | Valor |
|---|---|
| Versão | 1.0 — **proposta para deliberação** |
| Data | 2026-12-07 |
| Entrega | F5.1 do roteiro da Fase 5, definida pelo responsável pelo produto. |
| Finalidade | Submeter à deliberação a harmonização entre o Documento 14, §9.1, e o `protocolo-curadoria.md`, §3, com exemplos reais das 49 evidências do lote 1. |
| Pendência que resolve | PEN-N-07. Destrava PEN-N-10, PEN-N-11, PEN-N-20 e o planejamento do lote 2. |
| Dados alterados | **Nenhum.** Esta entrega não toca `src/data/`. |

## 0. Declaração que precisa vir antes de tudo

**A mudança que esta proposta submete à deliberação já está aplicada na branch.** A correção COR-18, autorizada pelo responsável pelo produto em 2026-12-07, alterou o `protocolo-curadoria.md` §3 de "da disposição" para "do conceito ou virtude", adotando a leitura do Documento 14.

Isto é dito em primeiro lugar porque muda a natureza do documento: não é proposta sobre um texto intocado, é **submissão formal de uma alteração já feita**, com a evidência que faltava, e com o caminho de reversão explícito na §6. Se a deliberação preferir outra leitura, a reversão é de uma linha no protocolo e de uma linha no agente `virtue-ethics-scholar`; nenhuma evidência foi rebaixada ou promovida por COR-18, e os 49 registros seguem com os níveis do lote 1.

## 1. A divergência, nos dois textos

| Documento | Texto | Exigência |
|---|---|---|
| Documento 14, §9.1 — **a norma** | F1: a obra identificada trata explicitamente do **conceito ou virtude** | que o texto trate do conceito |
| `protocolo-curadoria.md` §3, até 2026-12-07 — **documento derivado** | F1: a obra identificada trata explicitamente da **disposição** | que o texto trate de uma *hexis*, um estado de caráter |

Não são a mesma régua. "Conceito" admite que a obra discuta a noção; "disposição" exige que a descreva como estado estável do caráter. A diferença é pequena na redação e grande no resultado, porque boa parte do vocabulário ético clássico não é vocabulário de disposições: há atos, capacidades, atividades, relações, opiniões correntes e estados mistos.

Um documento derivado endureceu a norma sem decisão. Essa é a anomalia de governança a corrigir, qualquer que seja a régua escolhida.

## 2. Exemplos reais, conferidos na fonte

Todos os trechos abaixo foram reabertos na edição efetivamente usada no lote 1 — *The Internet Classics Archive*, tradução de W. D. Ross — e o contexto foi lido antes e depois da citação. Onde digo que a passagem faz algo, é leitura desta tradução, não de edição crítica.

### 2.1 Quatro evidências cujo nível depende da régua

| Evidência | Passagem | Pela régua "conceito ou virtude" | Pela régua "disposição" |
|---|---|---|---|
| `EV-V10-aristoteles` V10 Autodomínio | EN VII.1, "ready to abide by the result of his calculations" | **F1** — o capítulo trata explicitamente da *enkrateia* | **F2** — Aristóteles diz, ao fim do livro IV, "**Continence too is not virtue, but a mixed sort of state**"; não é uma disposição virtuosa |
| `EV-V27-aristoteles` V27 Benevolência | EN IX.5, "Goodwill is a friendly sort of relation" | **F1** — o capítulo trata explicitamente da *eunoia* | **F2** — a frase seguinte é "**but is not identical with friendship**", e o texto prossegue negando que seja virtude; é uma relação, não um estado de caráter |
| `EV-V21-aristoteles` V21 Responsabilidade | EN III.5, "virtue also is in our own power, and so too vice" | **F1** — o capítulo trata do conceito em causa, a imputabilidade | **F2** — trata das condições da imputação, não de uma disposição chamada responsabilidade |
| `EV-V36-aristoteles` V36 Amor à verdade | EN I.6, "piety requires us to honour truth above our friends" | **F1** — a obra enuncia o conceito | **F2** — é observação de método dentro da crítica à Forma do Bem, não uma *hexis* |

**Um agravante medido em `EV-V10-aristoteles`, que vale para as duas réguas.** O trecho citado não é uma afirmação de Aristóteles: está dentro da doxografia de EN VII.1, aberta por "the common opinions about these affections of the mind" e marcada no próprio texto por "the same man is **thought to be** continent and ready to abide by the result of his calculations". A lista se encerra em "**These, then, are the things that are said**", que vem **depois** do trecho citado — conferido por posição no arquivo. Seja F1 ou F2, a evidência precisa dizer que cita uma opinião corrente que o autor vai examinar, e não uma tese dele.

**Uma incoerência interna que a régua resolve.** `EV-V27-aristoteles` está em F1 e sua própria justificativa reconhece que a *eunoia* "ainda não é amizade nem virtude". `EV-V10-aristoteles` está em F1 com exatamente o mesmo problema. Hoje os dois convivem em F1 porque a régua é ambígua: ou as duas são F1 pela leitura do conceito, ou as duas são F2 pela leitura da disposição. **O que não se sustenta é o acervo tratar casos idênticos de modo diferente** — e hoje ele não os trata de modo diferente apenas por sorte.

### 2.2 Uma evidência que sobe pela régua do conceito

| Evidência | Hoje | Proposta | Fundamento conferido |
|---|---|---|---|
| `EV-V03-aristoteles` V03 Discernimento | F2, em EN VI.11 | **F1**, se a localização passar a EN VI.10–11 | EN VI.10 distingue a *synesis* da *phronesis* em termos de capacidade de julgar: "practical wisdom issues commands… but **understanding only judges**", e acrescenta "understanding is neither the having nor the acquiring of practical wisdom". É quase a paráfrase do campo `notConfuse` de V03 |

Esta é a única promoção que a revisão independente propôs, e depende de estender a localização, que é correção de evidência, não de régua.

### 2.3 Dezenove evidências que não dependem da régua

São F1 pelas duas leituras, porque o texto define a virtude **como** disposição, com a palavra:

- `EV-V01-aristoteles` — "Practical wisdom, then, must be a reasoned and true **state**"
- `EV-V18-aristoteles` — "that kind of **state of character** which makes people disposed to do what is just"
- `EV-V06-aristoteles`, `EV-V12-aristoteles`, `EV-V24-aristoteles` — definições por meio-termo ("a mean with regard to…"), que em Aristóteles é a forma canônica de enunciar uma *hexis*
- `EV-V22-aristoteles`, `EV-V35-aristoteles`, `EV-V02-aristoteles`, `EV-V48-aristoteles`
- `EV-V02-platao`, `EV-V06-platao`, `EV-V12-platao`, `EV-V18-platao`, `EV-V36-platao`, `EV-V48-platao`
- `EV-V02-socrates`, `EV-V33-socrates`, `EV-V36-socrates`, `EV-V10-platao`

**Importante, para não inflar o resultado:** quatro desses dezenove têm defeitos de outra natureza, que a régua não resolve e que seguem abertos — `EV-V10-platao` cita "master of himself", expressão que Platão chama de ridícula antes de reinterpretá-la (defeito de contexto, PEN-N-08); e `EV-V02-socrates`, `EV-V33-socrates` e `EV-V36-socrates` dependem de testemunho único (PEN-N-10). Dizer que não dependem da régua **não** é dizer que estão validados.

### 2.4 O caso que mostra que nenhuma das duas réguas basta

`EV-V40-aristoteles` V40 Compromisso, corrigida por COR-17. A passagem de EN IV.7 nomeia o cumprimento de acordos **apenas para excluí-lo** da veracidade. Pela régua do conceito, alguém poderia argumentar que "a obra trata explicitamente do conceito" — ela o nomeia. Isso seria absurdo: nomear para excluir não é tratar.

Daí a necessidade da §3: a régua precisa de um procedimento, não só de uma palavra.

## 3. Proposta: a régua do Documento 14, com procedimento de aplicação

**Régua adotada:** a do Documento 14, §9.1, literalmente — F1 exige que **a obra identificada trate explicitamente do conceito ou virtude**.

**Procedimento, em três perguntas, aplicado na ordem.** Todas as três precisam de "sim" para F1:

1. **A obra trata do conceito como assunto?** Não basta mencioná-lo. Uma cláusula que o nomeia para excluí-lo do assunto em causa, uma enumeração de exemplos e uma observação de passagem não são "tratar". *(Barra `EV-V40-aristoteles`.)*
2. **O trecho citado é afirmação do autor?** Opinião corrente que o autor recolhe para depois examinar, objeção que ele vai refutar e expressão que ele vai declarar imprópria não são afirmações dele. Se o trecho estiver numa dessas posições, o nível cai para F2 e a posição é declarada nos limites. *(Barra o trecho de `EV-V10-aristoteles` e o de `EV-V10-platao`.)*
3. **O conceito do autor corresponde à virtude do catálogo, pela definição registrada em `virtues.json`?** Não pela tradução da palavra, e sim pela definição. *(É onde se barram os falsos cognatos que vão dominar os lotes 3 e 4.)*

**O que o procedimento deliberadamente não exige:** que o texto descreva uma *hexis*. Assim `EV-V27-aristoteles` permanece F1 — a *eunoia* é o assunto do capítulo, a frase é afirmação de Aristóteles, e a definição de V27 no catálogo é "desejar e promover o bem de outras pessoas", que é o que o texto examina. Mas o limite da evidência passa a ser obrigado a registrar que Aristóteles distingue a *eunoia* da amizade e não a chama de virtude.

**Regra de limite, consequência direta.** Quando o conceito do autor existir no texto mas o autor negar que seja virtude, ou o distinguir de uma virtude próxima, a evidência pode ser F1 **e** o campo `limites` tem de dizê-lo. F1 mede a fundamentação da leitura, não o endosso do autor à taxonomia do projeto. Isso vale, no lote 1, para `EV-V10-aristoteles` e `EV-V27-aristoteles`.

## 4. Como ficam as 49 sob a proposta

Aplicando a régua e o procedimento, **sem** decidir as pendências que não são de régua:

| Evidência | Hoje | Sob a proposta | Por quê |
|---|---|---|---|
| `EV-V10-aristoteles` | F1 | **F2** | passa na pergunta 1, falha na 2: o trecho está na doxografia |
| `EV-V27-aristoteles` | F1 | **F1**, com limite obrigatório | passa nas três; o autor nega ser virtude, e isso vai aos limites |
| `EV-V21-aristoteles` | F1 | **F1**, com limite obrigatório | o capítulo trata da imputabilidade como assunto; o limite deve dizer que não há disposição nomeada |
| `EV-V36-aristoteles` | F1 | **F2** | falha na pergunta 1: é observação de método, não assunto do capítulo |
| `EV-V40-aristoteles` | F3 | **F3**, como está após COR-17 | falha na pergunta 1; o rebaixamento a F4 segue em PEN-N-24 |
| `EV-V03-aristoteles` | F2 | **F1**, se a localização passar a VI.10–11 | passa nas três |
| `EV-V10-platao` | F1 | **F2** | falha na pergunta 2 |
| as outras 42 | — | **inalteradas** | — |

**Saldo medido:** três rebaixamentos (V10-a, V36-a, V10-p), uma promoção condicionada (V03-a), dois limites obrigatórios novos (V27-a, V21-a). A contagem de níveis passaria de **F1=23 F2=18 F3=8** para **F1=21 F2=20 F3=8**, se a promoção condicionada não for aplicada, ou **F1=22 F2=19 F3=8** se for.

**Nada disso está aplicado.** São os números que a deliberação autoriza ou não. Pela instrução do responsável pelo produto, parecer não vira alteração automática de nível.

## 5. O que esta régua resolve, e o que fica para as entregas seguintes

**Resolve:**

- A anomalia de governança: a norma volta a ser a norma.
- A incoerência entre `EV-V10-aristoteles` e `EV-V27-aristoteles`, por um critério e não por conveniência.
- A pergunta "o trecho é afirmação do autor?", que não existia em nenhum dos dois textos e é o que barra os três defeitos de contexto mais graves do lote 1.
- A separação entre fundamentação e endosso: F1 não significa que o autor assinaria a taxonomia do projeto.

**Não resolve, e tem entrega própria no roteiro da Fase 5:**

- **Passagem compartilhada** (F5.2, PEN-N-11). A régua é por evidência; a política de compartilhamento é por passagem.
- **Testemunho único** (F5.2, PEN-N-10). A pergunta 2 trata da posição do trecho no argumento, não do número de testemunhos independentes. São problemas distintos e a solução de um não serve ao outro.
- **Separação entre afirmação textual e afirmação histórica.** "O texto atribui a disposição a Sócrates" e "o Sócrates histórico a tinha" são duas proposições, e a régua F1–F4 mede a primeira. A segunda precisa de campo ou de limite próprio, e isso é decisão de modelagem.
- **Localização canônica** (PEN-N-14). A pergunta 2 exige saber onde o trecho está no argumento, o que hoje depende de âncora de arquivo, não de Stephanus ou Bekker.
- **`nivel` e `tipoRelacao`** (PEN-N-20). Já encaminhado por COR-19: os dois campos passam a ser atribuídos em passos separados a partir do lote 2.

## 6. As três opções em deliberação

| Opção | O que é | Custo | Efeito nos 49 |
|---|---|---|---|
| **A. Régua do Documento 14, com o procedimento da §3** — *recomendada* | o que está na branch, mais o procedimento de três perguntas | redigir o procedimento no protocolo; nenhum documento oficial é alterado | 3 rebaixamentos, 1 promoção condicionada, 2 limites obrigatórios |
| **B. Régua da disposição** | emendar o Documento 14 para "disposição" | **altera documento oficial**, o que exige autorização própria e não está autorizado | rebaixaria também `EV-V21-aristoteles` e `EV-V27-aristoteles`: 5 rebaixamentos |
| **C. Manter as duas** | declarar F1 como faixa | nenhum | nenhum, e é a pior opção: torna o nível incomparável entre lotes e esvazia a escala |

**Reversão, se a deliberação escolher B ou C:** uma linha em `protocolo-curadoria.md` §3 e uma em `.claude/agents/virtue-ethics-scholar.md`. Nenhum dado precisa ser tocado, porque COR-18 não alterou nenhuma evidência.

**Recomendação: A.** O Documento 14 é a norma e um documento derivado não deve endurecê-la; a opção B exige alterar documento oficial para resolver um problema que a palavra "conceito" já resolve; e o que de fato faltava não era a palavra, era o procedimento — nenhum dos dois textos perguntava se o trecho citado é afirmação do autor, que é o defeito real do lote 1.

## 7. Limitações desta proposta

1. **Os trechos foram conferidos apenas na tradução inglesa de domínio público** usada no lote 1. Não abri edição crítica, original grego nem edição em português. Onde afirmo que uma passagem diz algo, vale para esta edição.
2. **A classificação das 19 evidências da §2.3 como independentes da régua é juízo meu**, derivado da leitura das justificativas e dos trechos, não de conferência de cada contexto completo. Dois casos que considero de fronteira e **não** incluí no saldo: `EV-V02-aristoteles`, onde o trecho descreve a composição da *sophia* e não a disposição, e `EV-V48-aristoteles`, onde a contemplação é tratada como atividade (*energeia*) e não como estado. Pela régua do conceito as duas são F1 sem dificuldade; pela régua da disposição seriam discutíveis. Registro para que possam ser contestadas.
3. **Esta proposta não passou por contestação independente.** O protocolo §8 a pede antes de uma conclusão virar recomendação, e aqui ela não ocorreu.
4. **Nenhum teste foi executado por esta entrega**, porque ela não altera código nem dado. A verificação da branch permanece a do commit anterior.

## 8. Contestação independente (2026-12-08)

A limitação 3 dizia que esta proposta não tinha passado pela revisão cruzada do protocolo §8. Reabri as seis citações que sustentam as mudanças de nível, diretamente em `nicomachaen.txt` (a mesma edição do lote 1), por posição no arquivo, e os dois casos de fronteira declarados na limitação 2.

| Afirmação da proposta | Conferência | Resultado |
|---|---|---|
| `EV-V10-aristoteles`: o trecho está dentro da doxografia de VII.1, aberta antes e fechada depois dele | abertura ("common opinions about these affections of the mind") na posição 268165; trecho citado ("ready to abide by the result of his calculations") na 268633, antecedido por "is **thought to be**"; fechamento ("These, then, are the things that are said") na 269480 | **Não refutado.** A ordem das três posições confirma a leitura: o trecho está dentro, não antes nem depois |
| `EV-V10-aristoteles`: "Continence too is not virtue, but a mixed sort of state" está ao fim do livro IV | encontrado na posição 177498, seguido imediatamente por "Now, however, let us discuss justice" e pelo cabeçalho do livro V | **Não refutado** |
| `EV-V27-aristoteles`: a frase seguinte nega que seja amizade | "Goodwill is a friendly sort of relation, but is not identical with friendship" — é a **mesma** sentença, não a seguinte; a proposta subestimou a força da negação, que é mais imediata do que disse. Segue "goodwill is not even friendly feeling" | **Não refutado; a leitura é conservadora, o texto nega com mais força ainda** |
| `EV-V21-aristoteles`: trata das condições da imputação, não de uma disposição nomeada | "virtue also is in our own power, and so too vice", em contexto de escolha e voluntariedade, sem nomear uma disposição chamada responsabilidade | **Não refutado** |
| `EV-V36-aristoteles`: observação de método dentro da crítica à Forma do Bem | "piety requires us to honour truth above our friends" antecede diretamente a discussão sobre Ideias e categorias do bem | **Não refutado** |
| `EV-V03-aristoteles`: EN VI.10 quase parafraseia o campo `notConfuse` de V03 | "practical wisdom issues commands... but understanding only judges" e "understanding is neither the having nor the acquiring of practical wisdom"; `notConfuse` de V03 no catálogo: "Prudência. O discernimento identifica e distingue; a prudência utiliza essa compreensão para orientar a decisão" | **Não refutado.** A correspondência é, se algo, mais direta do que a proposta descreveu |
| Os dois casos de fronteira (limitação 2) são genuinamente ambíguos, não uma forma de esconder dificuldade | `EV-V02-aristoteles` ("wisdom must be intuitive reason combined with scientific knowledge") descreve composição, não estado; `EV-V48-aristoteles` ("That this activity is contemplative") nomeia explicitamente *energeia*, atividade | **Não refutado.** Os dois são de fato diferentes dos outros dezessete por construção da frase, e a proposta já havia declarado isso sem inflar o saldo com eles |

**O que esta contestação não tentou.** Não reabri a edição crítica nem o grego, só a tradução de domínio público já usada no lote 1 (limitação 1, inalterada). Não revisei as 42 evidências restantes da lista de dezenove nem o restante do lote 1 e 2 fora dos sete casos citados nesta proposta. "Não refutado" não é "aprovado": a decisão continua sendo do responsável pelo produto, entre as opções A, B e C de §6.

Isso cumpre o protocolo §8 para esta proposta. A limitação 3 está superada; as limitações 1 e 2 permanecem, como declaradas.
