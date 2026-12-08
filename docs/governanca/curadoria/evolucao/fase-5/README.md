# Fase 5 — Deliberação metodológica

| Campo | Valor |
|---|---|
| Aberta em | 2026-12-07 |
| Origem | Parecer consolidado da Fase 4 |
| Regra da fase | As propostas e revisões documentais não autorizam mudanças no acervo por si. F5.4 aplicou, com autorização explícita do responsável em 2026-12-08, somente as declarações de `limites` do lote 1 (ver incidente registrado em `registro-correcoes.md` §8); nenhuma relação, nível, status ou seleção foi alterada. |
| Natureza dos documentos | Propostas para deliberação. Entram no `protocolo-curadoria.md` só por decisão do responsável pelo produto — **F5.2 já entrou**, em 2026-12-07; F5.1 continua em deliberação. |

Os lotes de 140 relações não começam antes de F5.1 estar decidida.

## Entregas

| Item | Documento | Estado |
|---|---|---|
| F5.1 | [`proposta-regua-f1-f4.md`](proposta-regua-f1-f4.md) — harmonização do Documento 14 §9.1 com o protocolo §3, com procedimento de três perguntas e saldo medido | **contestada em 2026-12-08** (§8 do documento, seis citações e dois casos de fronteira reabertos na fonte, nenhuma refutada); aguardando a decisão entre as opções A/B/C de §6 |
| F5.2 | [`politica-passagens-compartilhadas-e-testemunhos.md`](politica-passagens-compartilhadas-e-testemunhos.md) — regra de cinco pontos redigida, faixas por distância medida, e a separação entre o que a escala mede e o que é declarado | **aprovada em 2026-12-07 e vigente** no protocolo §4.1 e §4.2 (COR-24 a COR-26). Fecha PEN-N-10 e PEN-N-11 |
| F5.3 | revisão cruzada dos pareceres C1, C2 e D por agente independente (protocolo §8) | **contestação concluída em 2026-12-07**; objeções e limites em [relatório F5.3](F5.3_revisao-cruzada-C1-C2-D.md) e divergências abertas DIV-38 a DIV-48 em `registro-divergencias.md` §8; nenhuma decisão ou alteração de dados |
| F5.4 | pendências documentais do lote 1 | **concluída em 2026-12-08**; declarações de passagem aplicadas aos 18 pares/27 evidências em [relatório F5.4](F5.4_declaracoes-passagens-lote1.md), com histórico COR-27; somente `limites` alterado |
| F5.5 | planejamento do lote 2 | **plano preparado em 2026-12-08** em [F5.5](F5.5_planejamento-lote2.md); execução do lote bloqueada até conclusão formal de F5.1/PEN-N-07 |
| F5.6 | execução do lote 2 | não iniciada |

## Ferramentas desta fase

| Script | O que mede | Uso |
|---|---|---|
| [`medir-passagens.mjs`](medir-passagens.mjs) | distância em caracteres entre trechos de evidências que citam a mesma obra; faixas, pares com dois F1, pares com prioridade 1 nas duas relações | `node medir-passagens.mjs <repo> <dir-fontes>` |

As fontes do lote 1 (Internet Classics Archive) **não estão no repositório**. O script sai com código 2 e lista os arquivos esperados quando não as encontra.

## O que esta fase não faz

Fora da correção documental autorizada em F5.4 (COR-27), esta fase não altera evidências, relações, status, níveis, prioridades, pesos, critérios de seleção, schema ou snapshots. Não habilita candidato, não cadastra nome novo e não abre PR.

F5.2 aprovou regras prospectivas, sem alterar dados naquele momento. F5.4 depois aplicou a declaração documental aos 18 pares compartilhados do lote 1. Sete das 14 evidências que não tinham `limites` receberam o campo por participarem desses pares; as outras sete não participam de passagem compartilhada e continuam sem o campo, que é opcional fora desse requisito.
