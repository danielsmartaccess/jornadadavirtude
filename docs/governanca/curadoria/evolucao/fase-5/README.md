# Fase 5 — Deliberação metodológica

| Campo | Valor |
|---|---|
| Aberta em | 2026-12-07 |
| Origem | Parecer consolidado da Fase 4 |
| Regra da fase | **Nenhum dado do acervo é alterado.** Nada em `src/data/` foi tocado por nenhuma das entregas abaixo. |
| Natureza dos documentos | Propostas para deliberação. Entram no `protocolo-curadoria.md` só por decisão do responsável pelo produto — **F5.2 já entrou**, em 2026-12-07; F5.1 continua em deliberação. |

Os lotes de 140 relações não começam antes de F5.1 estar decidida.

## Entregas

| Item | Documento | Estado |
|---|---|---|
| F5.1 | [`proposta-regua-f1-f4.md`](proposta-regua-f1-f4.md) — harmonização do Documento 14 §9.1 com o protocolo §3, com procedimento de três perguntas e saldo medido | proposta, aguardando deliberação |
| F5.2 | [`politica-passagens-compartilhadas-e-testemunhos.md`](politica-passagens-compartilhadas-e-testemunhos.md) — regra de cinco pontos redigida, faixas por distância medida, e a separação entre o que a escala mede e o que é declarado | **aprovada em 2026-12-07 e vigente** no protocolo §4.1 e §4.2 (COR-24 a COR-26). Fecha PEN-N-10 e PEN-N-11 |
| F5.3 | revisão cruzada dos pareceres C1, C2 e D por agente independente (protocolo §8) | não iniciada |
| F5.4 | pendências documentais do lote 1 | não iniciada |
| F5.5 | planejamento do lote 2 | não iniciada |
| F5.6 | execução do lote 2 | não iniciada |

## Ferramentas desta fase

| Script | O que mede | Uso |
|---|---|---|
| [`medir-passagens.mjs`](medir-passagens.mjs) | distância em caracteres entre trechos de evidências que citam a mesma obra; faixas, pares com dois F1, pares com prioridade 1 nas duas relações | `node medir-passagens.mjs <repo> <dir-fontes>` |

As fontes do lote 1 (Internet Classics Archive) **não estão no repositório**. O script sai com código 2 e lista os arquivos esperados quando não as encontra.

## O que esta fase não faz

Não altera evidência, relação, status, nível, prioridade, peso, critério de seleção, schema ou snapshot. Não habilita candidato. Não cadastra nome novo. Não abre PR.

Isso vale também para o que já foi aprovado: a vigência de §4.1 e §4.2 é regra para a curadoria daqui em diante, e **não** foi aplicada retroativamente aos dados. As 18 ocorrências de passagem compartilhada do lote 1 continuam como estavam, e as 14 evidências sem campo `limites` continuam sem ele — correção é trabalho de F5.4.
