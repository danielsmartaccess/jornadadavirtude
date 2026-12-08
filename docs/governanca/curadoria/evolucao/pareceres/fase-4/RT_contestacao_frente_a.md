# Contestação independente dos achados da Frente A

| Campo | Valor |
|---|---|
| Papel | `curation-red-team` (contestador independente) |
| Data | 2026-12-07 |
| Alvo | Os nove achados da Frente A (auditoria do patrimônio) |
| Repositório | `<raiz do repositório>` |
| Branch | `curadoria/fase-4-conselho-de-agentes`, HEAD `429db6b` (= `origin/main~1`) |
| Natureza do trabalho | **Somente leitura.** Nenhum arquivo do repositório foi criado, alterado ou removido. Nenhum commit, push, PR, merge ou deploy. Nenhum teste que regrave snapshot foi executado. |
| Scripts próprios | `rt_scan.py`, `rt_fk.py`, `rt_counts.py`, `rt_evid_vs_rel.py`, `rt_denominadores.py`, todos neste mesmo diretório, fora do repositório |

Rótulos usados: **FATO DOCUMENTADO**, **INTERPRETAÇÃO ACADÊMICA**, **INFERÊNCIA**, **HIPÓTESE**, **NÃO CONFIRMADO**, **CONTESTADO**.

Reimplementei as medições por conta própria em vez de reexecutar a lógica da Frente A: uma varredura genérica que percorre as 20 árvores JSON inteiras e confere toda string com forma de ID contra o conjunto real de IDs daquele namespace; depois uma checagem explícita das chaves de referência que o script da Frente A não toca; depois a remedição de cada número publicado nas quatro matrizes.

---

## OBJ-01 — O script citado como prova da integridade não diz "limpa": ele reporta 23 problemas e morre duas vezes antes de terminar

**(a) Afirmação contestada e onde está.** Achado 1: "integridade referencial limpa em todos os arquivos de dados", com `scratchpad/fase4/check_integridade.py` oferecido como instrumento de verificação.

**(b) Por que pode estar errada.** O relatório apresenta o script como quem produziu o veredito. Ele não produz esse veredito. Executado como está, o script imprime uma lista de problemas e o total **23**, e em seguida **aborta com exceção** antes de concluir as suas próprias contagens. Além disso, no encoding padrão do console desta máquina ele aborta ainda mais cedo, no meio da impressão dos problemas, sem nunca chegar a imprimir o total. Um relatório que diz "limpo" citando esse script está relatando o resultado de uma triagem manual silenciosa, não a saída do instrumento.

**(c) Fonte reaberta.** `<scratchpad da sessão>ase4\check_integridade.py`, lido linha a linha e executado por mim duas vezes. Saída completa guardada em `<diretório de trabalho da contestação, fora do repositório>\saida_script_frenteA.txt`.

- Com encoding padrão (cp1252): `UnicodeEncodeError: 'charmap' codec can't encode character '\u0101'` em `check_integridade.py` linha 186, dentro do laço que imprime os problemas. A execução para com 20 das 23 linhas impressas e **sem o total**.
- Com `-X utf8`: imprime as 23 linhas e `TOTAL: 23`, segue para as contagens e então aborta em `check_integridade.py` linha 222 com `TypeError: unhashable type: 'dict'`, porque `referencias-base.json` traz `confiabilidade` como objeto e o script a passa a um `Counter`. Exit code 1. Nunca imprime `refs base`, `refs tipoFonte`, `vinculos`, `works sem obras por thinker` nem `thinkers sem nenhuma obra`.

Os 23 problemas que ele reporta: 3 `[ORFAO] distinction DX02/DX06/DX16: b=None`; 12 `[ORFAO] referencia …: workId REF-xxx-nn inexistente`; 8 `[ORFAO?] vinculo VIN-DAL-01..08: alvo … nao e tradicao/thinker/candidato`.

**(d) Força da objeção.** **Refuta** a afirmação de que o script verificou e devolveu limpo. **Enfraquece**, mas não derruba, a conclusão de fundo — ver OBJ-01b abaixo.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. A varredura de integridade referencial dos 20 arquivos JSON de `src/data` e `src/data/curadoria` não encontrou **nenhuma chave estrangeira pendente**: toda string com forma de ID de virtude, obra, relação, dimensão, família ou exercício resolve em registro existente (0 ocorrências em varredura genérica própria; ver `rt_scan.py`). O script `check_integridade.py` reporta 23 linhas de alerta e aborta antes de concluir; as 23 foram examinadas individualmente e **todas são falsos positivos do script**, não defeitos do acervo: `VirtueDistinction.b` é tipado `string | null` em `src/domain/types.ts` l. 148 e é legitimamente nulo quando o lado comparado não é virtude do catálogo (DX02 Conhecimento, DX06 Teimosia, DX16 Otimismo); `Vinculo.alvo` é tipado `string` em `src/domain/curadoria.ts` l. 206 e é texto livre por desenho; e `ReferenciaBase.workId` nunca aponta para `works.json` (ver OBJ-03). O script, como está, não é apresentável como prova e precisa de correção antes de ser reusado.

**(f) Teste de falsificação sugerido.** Corrigir as três falhas do script (`b` nulo, `alvo` livre, `confiabilidade` como objeto) e rodá-lo com `-X utf8` até o fim. Se o total cair a 0 e as contagens finais saírem, a conclusão passa a ter o instrumento que o relatório já lhe atribuiu. Se aparecer qualquer linha nova, o achado 1 cai.

---

## OBJ-01b — A integridade foi verificada como existência de chave, não como coerência entre evidência e relação; e há um caso real fora de regra

**(a) Afirmação contestada e onde está.** Achado 1, na extensão "integridade referencial limpa", e `matriz-fontes.md` §4, que trata a ligação obra–relação como assunto resolvido.

**(b) Por que pode estar errada.** Existência de chave e coerência de conteúdo são coisas diferentes. Nem `check_integridade.py` nem `problemasDaEvidencia` em `src/domain/curadoria.ts` (l. 357–378) verificam a regra que importa aqui: **a obra citada pela evidência pertence ao conjunto `workIds` da relação que ela fundamenta?** O script só confere que o dono da obra é o mesmo pensador da relação, o que é mais fraco. Implementei a regra e encontrei um caso.

**(c) Fonte reaberta.** `src/data/curadoria/evidencias.json` e `src/data/thinker-virtues.json`, cruzados por `rt_evid_vs_rel.py`. Medido:

- evidências com `obraId` fora dos `workIds` da relação: **0**;
- evidências com `obraDescricao` **embora a relação declare obras**: **1** — `EV-V47-platao`, que se apoia em "Platão, O Banquete", enquanto a relação `TV-V47-platao` declara `workIds: ["W02","W03"]` (A República e Protágoras). A obra efetivamente conferida não é nenhuma das duas declaradas, e O Banquete não existe em `works.json`;
- evidências sem obra em relação também sem obra (coerente): 9, todas de Sócrates.

**(d) Força da objeção.** **Enfraquece** o achado 1: a afirmação é verdadeira na dimensão medida e silenciosa numa dimensão não medida, onde há um caso real.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. Não há chave estrangeira pendente em nenhum dos 20 arquivos de dados. INFERÊNCIA: isso não equivale a coerência curatorial. Numa regra não verificada por nenhum instrumento do projeto — a obra da evidência pertencer ao `workIds` da relação — há 1 divergência em 49: `EV-V47-platao` fundamenta-se em O Banquete, obra ausente de `works.json`, enquanto `TV-V47-platao` declara W02 e W03. Recomenda-se transformar essa regra em teste e tratar o caso como pendência, não como erro.

**(f) Teste de falsificação sugerido.** Acrescentar a `problemasDaEvidencia` a checagem "obra da evidência ∈ `workIds` da relação, quando a relação declara obras" e rodar `npm test`. Se nenhum teste quebrar, a regra não existe no projeto e a objeção procede. Se `EV-V47-platao` for intencional (o revisor trocou de obra deliberadamente porque Protágoras não sustentava a relação), então o defeito está em `thinker-virtues.json`, não na evidência, e a conclusão muda de lugar mas não desaparece.

---

## OBJ-02 — `referencias-base.workId` nunca aponta para uma obra, e a matriz publica doze IDs como "undefined" quando os IDs estão no dado

**(a) Afirmação contestada e onde está.** Achado 1 ("integridade limpa"), e `matriz-fontes.md` §2, cuja coluna `ID` traz **doze linhas com o valor literal `undefined`**.

**(b) Por que pode estar errada.** Em `src/data/curadoria/referencias-base.json`, as 12 referências têm o campo `workId`, tipado `string` em `src/domain/curadoria.ts` l. 145, e os seus valores são `REF-SOC-01`, `REF-SOC-02`, `REF-SOC-03`, `REF-MUS-01`, `REF-WEI-01`, `REF-FEY-01`, `REF-FEY-02`, `REF-POP-01`, `REF-STE-01`, `REF-FRA-01`, `REF-DRU-01`, `REF-DAL-01`. **Nenhum é ID de `works.json`** (12/12). Duas consequências:

