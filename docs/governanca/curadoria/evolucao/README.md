# Sistema de evolução da curadoria do Conselho de Sabedoria

| Campo | Valor |
|---|---|
| Versão | 1.0 |
| Data | 2026-12-07 |
| Finalidade | Explicar como a curadoria do Conselho evolui: quem faz o quê, com que regras, e onde cada coisa é registrada. |

O Conselho de Sabedoria não é uma lista de nomes célebres nem um mecanismo de produzir respostas que pareçam sábias. É uma biblioteca de perspectivas, em que cada voz tem contexto, cada relação tem fundamento, cada fonte tem procedência e cada divergência pode ser examinada.

Este diretório existe para que a evolução dessa biblioteca seja **cumulativa, documentada e reversível**. As propostas e revisões registram e acompanham o trabalho; alterações no acervo só ocorrem quando uma etapa ou decisão as autoriza explicitamente. Na Fase 5, F5.4 aplicou apenas declarações documentais em `limites` de evidências do lote 1 (COR-27), sem mudar relações, níveis, status ou seleção.

## Princípio

**Preservar, verificar, corrigir e evoluir.** Nesta ordem.

Não reconstruir o acervo. Não substituir o trabalho anterior por uma interpretação nova só porque ela parece mais elegante. Não simplificar o acervo para facilitar a implementação. Ausência de informação não é informação falsa, e hipótese não é fato.

## Os oito agentes

As definições estão em `.claude/agents/`. Cada um tem domínio, limites e entregável próprios.

| Agente | Domínio | Não faz |
|---|---|---|
| `curation-director` | coordena lotes, consolida resultados, mantém a fila de decisões | não decide questão controversa, não aprova relação |
| `historical-scholar` | identidade histórica, datação, autoria, transmissão | não altera classificação, não resolve questão de fé |
| `virtue-ethics-scholar` | correspondência entre conceito do autor e virtude do catálogo | não cria nem renomeia virtude |
| `bibliographic-researcher` | obra, edição, tradução, mediação editorial, localização | não inventa paginação, não remove referência |
| `comparative-traditions-scholar` | tradições, escolas, linhagens, corpora | não homogeneíza tradição, não funde recortes |
| `relationship-auditor` | revisão das 189 relações, lote por lote | não muda status, não valida relação |
| `diversity-auditor` | composição do acervo, lacunas, candidatos | não habilita ninguém, não reclassifica universo |
| `curation-red-team` | contesta as conclusões dos demais | não transforma dúvida em veredicto |

Nenhum agente aprova relação, habilita candidato ou altera a seleção. Isso é decisão humana.

## As regras

`protocolo-curadoria.md` é obrigatório e vale para todos. Ele define, entre outras coisas:

- as **cinco escalas que não se confundem**: P1–P4 do Documento 04; a posição do autor na lista da virtude; F1–F4 do Documento 14; a prioridade de trabalho; e o estado da relação;
- que **`em_revisao` não valida relação nenhuma**;
- que **sem trecho conferido o teto é F2**, e que **F4 só quando a conferência contradisser a relação**, sempre como decisão humana, porque F4 altera a seleção;
- que **fonte inacessível não é fonte inexistente**, e que bloqueio não se contorna com cabeçalho falso;
- que toda afirmação relevante leva rótulo epistemológico;
- que **não há tipo para divindade** entre os cinco tipos de participação do acervo, e que criar um é decisão humana com impacto em schema, interface, seleção e testes.

## Onde cada coisa fica

| Arquivo | O que guarda | Como é mantido |
|---|---|---|
| `protocolo-curadoria.md` | regras permanentes | à mão, com versão |
| `matriz-pensadores.md` | registros, candidatos, papéis, andamento | **gerado dos dados** |
| `matriz-tradicoes.md` | recortes, vínculos, pontos em aberto | **gerado dos dados** |
| `matriz-relacoes.md` | andamento da revisão das 189 | **gerado dos dados** |
| `matriz-fontes.md` | obras, referências, edições, lacunas | **gerado dos dados** |
| `registro-correcoes.md` | o que já foi corrigido, com valor anterior | à mão, nunca apagando linha |
| `registro-divergencias.md` | divergências não resolvidas, com as duas posições | à mão |
| `decisoes-pendentes.md` | fila de decisões humanas, com alternativas | à mão |
| `politica-figuras-fundadoras-e-de-culto.md` | critério para fundadores e objetos de culto | à mão — **minuta, não vigente** |
| `pareceres/fase-4/` | os cinco pareceres da Fase 4, cópia preservada | **subsídio, não decisão** |
| `fase-5/` | entregas da deliberação metodológica | à mão — propostas; **F5.2 aprovada e vigente** no protocolo §4.1 e §4.2, F5.1 em deliberação |
| `relatorio-evolucao.md` | diagnóstico consolidado de cada rodada | à mão, por rodada |

As quatro matrizes são geradas por `scratchpad/fase4/gerar-matrizes.mjs` e **não devem ser editadas à mão**: edição manual produz número que não corresponde aos dados. Movê-las para o mecanismo de relatórios do projeto, como já acontece com `../inventario-relacoes-v1.md`, é a próxima melhoria recomendada.

O inventário relação por relação **não é duplicado aqui**: ele vive em `../inventario-relacoes-v1.md`, gerado por `tests/unit/relatorios-curadoria.test.ts`.

## O que fica fora deste diretório

- Decisões formais: `../../decisoes/historico-decisoes.md`.
- Decisões arquiteturais: `../../decisoes/ADR-CUR-*.md`.
- Documentos oficiais: `docs/DOCUMENTO-*`.
- Relatórios da auditoria da Fase 3A: fora do repositório, em `Desktop\Nova Acropole\fase3a-relatorios\`.

## Como uma rodada funciona

1. **Inspeção.** Confirmar o estado real do repositório. Nenhum prompt substitui os arquivos; divergência entre o que um prompt afirma e o que o repositório mostra é relatada, não contornada.
2. **Distribuição.** O `curation-director` divide em lotes de escopo fechado.
3. **Pesquisa.** Os especialistas trabalham com fonte aberta e localização conferida.
4. **Contestação.** O `curation-red-team` tenta derrubar as conclusões antes de qualquer recomendação.
5. **Consolidação.** Resultados, divergências preservadas e fila de decisões.
6. **Decisão humana.** O responsável pelo produto aprova, ajusta ou recusa, item por item ou por tabela de lote.
7. **Implementação.** Só do que foi aprovado, com testes, e com autorização separada para commit, push, PR, merge e publicação.

## Limites de autonomia

Autorização para pesquisar não é autorização para alterar dados.

Nenhum agente altera pesos, snapshots, IDs, relações, status, flags `council`, schema, persistência, gate de crise, regras de segurança ou o comportamento da seleção. Evidência curatorial não é mecanismo para mudar a seleção por via indireta.

Commit, push, PR, merge e deploy exigem autorização explícita, pedida a cada operação.