1. Um campo chamado `workId` que em 100% dos registros não contém `workId` é defeito de nomenclatura com consequência: foi exatamente o que fez o script da Frente A emitir 12 falsos positivos (OBJ-01), e é o tipo de coisa que um leitor futuro vai interpretar como ligação a obra.
2. `gerar-matrizes.mjs` lê `r.id` para a coluna `ID` da §2 de `matriz-fontes.md`. O campo `id` não existe nessas referências (medido: 12 registros, **0** com `id`). O gerador então imprime `undefined` doze vezes — e os identificadores que o próprio projeto usa em `registro-correcoes.md` (REF-FEY-02, REF-FRA-01), em `registro-divergencias.md` (REF-DRU-01, REF-WEI-01, REF-FEY-01, REF-POP-01) e em `decisoes-pendentes.md` estavam disponíveis, no campo `workId`, a um caractere de distância.

**(c) Fonte reaberta.** `src/data/curadoria/referencias-base.json` (registro integral de `REF-SOC-01` lido), `src/domain/curadoria.ts` l. 144–166, `gerar-matrizes.mjs` (bloco "fontes"), `matriz-fontes.md` §2.

**(d) Força da objeção.** **Refuta** a correção da §2 de `matriz-fontes.md` como entregável. **Enfraquece** o achado 1, porque "integridade limpa" cobre com uma frase um campo cujo nome mente sobre o seu conteúdo em 12 de 12 registros.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. As 12 referências-base identificam-se por `REF-xxx-nn`, armazenado no campo `workId` — nome herdado que **não** aponta para `works.json` em nenhum dos 12 registros. A §2 de `matriz-fontes.md` imprime `undefined` nessa coluna porque o gerador lê `r.id`, campo ausente. Renomear o campo altera schema e é decisão humana; corrigir o gerador para ler `workId` não altera dado e deve ser feito antes de a matriz ser usada como referência.

**(f) Teste de falsificação sugerido.** `grep -o 'REF-[A-Z]*-[0-9]*' docs/ -r` e conferir se todo ID citado nos registros de governança resolve em `referencias-base.json` pelo campo `workId`. Se algum não resolver, há um segundo problema: identificador citado sem referente.

---

## OBJ-03 — Faltam, em todas as 49 evidências, campos que o protocolo chama de mínimos

**(a) Afirmação contestada e onde está.** Achado 1, na extensão "`src/data/curadoria/*.json` íntegros"; e, por omissão, `matriz-relacoes.md` §1 e `matriz-fontes.md` §4, que descrevem o lote 1 sem registrar essa lacuna.

**(b) Por que pode estar errada.** `protocolo-curadoria.md` §4 ("Campos mínimos de uma evidência"), remetendo ao Documento 14 §9.3, exige entre outros **conceito relacionado** e **limites**. Medido nas 49 evidências:

| Campo | Presente | Ausente |
|---|---:|---:|
| `conceito` | 0 | **49** |
| `limites` | 35 | **14** |
| `ano` | 0 | 49 |

Os 14 sem `limites` são `EV-V17/V18/V21/V22/V35/V36/V48-aristoteles` e `EV-V02/V06/V10/V12/V18/V36/V48-platao`. No schema (`src/domain/curadoria.ts` l. 79–101) `conceito`, `ano` e `limites` são opcionais, de modo que não há violação de tipo; a divergência é entre o **protocolo**, que os chama de mínimos, e o **dado**, que não os tem.

**(c) Fonte reaberta.** `src/data/curadoria/evidencias.json` (contagem campo a campo), `src/domain/curadoria.ts` l. 78–101, `protocolo-curadoria.md` §4, Documento 14 §9.3.

**(d) Força da objeção.** **Enfraquece**. Não é erro de integridade referencial, mas é lacuna de conformidade ao próprio protocolo, e um achado que diz "limpo" sem dizer isso dá ao leitor uma garantia maior do que a medida.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. Integridade referencial: sem pendências. Conformidade aos campos mínimos do protocolo §4: incompleta — 49 de 49 evidências não têm `conceito` (conceito relacionado) e 14 de 49 não têm `limites`. O schema admite os três como opcionais, logo nenhum teste falha; a divergência é entre o protocolo e o dado, e deve ser resolvida escolhendo um dos dois, não ignorada.

**(f) Teste de falsificação sugerido.** Acrescentar a `problemasDaEvidencia` a exigência de `conceito` para F1 e F2 e rodar `npm test`. Se 41 evidências (23 F1 + 18 F2) passarem a reportar problema, a objeção está medida. Se o produto decidir que `conceito` não é mínimo, então é o §4 do protocolo que deve ser corrigido.

---

## OBJ-04 — `nivel` e `tipoRelacao` são, no dado, a mesma decisão escrita duas vezes: 49 de 49 obedecem a um mapeamento exato

**(a) Afirmação contestada e onde está.** `matriz-relacoes.md` §1 ("F1 23 / F2 18 / F3 8") e, indiretamente, o achado 1 e o achado 8, que tratam esses números como medições do acervo. Também `protocolo-curadoria.md` §2, que proíbe confundir escalas.

**(b) Por que pode estar errada.** O schema tem duas dimensões independentes: `tipoRelacao` ∈ {`direta`, `conceitual`, `interpretacao-curatorial`} e `nivel` ∈ {F1…F4}. Medido o cruzamento nas 49 evidências:

| nivel | tipoRelacao | n |
|---|---|---:|
| F1 | direta | 23 |
| F2 | conceitual | 18 |
| F3 | interpretacao-curatorial | 8 |

**Exceções ao mapeamento F1→direta, F2→conceitual, F3→interpretacao-curatorial: 0 em 49.** INFERÊNCIA: um dos dois campos foi derivado do outro, não avaliado. HIPÓTESE alternativa, que não consigo descartar: os dois foram avaliados e coincidiram perfeitamente por 49 vezes — possível, mas é a explicação que exige mais sorte.

Consequência direta para quem lê as matrizes: "23 F1" e "23 relações diretas" não são dois indícios convergentes; são o mesmo juízo contado duas vezes. É exatamente o padrão que a minha definição de papel manda caçar ("dois registros contados como vozes independentes sendo o mesmo pensamento"), e é o risco que o protocolo §2 nomeia ao dizer que nenhuma das escalas é conversível na outra.

**(c) Fonte reaberta.** `src/data/curadoria/evidencias.json` (cruzamento completo, `rt_counts.py`); `src/domain/curadoria.ts` l. 32 e l. 93–97; `protocolo-curadoria.md` §2 e §3.

**(d) Força da objeção.** **Pede verificação**, com força: se confirmado que um campo foi derivado do outro, as duas escalas estão fundidas no acervo e o protocolo §2 está violado no dado, não no texto.

**(e) Redação alternativa proposta.**
> CONTESTADO. Nas 49 evidências do lote 1, `nivel` e `tipoRelacao` mantêm correspondência de um para um sem nenhuma exceção (F1↔direta 23, F2↔conceitual 18, F3↔interpretacao-curatorial 8). INFERÊNCIA: um dos campos foi derivado do outro. Enquanto isso não for esclarecido por quem produziu o lote, as duas colunas devem ser tratadas como **uma** medição, e não como confirmação recíproca. Pendência de método, para decisão humana: reavaliar `tipoRelacao` independentemente em uma amostra, ou declarar explicitamente que ele é função de `nivel` e remover a aparência de dois eixos.

**(f) Teste de falsificação sugerido.** Pedir a reavaliação cega de `tipoRelacao` em 10 evidências sorteadas, sem mostrar o `nivel`. Se as 10 reproduzirem o mapeamento, a coincidência ganha apoio; se duas ou mais divergirem, o campo foi derivado e precisa ser refeito.

---

## OBJ-05 — Achado 2: a ausência de DEC-CUR-01 está confirmada, mas o método declarado em PEN-N-02 é estreito e a explicação mais provável não é a que PEN-N-02 destaca

**(a) Afirmação contestada e onde está.** Achado 2 ("não existe DEC-CUR-01 em nenhum lugar do repositório") e `decisoes-pendentes.md` PEN-N-02, que fundamenta a ausência com "`grep \"DEC-CUR-01\"` não encontra nada em `docs/`, `src/` ou `tests/`".

**(b) Por que pode estar errada.** Afirmação de inexistência sustentada por grep em três diretórios é exatamente a forma frágil que o protocolo manda desconfiar: ficam fora `.github/`, `supabase/`, `public/`, `dist/`, `README.md`, o histórico Git e qualquer grafia variante. Testei com cinco métodos, e **a ausência resistiu a todos** — logo a objeção não é ao veredito, é ao que PEN-N-02 oferece como prova e à leitura que ele propõe.

**(c) Fonte reaberta.** Cinco buscas independentes:

1. `grep -rI` por `DEC-CUR[ _-]*[0-9]+` na árvore de trabalho inteira, sem excluir nada além de `node_modules` e `.git`. Resultado: `DEC-CUR-01` ocorre **3 vezes, todas dentro do próprio texto de PEN-N-02**. Nenhuma outra. Série efetivamente presente: 02 (56 oc.), 03 (10), 04 (16), 05 (25), 06 (12), 07 (21), 08 (11), 09 (5), 10 (33), 11 (7), 12 (5), 13 (7), 14 (8), 15 (14). Há também **DEC-CUR-16 e DEC-CUR-17, 1 ocorrência cada** — mas só como *alternativa proposta* em PEN-N-01, não como decisões existentes. Um grep ingênuo as confundiria com decisões reais, e PEN-N-02 não avisa disso.
2. Grafias variantes: `DEC[ _-]*CUR[^ ]{0,6}`. Nenhum `DEC-CUR 1`, `DEC-CUR1`, `DEC-CUR-1`, `DEC-CUR-001`.
3. Histórico Git: `git log --all -p | grep "DEC-CUR-01"` sobre as 67 revisões de todos os ramos. **Zero ocorrências em qualquer diff da história.** `git log --all --diff-filter=D --name-only` lista um único arquivo já apagado (`src/data/gita-ensinamentos.json`, commit `ad34847`), que não tem relação. `git stash list` e `git notes list`: vazios.
4. Fora do worktree auditado: os outros clones e pastas do projeto no Desktop (`jornadadavirtude`, `jornadadavirtude-dht02-integracao`, `jornadadavirtude-dht03`, `jornadadavirtude-dht04`, `Jornada da Virtude v1.0`, `docs`, `.codex`) e `fase3a-relatorios`. Nenhuma ocorrência.
5. `docs/governanca/decisoes/historico-decisoes.md` l. 93, lida integralmente: *"As decisões registradas da seção 1 (DEC-01 a DEC-15 e DEC-CUR-02 a DEC-CUR-09) são um conjunto à parte."* Existe, portanto, uma **série anterior DEC-01 a DEC-15**, e a série DEC-CUR nasce já em 02.

**(d) Força da objeção.** **Não refuta** o achado 2 — ao contrário, confirma-o por quatro métodos que a Frente A não usou. A objeção é de método e de leitura: **enfraquece** a formulação de PEN-N-02.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. `DEC-CUR-01` não ocorre em nenhum arquivo da árvore de trabalho (fora do próprio texto desta pendência), em nenhum diff das 67 revisões de todos os ramos, em nenhum *stash* ou *note*, nos outros clones do projeto no mesmo computador nem nos relatórios da Fase 3A. A série DEC-CUR começa em 02 e vai a 15; DEC-CUR-16 e 17 aparecem no repositório apenas como alternativa proposta em PEN-N-01, não como decisões existentes. INFERÊNCIA (a explicação mais econômica, não confirmada): a numeração começou em 02 porque `historico-decisoes.md` l. 93 declara a existência de uma série anterior DEC-01 a DEC-15, e nenhuma decisão foi perdida. Recomenda-se fechar PEN-N-02 pela alternativa (a) — nota no histórico — e registrar que a alternativa (b), "investigar se houve uma DEC-CUR-01 não registrada", é a menos provável, porque o histórico Git completo a desmente. **Limite declarado:** não verifiquei descrições de PR, *issues* nem comentários no GitHub, que não estão no repositório; a ausência vale para o repositório e para as cópias locais.

**(f) Teste de falsificação sugerido.** `gh pr list --state all --json number,title,body` e `gh issue list --state all --json body` filtrados por `DEC-CUR-01`. É o único lugar plausível que resta. Se aparecer lá, o achado 2 continua verdadeiro quanto ao repositório e falso quanto ao projeto, e a nota de fechamento muda.

---

## OBJ-06 — Achado 3: "a única P0" conflita com a contagem da própria Fase 3A, e a violação do critério 14 é inferência, não leitura

**(a) Afirmação contestada e onde está.** Achado 3: "DH-T-05 (a única P0) e DH-T-12 estão em produção sem registro de DEC-CUR, o que violaria o critério de aceitação 14 do Documento 14". Texto correspondente em `decisoes-pendentes.md` PEN-N-01 e em `registro-correcoes.md` COR-01 e COR-02.

**(b) Por que pode estar errada.** Três pontos distintos, de peso diferente.

1. **"a única P0".** O `RELATORIO_EXECUTIVO_FASE_3A.md` l. 79 diz: *"Por prioridade: **P0 3** (todos sobre o mesmo problema, DH-T-05)"*, e l. 44 diz *"P0 — erro potencialmente enganoso (**1 confirmado**)"*. A auditoria contou **3 itens P0** sobre **1 problema**. Dizer "a única P0" é correto quanto ao problema e incorreto quanto à contagem da matriz de deliberação; a formulação apaga a distinção que a própria Fase 3A fez com cuidado. O relatório executivo também registra, l. 47, que **quatro itens inicialmente marcados P0 foram rebaixados** após revisão crítica, o que torna "a única" uma afirmação sobre o estado final de uma triagem, não sobre o achado bruto.
2. **A cadeia "sem DEC-CUR → viola o critério 14".** O critério 14 do Documento 14 §15 diz, verbatim: *"Documentação e histórico refletem exatamente o implementado."* Ele não exige um identificador DEC-CUR por mudança. E as duas mudanças **estão** documentadas: `registro-correcoes.md` COR-01 e COR-02, `ADR-CUR-04` l. 233 e 240 (para DH-T-12), comentários em `src/features/council/rotulos.ts`, `tests/unit/conselho-rotulos.test.ts`, `tests/e2e/conselho-biblioteca.spec.ts`, `tests/unit/curadoria-conselho.test.ts` l. 60 e as mensagens dos commits `1943078` e `49d4c51`. O que falta é uma linha na tabela de decisões e uma entrada no histórico de revisão de `historico-decisoes.md` — gap real, mas a passagem de "falta a linha" para "viola o critério 14" é **INFERÊNCIA**, e o relatório a apresenta com a força de uma leitura.
3. **Erro factual na evidência de PEN-N-01.** PEN-N-01 afirma: *"`grep "DH-T-05\|DH-T-12"` em `docs/` e `src/` encontra **as duas** em código, testes e **ADR-CUR-04**"*. Medido: `DH-T-05` ocorre **0 vezes** em `ADR-CUR-04-fontes-e-revisao-das-relacoes.md`; apenas `DH-T-12` está lá. `DH-T-05` aparece em `tests/unit/curadoria-conselho.test.ts` e `tests/unit/support/inventario-relacoes.ts`, e não em nenhum ADR.

**(c) Fonte reaberta.**
- Produção: `git log origin/main` — `origin/main` = `7847b60`, e contém `02915f6` (Merge PR #4, DH-T-05) e `680d44a` (Merge PR #5, DH-T-12). `git branch --contains` confirma ambos em `origin/main`. **FATO DOCUMENTADO: as duas correções estão em produção.**
- Registro: `docs/governanca/decisoes/historico-decisoes.md` lido integralmente. O histórico de revisão salta de 0.7 (23/11) para 0.8 (25/11, DEC-CUR-11/DH-T-01); não há entrada para as PRs #4 e #5, embora #6, #7, #8 e #9 tenham cada uma a sua. `git log --all -p -- historico-decisoes.md | grep -c "DH-T-05"` → **0**; a única ocorrência de `DH-T-12` na história desse arquivo está numa **mensagem de commit**, não no conteúdo. **FATO DOCUMENTADO: não existe DEC-CUR para DH-T-05 nem para DH-T-12, em nenhuma versão do arquivo.**
- Critério: `docs/DOCUMENTO-14-curadoria-ampliada-do-conselho.md` §15, item 14. Citação verificada palavra por palavra.
- Premissa de COR-01: verifiquei a fonte citada. `docs/DOCUMENTO-03-taxonomia-das-virtudes.txt` **linha 130** é exatamente `## 2.5. Tradições budistas: aperfeiçoamento da conduta`, e as oito qualidades da justificativa estão nas linhas 136–143. A expressão "aperfeiçoamento" ocorre **0 vezes** em `DOCUMENTO-04-matriz-de-integracao.txt`. COR-01 está certa.

**(d) Força da objeção.** **Pede verificação** nos pontos 1 e 2; **refuta** o ponto 3 (a evidência de PEN-N-01 está errada quanto a ADR-CUR-04). O núcleo do achado — em produção, sem DEC-CUR — **não foi refutado**.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. DH-T-05 (PR #4, merge `02915f6`) e DH-T-12 (PR #5, merge `680d44a`) estão em `origin/main`, portanto em produção. Nenhuma das duas tem DEC-CUR em `historico-decisoes.md`, em nenhuma versão do arquivo, e o histórico de revisão do arquivo não tem entrada para 25/11 referente a essas duas PRs, embora tenha para cada uma das PRs #6 a #9. A Fase 3A classificou DH-T-05 como **o único problema P0 confirmado**, correspondente a 3 itens P0 na matriz de deliberação de 445 itens; quatro outros itens inicialmente P0 foram rebaixados na revisão crítica. INFERÊNCIA: a ausência de decisão numerada deixa o histórico de decisões incompleto em relação ao implementado, o que tensiona o critério de aceite 14 do Documento 14 §15 ("Documentação e histórico refletem exatamente o implementado"); as mudanças em si estão documentadas em COR-01, COR-02, ADR-CUR-04 (só DH-T-12), código, testes e mensagens de commit. Correção de errata: `DH-T-05` **não** ocorre em ADR-CUR-04.

**(f) Teste de falsificação sugerido.** Perguntar ao responsável pelo produto se a aprovação de 25/11 das PRs #4 e #5 foi registrada em outro suporte (e-mail, mensagem, revisão da PR). Se sim, o critério 14 não é violado: é apenas o repositório que não guarda o registro, e o remédio é transcrever, não decidir de novo.

---

## OBJ-07 — Achado 4: verdadeiro, e mais forte do que está escrito; mas a formulação esconde que nenhuma relação depende só de W03

**(a) Afirmação contestada e onde está.** Achado 4: "W03 (Protágoras) aparece em 10 relações e em nenhuma evidência." `matriz-fontes.md` §1, linha W03 (`Relações que a citam` 10, `Em evidência` 0) e `matriz-relacoes.md` §4.

**(b) Por que pode estar errada.** Está certa, mas é ao mesmo tempo **fraca demais e ambígua**.

Fraca demais: o que os dados mostram não é só que W03 nunca foi citada numa evidência. É que **o lote 1 revisou todas as 10 relações de Platão, produziu evidência para todas as 10, e em nenhuma delas recorreu a Protágoras**: nove citam W02 (A República, trad. Jowett, com localização conferida) e uma, `EV-V47-platao`, recorre a O Banquete, obra que não está no catálogo. Protágoras era uma das duas obras declaradas em todas as 10 relações e foi preterida 10 vezes por quem conferiu o texto. INFERÊNCIA: isso é indício de que W03 não sustenta as relações a que está ligada — conclusão bem mais relevante do que "não aparece em evidência", que soa como atraso de trabalho.

Ambígua: "aparece em 10 relações" pode ser lido como 10 relações apoiadas em W03. Medido: as **mesmas 10** relações citam W02 **e** W03 juntas; relações que citam W03 **sem** W02: **0**. Nenhuma relação do acervo depende exclusivamente de Protágoras, o que limita o dano e deveria constar.

**(c) Fonte reaberta.** `src/data/thinker-virtues.json` (as 10 relações: `TV-V01/V02/V06/V09/V10/V12/V18/V36/V47/V48-platao`, todas com `workIds: ["W02","W03"]`); `src/data/curadoria/evidencias.json` (as 10 evidências de Platão, com `obraId` e `localizacao` de cada uma); busca textual por `W03`, `Protágoras` e `Protagoras` em todo o `evidencias.json`: **nenhuma ocorrência**.

**(d) Força da objeção.** **Enfraquece** por subdimensionamento: o achado diz menos do que a fonte sustenta num ponto e mais do que ela sustenta noutro.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. As 10 relações de Platão declaram, todas, `workIds: ["W02","W03"]`; nenhuma relação do acervo cita W03 sem W02. O lote 1 revisou as 10 e produziu evidência para as 10: nove apoiadas em W02 (A República, trad. B. Jowett, Internet Classics Archive, com passagem citada) e uma (`EV-V47-platao`, F3) apoiada em O Banquete, obra ausente de `works.json`. **Protágoras não é citada em nenhuma das 49 evidências, nem por `obraId` nem no texto.** INFERÊNCIA: a ligação de W03 às 10 relações não foi confirmada por nenhuma conferência de texto e é candidata a revisão própria — o que é diferente de dizer que ela está errada, pois ninguém abriu Protágoras para contradizê-la (protocolo §3: ausência de avaliação não é F4).

**(f) Teste de falsificação sugerido.** Abrir Protágoras (tradução Jowett, Internet Classics Archive, mesma edição já usada no lote) e procurar passagem sobre cada uma das 10 virtudes, em especial V12 Coragem, onde o diálogo trata explicitamente de ἀνδρεία. Se houver passagem conferível para uma ou mais, a ligação de W03 se justifica e o achado perde força. Se não houver para nenhuma, a ligação é bibliográfica e não conceitual, e isso deve ir para `decisoes-pendentes.md`.

---

## OBJ-08 — Achado 5: os 57 estão certos, mas o número mede cobertura de `works.json`, não falha de ligação, e nove dos 57 já têm fonte

**(a) Afirmação contestada e onde está.** Achado 5: "57 das 189 relações não têm obra ligada". `matriz-relacoes.md` §4 (última linha) e `matriz-fontes.md` §4, onde consta sob o título **"Lacunas documentais conhecidas"**.

**(b) Por que pode estar errada.** O número está certo; a categoria em que foi arquivado produz a leitura errada. "Lacuna documental" sugere relações que deixaram de ligar uma obra disponível. Medido:

| Decomposição dos 57 | n |
|---|---:|
| Total de relações com `workIds` vazio | **57** |
| Relações com o campo `workIds` ausente ou de tipo errado | 0 |
| Registros envolvidos | 23 |
| De registros que **não têm nenhuma obra** em `works.json` | **57 (todas)** |
| De registros que **têm** obra no catálogo mas a relação não a liga | **0** |
| De registros com referência-base registrada (DEC-CUR-04) | **35** |
| Que **já têm evidência**, via `obraDescricao` | **9** (Sócrates) |

Ou seja: nenhuma relação do acervo omite uma obra que estivesse disponível para ela. Os 57 são inteiramente explicados pelos 23 registros do catálogo que não possuem nenhuma entrada em `works.json` (`adam-smith`, `benjamin-franklin`, `bertrand-russell`, `cicero`, `dalai-lama`, `edith-stein`, `ernst-bloch`, `estoicismo`, `francis-bacon`, `karl-popper`, `kierkegaard`, `leonardo-da-vinci`, `musashi`, `peter-drucker`, `richard-feynman`, `simone-weil`, `socrates`, `tradicoes-contemplativas`, `tradicoes-cristas`, `tradicoes-humanistas`, `tradicoes-religiosas`, `voltaire`, `william-james`). E o projeto **já decidiu** sobre a maior parte disso: a DEC-CUR-04 registrou referências-base para os habilitados sem obra, o que cobre 35 das 57. Nove já têm evidência conferida. Logo "57 relações sem obra ligada" não é equivalente a "57 relações sem fonte" — e é assim que a linha será lida sob o cabeçalho "lacunas documentais".

**(c) Fonte reaberta.** `src/data/thinker-virtues.json`, `src/data/works.json`, `src/data/curadoria/referencias-base.json`, `src/data/curadoria/evidencias.json`, cruzados em `rt_denominadores.py`. Cotejado com `historico-decisoes.md` DEC-CUR-04 e com `inventario-evidencias.md` EV-31 ("189 relações pensador–virtude … 132 com obra"; 189 − 132 = 57, medição independente de 2026-11-23 que coincide com a minha).

**(d) Força da objeção.** **Enfraquece.** O número resiste; a classificação e a leitura implícita, não.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. 57 das 189 relações têm `workIds` vazio. As 57 pertencem, todas, aos 23 registros do catálogo que não possuem nenhuma obra em `works.json`; **nenhuma relação deixa de ligar uma obra que estivesse disponível** (0 casos). Dessas 57, 35 são de registros com referência-base cadastrada pela DEC-CUR-04 e 9 (Sócrates) já têm evidência conferida por `obraDescricao`. INFERÊNCIA: o indicador mede a cobertura de `works.json`, não falha de ligação, e deve ser lido como fila de trabalho bibliográfico — não como 57 relações sem fonte.

**(f) Teste de falsificação sugerido.** Se algum dos 23 registros tiver obra em `works.json` — hoje nenhum tem — e ainda assim relação com `workIds` vazio, então existe falha de ligação e a objeção cai. Reexecutar `rt_denominadores.py` após qualquer inclusão em `works.json` detecta isso imediatamente.

---

## OBJ-09 — Achado 6: os 19 de 21 estão certos, mas 18 deles são obras de autores cujo lote ainda não começou

**(a) Afirmação contestada e onde está.** Achado 6: "19 das 21 obras não aparecem em nenhuma evidência". `matriz-fontes.md` §4, também sob **"Lacunas documentais conhecidas"**.

**(b) Por que pode estar errada.** Denominador errado para a conclusão que o rótulo sugere. A revisão por lotes da DEC-CUR-15 fez **um** lote: Aristóteles, Platão e Sócrates. As relações desses três autores citam exatamente **três** obras — W01, W02 e W03. Medido:

| Recorte | n |
|---|---:|
| Obras do catálogo | 21 |
| Obras sem nenhuma evidência | **19** |
| Obras citadas pelas relações dos autores já revisados (escopo do lote 1) | **3** (W01, W02, W03) |
| Dessas, com evidência | 2 (W01, W02) |
| Dessas, sem evidência | **1** (W03) |
| Obras de autores ainda não revisados | **18** |

Dizer "19 de 21 obras não aparecem em nenhuma evidência" sob o título "lacunas documentais conhecidas" descreve o **ritmo da revisão** como se fosse um defeito do acervo. Dentro do escopo efetivamente revisado, o número é 1 em 3 — e esse 1 é o achado 4, já registrado separadamente. As duas linhas contam, em parte, a mesma coisa.

**(c) Fonte reaberta.** `src/data/works.json`, `src/data/thinker-virtues.json`, `src/data/curadoria/evidencias.json`, cruzados em `rt_denominadores.py`. Também `historico-decisoes.md` DEC-CUR-15, que define o lote 1 como Aristóteles, Platão e Sócrates.

**(d) Força da objeção.** **Enfraquece.** A medida é correta, a moldura não.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. 19 das 21 obras do catálogo ainda não foram citadas em nenhuma evidência. **18 delas pertencem a autores cujo lote de revisão não começou** (a DEC-CUR-15 executou um lote, de Aristóteles, Platão e Sócrates). Dentro do escopo revisado, as relações citam três obras (W01, W02, W03) e **uma** — W03, Protágoras — ficou sem evidência, o que é o mesmo fato registrado como achado sobre W03. Este indicador acompanha o **andamento** da revisão, não uma lacuna documental; só W03 é, hoje, lacuna dentro do escopo revisado.

**(f) Teste de falsificação sugerido.** Ao fechar o lote 2, recalcular. Se as obras dos autores do lote 2 entrarem em evidência na mesma proporção, o indicador era de ritmo. Se obras continuarem sem evidência **depois** de o lote do seu autor ser revisado, então há lacuna documental de verdade e ela deve ser nomeada obra por obra.

---

## OBJ-10 — Achado 7: a citação é literal, mas os Documentos 10 e 11 são um salto de numeração, não dois documentos perdidos

**(a) Afirmação contestada e onde está.** Achado 7: "Os Documentos 10 e 11 constam como 'não localizado' no próprio `inventario-evidencias.md` do projeto."

**(b) Por que pode estar errada.** A citação é literal, mas a inferência que o leitor fará — existiram dois documentos e perdemos — não tem apoio, e a própria tabela citada diz por quê. Em `inventario-evidencias.md` §5, a coluna **"Onde é citada"** traz, para os Documentos 05 e 09, referências precisas (*"Doc. 06 (linhas 1031 e 1309), Doc. 07 §17 e §19, Doc. 08 §9 e §22"* e *"Doc. 07 §15 e §17, Doc. 08 §22"*); para os Documentos 10 e 11 traz **"Nenhuma referência encontrada"**, e a coluna de resultado acrescenta **"título desconhecido"**. São duas situações de natureza diferente numa mesma tabela, e o achado as iguala.

Reforço independente: `docs/DOCUMENTO-01-visao-conceitual.txt` §10 ("Próximos documentos do projeto", l. 245–251) enumera **sete** artefatos seguintes — Mapa das Sete Dimensões, Taxonomia das Virtudes, Matriz Dimensões × Virtudes, Catálogo do Conselho, Metodologia da Jornada, Especificação Funcional, Arquitetura Técnica — que correspondem aos Documentos 02 a 08. Nenhum plano do projeto, em nenhum documento, antecipou um Documento 10 ou 11. E `grep` por `Documento 1[01]`, `Documento-1[01]`, `DOCUMENTO-1[01]`, `Doc. 1[01]` e `Doc 1[01]` em toda a árvore (menos `node_modules`, `.git`, `dist`) devolve **exatamente as duas linhas do inventário e nada mais**: nenhum documento do projeto jamais os mencionou.

A `matriz-rastreabilidade.md` l. 315 é mais exata do que o achado: *"Docs. 10 e 11 | **Não localizados**, título desconhecido | Nenhum (não criados)"*.

Vale ainda registrar a simetria que o inventário declara pela metade: ele avisa, l. 22, que *"'Não localizado nas fontes examinadas' não significa que o documento nunca existiu"*. O inverso também vale, e é o que falta: não localizado tampouco significa que existiu.

**(c) Fonte reaberta.** `docs/governanca/rastreabilidade/inventario-evidencias.md` l. 18–23 e §5 (l. 83–96) integralmente; `docs/governanca/rastreabilidade/matriz-rastreabilidade.md` l. 310–315; `docs/DOCUMENTO-01-visao-conceitual.txt` l. 243–251; listagem completa de `docs/` (Documentos 01, 02, 03, 04, 06, 07, 08, 12, 13, 14 presentes; `docs/governanca/documentos/` com reconstruções de 04, 05, 07, 08 e 09).

**(d) Força da objeção.** **Enfraquece** o achado 7 no uso, não no texto: a citação é fiel e a conclusão que ela convida é indevida.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. `inventario-evidencias.md` §5 lista "Documento 10" e "Documento 11" com resultado "Não localizado nas fontes examinadas, título desconhecido" e, na coluna de citação, "Nenhuma referência encontrada". NÃO CONFIRMADO que esses documentos tenham existido: o Documento 01 §10 enumera sete artefatos seguintes, correspondentes aos Documentos 02 a 08, e nenhum documento do projeto cita um Documento 10 ou 11 (busca em toda a árvore: só as duas linhas do próprio inventário). A `matriz-rastreabilidade.md` registra-os como "não criados". INFERÊNCIA: a numeração do projeto salta de 09 para 12, e os Documentos 10 e 11 são um **salto de numeração**, não documentos perdidos. Os Documentos 05 e 09, ao contrário, são citados com seção e linha por outros documentos e são lacunas reais — já suprida por reconstrução, em `docs/governanca/documentos/`. Não misturar os dois casos.

**(f) Teste de falsificação sugerido.** Perguntar a quem numerou os documentos se 10 e 11 foram reservados para algum assunto. Se houver um título pretendido, passam a ser lacuna de documento planejado. Buscar também `Documento 1[01]` em suportes fora do repositório (conversas, e-mail, Canva, Drive): se aparecer um título, o achado 7 vira o que o achado hoje sugere.

---

## OBJ-11 — Achado 8: as duas coincidências são reais e medidas; mas há um terceiro "23" na mesma tabela que está errado de rótulo, e um quarto que é a mesma medição duplicada

**(a) Afirmação contestada e onde está.** Achado 8: "dois números recalculados nas matrizes coincidem com números da auditoria da Fase 3A: 23 e 15", com a pergunta sobre cópia. Números em `matriz-relacoes.md` §4 e `matriz-pensadores.md` §3.

**(b) Por que pode estar errada.** Remedi os dois, independentemente, direto do dado, e **ambos são medições legítimas, não cópias**. Mas a investigação devolveu dois problemas que o achado não vê, e um deles é um erro de verdade.

**As duas coincidências, verificadas.**

| Número | Nas matrizes | Na Fase 3A | Minha medição |
|---|---|---|---|
| 23 | `matriz-relacoes.md` §4, "Relações com justificativa genérica ('Referência indicada…')" | `A1_Auditoria_Acervo.md` l. 351 (*"23 'pendente de curadoria'"*) e l. 429 (P2-14, *"relações de legados e tradições (23)"*) | **23** |
| 15 | `matriz-pensadores.md` §3, "Legados não habilitados" | `A1_Auditoria_Acervo.md` l. 287 (*"'Não habilitado · não participa do Conselho' \| `!council` \| 15 registros"*) | **15** |

INFERÊNCIA: a coincidência é real porque as duas medem a mesma propriedade do mesmo dado, que não mudou entre 24/11 e 07/12 (`thinker-virtues.json` e `thinkers.json` com mtime 2026-11-25; o único arquivo de dados alterado desde então é `evidencias.json`). Não há sinal de cópia. Nota de precisão: a Fase 3A, na l. 351, descreve 161 relações com `"Campo de contribuição registrado no Documento **04**"`; depois da DH-T-05, 11 dessas passaram a dizer "Documento 03, §2.5". Medido hoje: 150 com "Documento 04" + 11 com "Documento 03" = **161**. A regex da matriz é agnóstica ao sufixo e por isso continua devolvendo 161 — correto por sorte de construção, e vale deixar o registro de que o 161 da Fase 3A e o 161 da matriz não descrevem exatamente o mesmo texto.

**Problema 1, real: o terceiro "23" está errado de rótulo.** `matriz-relacoes.md` §4 traz, em linhas consecutivas:

```
| Relações de registros não habilitados | 23 |
| Relações de corpus de apoio          | 23 |
```

Medido: a primeira é 23 (correta, e coincide com a Fase 3A). A segunda é 23 **porque conta todo registro de tipo `tradicao-corpus` ou `escola-corrente`, habilitado ou não**. Mas "corpus de apoio" é, no vocabulário que o próprio projeto fixou, um **papel de registro habilitado**: `gerar-matrizes.mjs` define `papel = !council ? 'não habilitado' : corpus ? 'corpus de apoio' : 'voz'`, e `matriz-pensadores.md` §3 publica "Corpus de apoio habilitado | **1**" — `tradicoes-budistas`, com **11** relações. Na própria §2 de `matriz-relacoes.md`, `tradicoes-cristas`, `estoicismo`, `tradicoes-humanistas`, `tradicoes-religiosas`, `tradicoes-contemplativas` e `bhagavad-gita` aparecem rotulados **"não habilitado"**, não "corpus de apoio". A Fase 3A é explícita em sentido contrário ao da matriz: `A1_Auditoria_Acervo.md` l. 66 — *"34 relações que hoje não fundamentam perspectiva (**23** de registros não habilitados + **11** do corpus de apoio)"*. Medi a interseção: os dois conjuntos de 23 **compartilham 12 relações** e a união é **34**. Um leitor que some as duas linhas obtém 46 e erra por 12.

**Problema 2: o quarto "23".** `matriz-relacoes.md` §1 publica "F1 | 23", que é a mesma decisão de `tipoRelacao: direta` (23) — ver OBJ-04. E o próprio `check_integridade.py` reporta, por coincidência, `TOTAL: 23` problemas. Há quatro "23" independentes nas matrizes mais um na saída do script; três são medições distintas e corretas, um é duplicata de outra medição e um está mal rotulado. Um relatório que destaca a coincidência de dois 23 sem mapear os outros três passa a impressão de ter auditado a colisão de números quando auditou uma parte dela.

**(c) Fonte reaberta.** `src/data/thinker-virtues.json`, `src/data/thinkers.json`, `src/data/curadoria/classificacao.json`, `src/data/curadoria/evidencias.json` (medições em `rt_counts.py`); `gerar-matrizes.mjs` lido linha a linha; `fase3a-relatorios/A1_Auditoria_Acervo.md` l. 64, 66, 287, 351, 429; `matriz-pensadores.md` §3; `matriz-relacoes.md` §2 e §4.

**(d) Força da objeção.** **Não refuta** o achado 8: as duas coincidências são genuínas e medidas. **Refuta** a linha "Relações de corpus de apoio | 23" de `matriz-relacoes.md` §4, que contradiz a definição do próprio projeto, a sua própria §2 e a auditoria da Fase 3A.

**(e) Redação alternativa proposta.**
> FATO DOCUMENTADO. Os dois números coincidentes com a Fase 3A — 23 relações com justificativa genérica e 15 registros não habilitados — foram remedidos direto do dado e conferem (23 e 15). A coincidência é real: medem a mesma propriedade de dados que não mudaram desde 25/11. **Erro a corrigir:** a linha "Relações de corpus de apoio | 23" de `matriz-relacoes.md` §4 usa "corpus de apoio" num sentido que contradiz `matriz-pensadores.md` §3 ("Corpus de apoio habilitado: 1", com 11 relações), a coluna "Papel" da própria §2 e a Fase 3A (`A1` l. 66: 23 não habilitados **+ 11** corpus de apoio = 34). Medido: os dois conjuntos de 23 têm 12 relações em comum e união de 34. Separar as linhas em "relações de registros de tipo corpus ou escola, habilitados ou não | 23" e "relações do corpus de apoio habilitado (`tradicoes-budistas`) | 11", e registrar a união 34. Registrar também que "F1 | 23" e `tipoRelacao: direta` (23) são a mesma medição (OBJ-04).

**(f) Teste de falsificação sugerido.** Corrigir a linha no gerador e regerar: se "corpus de apoio" passar a 11 e aparecer uma linha de união 34, as três tabelas e a Fase 3A passam a concordar. Teste de proteção: afirmar em teste que "relações de corpus de apoio" nas matrizes é igual a `R.filter(r => council(r.thinkerId) && corpus(r.thinkerId)).length`.

---

## OBJ-12 — Achado 9: o registro descreve o incidente corretamente, mas a conclusão de enquadramento está errada em dois pontos, e falta o que mais importa

**(a) Afirmação contestada e onde está.** Achado 9 e `registro-divergencias.md` §6: *"Duas páginas do site do Prêmio Nobel foram lidas com cabeçalho de navegador para contornar um HTTP 403. A técnica foi proibida dali em diante, e essas duas leituras contam como verificação fraca. Recomenda-se reabri-las manualmente. Registrado aqui porque é uma **divergência entre o que o relatório afirmou ter consultado e o que vale como consulta**."*

**(b) Por que pode estar errada.** Os fatos conferem. O enquadramento tem três problemas.

1. **A última frase é falsa.** O relatório não afirmou ter consultado de um modo e consultado de outro. Ele **declarou a técnica**, duas vezes, por iniciativa própria: `A2_Auditoria_Referencias.md` l. 533, na própria tabela de fontes — *"WebFetch 403; **conteúdo obtido por requisição HTTP direta (curl com cabeçalho de navegador)**"* — e l. 562, na nota de limitações — *"Para nobelprize.org usei requisição HTTP direta após 403 do WebFetch … O revisor humano pode preferir reabrir essas duas páginas manualmente."* Não há divergência entre o afirmado e o feito: há transparência sobre um procedimento que depois foi proibido. Chamar isso de "divergência entre o que o relatório afirmou ter consultado e o que vale como consulta" imputa ao relatório uma falha de declaração que ele não cometeu, e é precisamente o tipo de erro de atribuição que o meu papel existe para apanhar.
2. **Falta o terceiro episódio.** A mesma l. 562 registra: *"uma tentativa análoga (Britannica) foi bloqueada pela política de permissões do ambiente e **não** foi repetida por outros meios."* O registro §6 não a menciona. Se a tentativa da Britannica veio **depois** das duas do Nobel, então "a técnica foi proibida dali em diante" descreve como regra adotada o que foi, em parte, **bloqueio de ambiente**. A ordem dos eventos não está nos relatórios e eu não consegui determiná-la. NÃO CONFIRMADO.
3. **Falta a consequência, que é nenhuma.** O registro recomenda reabrir as páginas sem dizer o que depende delas. Verifiquei: as duas páginas serviram a `PROP-TAG-03` (fatos do Nobel de 1913, Tagore) e `PROP-MOR-02` (Nobel Lecture de 1993, Morrison), e **Tagore e Morrison são candidatos não habilitados**. Reabri os dois registros em `src/data/curadoria/candidatos.json`: nenhum dos dois tem data, edição, ano, tradutor ou qualquer metadado derivado dessas páginas — só `nome`, `origem`, `tipo`, `universos`, `campo`, `contribuicao`, `fonteDoRegistro`, `habilitado: false`, `status: proposta` (e `cuidado`, em Morrison). `A3_Classificacao_Intelectual.md` l. 758 confirma o resultado: as datas de Tagore ficaram **NC**, *"página do Nobel com HTTP 403"*. **Nenhum dado do acervo depende dessas duas leituras.** Isso muda a prioridade do item e deveria estar escrito.

**O que o registro acerta e eu não consegui derrubar.** O site, o número de páginas e o código: `A2` l. 533 nomeia exatamente duas URLs de `nobelprize.org` (`…/literature/1913/tagore/facts/` e `…/literature/1993/morrison/lecture/`) e o 403 do WebFetch. Varri `cabeçalho`, `curl`, `User-Agent` e `requisição HTTP direta` em todos os relatórios e lotes: a única outra leitura por `curl` é SpringerLink (`A2` l. 193), sem menção a cabeçalho. "Duas páginas" está certo. E "a técnica foi proibida dali em diante" tem apoio documental na mesma auditoria: `A5_Revisao_Critica.md` l. 360 define *"'Reaberta' = baixei ou li a página nesta sessão (WebFetch ou `curl` **sem cabeçalho falso**…)"*. O rótulo "verificação fraca" é o que `protocolo-curadoria.md` §5 manda aplicar, e a recomendação de reabertura manual é a do próprio `A2` l. 562.

**(c) Fonte reaberta.** `fase3a-relatorios/A2_Auditoria_Referencias.md` l. 193, 405, 455, 456, 533, 562; `_lotes/A2_Auditoria_Referencias_lote_A2b.md` l. 271; `A5_Revisao_Critica.md` l. 360 e `_lotes/A5_Revisao_Critica_lote_C.md` l. 55; `A3_Classificacao_Intelectual.md` l. 265, 266, 271, 758; `src/data/curadoria/candidatos.json` (registros `rabindranath-tagore` e `toni-morrison` lidos integralmente); `protocolo-curadoria.md` §5.

**(d) Força da objeção.** **Refuta** a última frase do §6 (não houve divergência entre o declarado e o feito). **Pede verificação** quanto à ordem do episódio Britannica. **Enfraquece** a utilidade do registro por omitir que o incidente não tem efeito sobre nenhum dado. A conclusão "verificação fraca" **não foi refutada** e está conforme o protocolo.

**(e) Redação alternativa proposta.**
> **6. Incidente de método registrado**
>
> FATO DOCUMENTADO. Duas páginas de `nobelprize.org` (`…/literature/1913/tagore/facts/` e `…/literature/1993/morrison/lecture/`) devolveram HTTP 403 ao WebFetch e foram obtidas por requisição HTTP direta com cabeçalho de navegador. A auditoria **declarou a técnica por iniciativa própria**, na sua tabela de fontes (`A2` l. 533) e na sua nota de limitações (`A2` l. 562), e ela mesma recomendou a reabertura manual: não houve divergência entre o que o relatório afirmou ter consultado e o que fez. Uma terceira tentativa análoga (Britannica) foi bloqueada pela política de permissões do ambiente e não foi repetida (`A2` l. 562); a ordem dos três episódios não está registrada — **NÃO CONFIRMADO** se a técnica foi abandonada por decisão ou interrompida por bloqueio. A revisão crítica da mesma auditoria já operava sob a regra restritiva (`A5` l. 360: "reaberta" exige `curl` **sem** cabeçalho falso), e o `protocolo-curadoria.md` §5, de 07/12/2026, a formalizou. As duas leituras contam como **verificação fraca** e devem ser reabertas manualmente.
>
> **Consequência no acervo: nenhuma.** As duas páginas sustentaram `PROP-TAG-03` e `PROP-MOR-02`, de Tagore e Morrison, candidatos não habilitados; os seus registros em `candidatos.json` não contêm nenhum metadado derivado dessas leituras, e `A3` l. 758 deixa as datas de Tagore como NÃO CONFIRMADO. O item é de método e de auditabilidade, não de dado: P3.

**(f) Teste de falsificação sugerido.** Recuperar o registro cronológico da sessão de 24/11 (ordem das chamadas de rede) e localizar a tentativa da Britannica em relação às duas do Nobel. Se vier depois, a frase "proibida dali em diante" precisa dizer **quem** proibiu e **quando** — e a resposta documental é: o `protocolo-curadoria.md` §5, de 07/12/2026, duas semanas depois do fato, o que faz da regra uma proibição retroativa, não uma norma vigente no momento do ato. Segundo teste: reabrir as duas páginas manualmente e conferir se o conteúdo obtido com o cabeçalho corresponde ao que o navegador mostra. Se corresponder, "verificação fraca" é rótulo de auditabilidade, não de confiabilidade, e o §6 deve dizê-lo.

---

## OBJ-13 — Defeitos latentes nos geradores das matrizes, que hoje não produzem erro porque o dado é benigno

**(a) Afirmação contestada e onde está.** Três números de `matriz-relacoes.md` apresentados como medidos: §1 "Com evidência registrada | 49" e "Sem nenhuma avaliação | 140"; §3, coluna "Com evidência"; §4, a partição das justificativas.

**(b) Por que podem estar errados.** Não estão errados hoje. Estão errados de construção, e vão passar a estar errados no lote 2.

1. `gerar-matrizes.mjs` calcula "Com evidência registrada" como `EV.length` — o **número de evidências** — e "Sem nenhuma avaliação" como `R.length - EV.length`. O rótulo promete relações. Hoje coincidem porque nenhuma relação tem mais de uma evidência (medido: 49 evidências, **49** relações distintas, 0 relações com mais de uma). Na primeira relação que receber duas evidências, as duas linhas passam a mentir, e a §1 vai relatar mais relações com evidência do que existem.
2. A §3 anuncia *"Vozes convocáveis com relação para cada virtude, e quantas dessas relações já têm evidência"*, mas a coluna "Com evidência" é calculada sobre **todas** as relações da virtude, não só as de vozes convocáveis. Medido: hoje as duas contas coincidem em 48 de 48 virtudes (0 diferenças), porque só Aristóteles, Platão e Sócrates têm evidência e os três são vozes. Quando um registro não habilitado ou de corpus receber evidência — as 11 relações de `tradicoes-budistas` são candidatas próximas —, a coluna passa a divergir do que o cabeçalho promete.
3. A §4 apresenta duas categorias de justificativa, 23 genérica e 161 "Campo de contribuição…", que somam **184**. As outras **5** relações (`TV-V01-daniel-kahneman`, `TV-V03-daniel-kahneman`, `TV-V06-aristoteles`, `TV-V12-aristoteles`, `TV-V18-aristoteles`) têm um terceiro padrão, *"O Documento 04 (seção 3.2) registra esta relação…"*, e não aparecem. A tabela parece uma partição de 189 e não é.

**(c) Fonte reaberta.** `gerar-matrizes.mjs` (blocos "relações" e "pensadores") lido linha a linha; remedição completa em `rt_counts.py`, incluindo a contagem de prefixos de `justification` (150 "Documento 04" + 11 "Documento 03" + 23 "Referência indicada" + 5 "O Documento 04 (seção 3.2)" = 189).

**(d) Força da objeção.** **Pede verificação.** Nenhum número publicado hoje está errado; três estão errados de construção e caem no próximo lote.

**(e) Redação alternativa proposta.** Nas matrizes, nada a mudar hoje além de uma nota: *"Os indicadores 'Com evidência registrada' e 'Sem nenhuma avaliação' contam evidências, não relações; coincidem enquanto nenhuma relação tiver mais de uma evidência (hoje: 49 evidências, 49 relações distintas). A coluna 'Com evidência' da §3 conta todas as relações da virtude, não só as de vozes convocáveis; coincidem enquanto só vozes tiverem evidência. As duas categorias de justificativa da §4 somam 184; as 5 restantes usam um terceiro padrão."* No gerador: trocar `EV.length` por `new Set(EV.map(e => e.relacaoId)).size`, restringir a coluna da §3 a `vozes`, e acrescentar a terceira categoria à §4.

**(f) Teste de falsificação sugerido.** Teste de proteção que afirme `new Set(EV.map(e => e.relacaoId)).size === EV.length` e que a soma das categorias de justificativa seja 189. Enquanto passarem, as matrizes estão seguras; quando falharem, avisam antes de publicar número errado.

---

## OBJ-14 — A árvore auditada não é a ponta de produção, e `main` local está atrasada

**(a) Afirmação contestada e onde está.** Pressuposto transversal: as matrizes e o achado 1 descrevem "o acervo em produção"; `registro-correcoes.md` registra COR-05 a COR-10 como "aplicada, PR #8" e "aplicada, PR #9".

**(b) Por que pode estar errada.** HEAD do worktree auditado é `429db6b` (Merge PR #9). `origin/main` é `7847b60`, **um commit à frente**. E o ramo `main` **local** está parado em `1637ed6` (Merge PR #7): quem conferir o estado por `git log main` vai ler um repositório sem as PRs #8 e #9 e concluir, erradamente, que COR-05 a COR-10 não foram aplicadas.

Verifiquei o impacto do commit extra: `7847b60` ("feat(visual): adiciona SVGs 2x das dimensoes") toca `docs/art-direction/`, `public/images/dimensoes/`, `src/components/simbolos.tsx`, `src/features/history/HistoryPages.tsx` e `src/features/home/HomePage.tsx`. **Não toca `src/data/` nem `docs/governanca/`.** Logo todas as medições de dado valem para produção. Mas a afirmação sobre código de produção (por exemplo, rótulos de interface) não foi feita sobre a ponta.

**(c) Fonte reaberta.** `git log origin/main`, `git log main`, `git log --oneline -3`, `git show --stat 7847b60`, `git branch -a --contains` para `1943078` e `49d4c51`, `git status --short`.

**(d) Força da objeção.** **Pede verificação**, e é fácil de resolver. Não altera nenhum número.

**(e) Redação alternativa proposta.** Acrescentar ao cabeçalho das quatro matrizes: *"Base: `429db6b` (= `origin/main~1`). `origin/main` está em `7847b60`, que acrescenta SVGs e ajustes de componentes e não altera `src/data/` nem `docs/governanca/`: as medições de dado valem para a ponta de produção. O ramo `main` local está em `1637ed6` (PR #7) e não deve ser usado para conferir o estado."*

**(f) Teste de falsificação sugerido.** `git diff 429db6b origin/main -- src/data docs/governanca` deve sair vazio. Se não sair, as matrizes mediram outro acervo e precisam ser regeradas sobre `origin/main`.

---

## OBJ-15 — O relatório executivo da Fase 3A, citado como evidência de COR-01, traz a impressão digital invertida

**(a) Afirmação contestada e onde está.** `registro-correcoes.md` COR-01, que cita como evidência "Auditoria da Fase 3A, achado P0-1".

**(b) Por que pode estar errada.** `RELATORIO_EXECUTIVO_FASE_3A.md` l. 165 instrui: *"DH-T-05 … Corrigir na Fase 3B; **aceitar nova impressão digital `aa9d6a08`**"*. Mas `tests/unit/curadoria-conselho.test.ts` l. 60 registra o contrário: `expect(impressao(thinkerVirtues)).toBe('83f09135'); // era 'aa9d6a08': DH-T-05 trocou só o texto de 11 justificativas`. Isto é, `aa9d6a08` era a impressão **anterior** e `83f09135` é a nova. O relatório da Fase 3A inverteu as duas. Quem seguisse a instrução literal teria regravado o snapshot para o valor antigo — exatamente o que o protocolo §10 proíbe. A implementação não seguiu a instrução, e por isso o erro não teve consequência.

**(c) Fonte reaberta.** `fase3a-relatorios/RELATORIO_EXECUTIVO_FASE_3A.md` l. 165; `tests/unit/curadoria-conselho.test.ts` l. 60.

**(d) Força da objeção.** **Pede verificação.** Não afeta nenhum dos nove achados; afeta a confiabilidade de uma fonte que vários deles citam, e merece errata.

**(e) Redação alternativa proposta.** Linha em `registro-divergencias.md` §5 ou em `decisoes-pendentes.md`: *"Errata na fonte: `RELATORIO_EXECUTIVO_FASE_3A.md` l. 165 dá `aa9d6a08` como a nova impressão de `thinker-virtues.json` após DH-T-05; `aa9d6a08` é a impressão anterior e `83f09135` a nova, conforme `tests/unit/curadoria-conselho.test.ts` l. 60. A implementação usou o valor correto."*

**(f) Teste de falsificação sugerido.** `git show 1943078 -- tests/unit/curadoria-conselho.test.ts` e conferir qual valor entrou. Se `83f09135`, a errata procede.

---

# O que tentei contestar e não consegui

Esta seção é o resultado mais útil deste trabalho. Em cada caso digo **não refutado**, nunca "confirmado", e digo com que método tentei.

### Achado 1 — Integridade referencial limpa
**Não refutei a conclusão. Refutei a sua base declarada.** Tentei de quatro maneiras e nenhuma produziu uma chave estrangeira pendente.

- Varredura genérica própria (`rt_scan.py`): percorri as **20** árvores JSON de `src/data` e `src/data/curadoria` inteiras, nó por nó, e conferi **toda** string com forma de ID de virtude, obra, relação, dimensão, família ou exercício contra o conjunto real de IDs daquele namespace. Resultado: **0 pendências**.
- Checagem explícita das chaves que o script da Frente A **não** toca (`rt_fk.py`): `council-cases.exerciseId` (único valor `EX-CASE02`, existe), `tradicoes.obras` (`corpus-bhagavad-gita` → W11, existe), `tradicoes.parteDe` (→ `tradicao-hinduismo`, existe), `tradicoes.corpora` (→ `corpus-bhagavad-gita`, existe), `candidatos.doc12Id` (8 valores PENS-027 a PENS-034, todos em `doc12.json`), `referencias-base.registro` e `vinculos.registro` (nulos em todos os registros), `virtue-emblems` (0 chaves que não sejam virtude). Resultado: **0 problemas novos**.
- Duplicidade de ID em 16 listas e de par (`thinkerId`, `virtueId`) em `thinker-virtues.json`: **0**.
- Triagem dos 23 alertas do script da Frente A contra os tipos reais: todos falsos positivos, por `VirtueDistinction.b: string | null` (`src/domain/types.ts` l. 148), `Vinculo.alvo: string` (`src/domain/curadoria.ts` l. 206) e `ReferenciaBase.workId` que nunca é ID de obra.

`gita-capitulos.json` não tem nenhuma chave estrangeira (só `numero` e `titulo`): o script o carrega e não o verifica, mas não há o que verificar, logo não é "limpo falso". O que consegui foi reduzir a força do achado: a conclusão sobrevive, o instrumento citado não (OBJ-01), a regra de coerência evidência–relação tem 1 caso fora (OBJ-01b), um campo chamado `workId` não é `workId` em 12 de 12 registros (OBJ-02), e os campos mínimos do protocolo §4 faltam em 49 de 49 evidências (OBJ-03).

### Achado 2 — Não existe DEC-CUR-01
**Não refutado, e agora muito melhor sustentado do que estava.** Tentei cinco métodos, todos negativos: grep na árvore inteira sem exclusões de diretório além de `node_modules` e `.git` (inclui `.github/`, `supabase/`, `public/`, `dist/`, `README.md`); grafias variantes (`DEC-CUR 1`, `DEC-CUR1`, `DEC-CUR-1`, `DEC-CUR-001`); **toda a história Git** (67 revisões, todos os ramos, `git log --all -p`), com `--diff-filter=D` para arquivos apagados, mais `git stash list` e `git notes list`; os seis outros clones e pastas do projeto no mesmo computador; e os relatórios da Fase 3A. As 3 únicas ocorrências de `DEC-CUR-01` no repositório são o texto de PEN-N-02 falando da sua ausência. Falta de fonte não é fonte contrária, e por isso não escrevo "nunca existiu": escrevo que não existe no repositório, em nenhuma revisão, nem nas cópias locais. **Limite declarado:** descrições de PR, *issues* e comentários no GitHub não estão no repositório e não foram verificados.

### Achado 3 — DH-T-05 e DH-T-12 em produção sem DEC-CUR
**Núcleo não refutado.** Confirmei por Git que ambas estão em `origin/main` (merges `02915f6` e `680d44a`) e por leitura integral de `historico-decisoes.md`, mais `git log -p` sobre esse arquivo, que não há DEC-CUR para nenhuma das duas em nenhuma versão, e que o histórico de revisão não tem entrada para as PRs #4 e #5 embora tenha para #6 a #9. Também reabri a fonte de COR-01 e ela se sustenta: a linha 130 do Documento 03 é o cabeçalho `## 2.5. Tradições budistas`, as oito qualidades estão nas linhas 136–143, e "aperfeiçoamento" não ocorre no Documento 04. Tentei derrubar a premissa "única P0" e só consegui um ajuste de precisão (3 itens P0 sobre 1 problema); tentei derrubar a citação do critério 14 e ela está verbatim. O que consegui foi: marcar a violação do critério 14 como inferência e não leitura, e apanhar um erro factual na evidência de PEN-N-01 (DH-T-05 não está em ADR-CUR-04).

### Achado 4 — W03 em 10 relações e em nenhuma evidência
**Não refutado; medido duas vezes e confirmado.** 10 relações citam W03, 0 evidências a citam por `obraId`, e a string `W03`, `Protágoras` ou `Protagoras` não ocorre em nenhum campo de `evidencias.json`. Tentei achar W03 escondida em `obraDescricao` e não está: os três valores usados são "Platão, Apologia de Sócrates", "Platão, Mênon" e "Platão, O Banquete". O achado é verdadeiro e, como argumento em OBJ-07, mais forte do que está escrito — o que consegui foi mostrar que ele diz menos do que podia (o lote preteriu Protágoras dez vezes de dez, tendo-a disponível) e mais do que podia (nenhuma relação depende só dela).

### Achado 5 — 57 das 189 relações sem obra ligada
**Número não refutado.** Medi 57 de forma independente e cheguei ao mesmo valor; e `inventario-evidencias.md` EV-31, de 23/11, dá 132 com obra, que fecha em 57 por subtração — terceira medição independente, feita por outra pessoa, em outra data, com o mesmo resultado. Tentei achar erro de denominador e não há: 189 é o total correto e `workIds` está presente e é lista em 189 de 189. O que consegui foi mostrar que a causa não é a que o rótulo "lacuna documental" sugere (OBJ-08).

### Achado 6 — 19 das 21 obras sem evidência
**Número não refutado.** 21 obras, 19 sem nenhuma evidência, as duas com evidência são W01 e W02. A lista de 19 que medi é idêntica, obra por obra, à publicada. O que consegui foi mostrar que 18 dos 19 são de autores cujo lote não começou e que dentro do escopo revisado o número é 1 em 3 (OBJ-09).

### Achado 7 — Documentos 10 e 11 como "não localizado"
**Citação não refutada: é literal.** Li o `inventario-evidencias.md` §5 por extenso e as duas linhas estão lá com esse texto exato. Tentei achar os Documentos 10 e 11 em outro lugar — toda a árvore, com cinco padrões de grafia, e a listagem completa de `docs/` e `docs/governanca/documentos/` — e não existem, nem como referência. O que consegui foi mostrar que a coluna "Onde é citada" diz "Nenhuma referência encontrada" para esses dois e referências precisas para os Documentos 05 e 09, que o Documento 01 §10 planejou sete documentos seguintes correspondentes aos 02 a 08, e que a `matriz-rastreabilidade.md` já os trata como "não criados" — isto é, que são um salto de numeração e não um par de documentos perdidos (OBJ-10).

### Achado 8 — Os números 23 e 15 coincidem com a Fase 3A
**Não refutado: a coincidência é real e os dois números foram medidos, não copiados.** Remedi ambos direto do dado (23 relações com justificativa genérica; 15 registros com `council: false`) e localizei a origem de cada um na Fase 3A (`A1` l. 351 e l. 429 para o 23; `A1` l. 287 para o 15). Os dados que os produzem não mudaram desde 25/11 — `thinkers.json` e `thinker-virtues.json` estão com mtime 2026-11-25 e o único arquivo de dados alterado desde então é `evidencias.json` —, o que torna a coincidência esperada em vez de suspeita. Tentei mostrar cópia e não consegui. O que consegui foi encontrar, ao lado, um terceiro 23 mal rotulado que contradiz a Fase 3A e as outras matrizes (OBJ-11) e um quarto que é duplicata de outra medição (OBJ-04).

### Achado 9 — Incidente do cabeçalho de navegador
**A descrição do fato e a conclusão "verificação fraca" não foram refutadas.** Reabri `A2` l. 533 e l. 562 e os `_lotes` correspondentes: site, número de páginas (duas URLs nomeadas), 403 do WebFetch e técnica conferem. Varri `cabeçalho`, `curl`, `User-Agent` e `requisição HTTP direta` em todos os relatórios e lotes para ver se a técnica havia sido usada em mais lugares, e a única outra leitura por `curl` (SpringerLink) não menciona cabeçalho: "duas páginas" resiste. Tentei derrubar "a técnica foi proibida dali em diante" e encontrei apoio na mesma auditoria (`A5` l. 360 declara `curl` **sem** cabeçalho falso como condição de "reaberta"). Tentei derrubar "verificação fraca" como rótulo errado e ele é exatamente o que o `protocolo-curadoria.md` §5 prescreve. O que consegui foi: refutar a frase de enquadramento (não houve divergência entre o declarado e o feito — a auditoria declarou a técnica ela mesma, duas vezes); mostrar que falta o terceiro episódio (Britannica) e que, sem a ordem dos eventos, "proibida" versus "bloqueada pelo ambiente" é NÃO CONFIRMADO; e mostrar que nenhum dado do acervo depende dessas duas leituras, porque Tagore e Morrison são candidatos sem nenhum metadado derivado delas (OBJ-12).

---

## Declaração de conformidade

- Trabalho **somente de leitura**. Nenhum arquivo do repositório foi criado, alterado ou removido. `git status --short` ao início e ao fim da sessão devolve exatamente as mesmas duas linhas (`?? .claude/` e `?? docs/governanca/curadoria/evolucao/`, ambas pré-existentes).
- Não executei `gerar-matrizes.mjs`, que **escreve** dentro do repositório.
- Não executei nenhum teste, e portanto nenhum snapshot foi regravado. `check_integridade.py` só lê e imprime; executei-o duas vezes, com a saída redirecionada para fora do repositório.
- Nenhum dado, status, nível, ID, snapshot ou schema foi alterado. Nenhum commit, push, PR, merge ou deploy.
- Todos os arquivos intermediários estão em `<diretório de trabalho da contestação, fora do repositório>\`.
