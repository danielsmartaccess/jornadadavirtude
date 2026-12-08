# Pareceres da Fase 4 — índice

| Campo | Valor |
|---|---|
| Versão | 1.0 |
| Data | 2026-12-07 |
| Finalidade | Preservar, no repositório, os cinco pareceres produzidos na Fase 4, e tornar rastreável o que cada um afirma, com que escopo e com que limites. |
| Decisão que criou esta pasta | Responsável pelo produto, 2026-12-07: os pareceres são lastro documental da fase e não devem ficar em diretório temporário. |

## Status documental — leia antes de usar qualquer número daqui

**Estes cinco arquivos são subsídios para análise e deliberação. Não são normas vigentes, não são decisões aprovadas e não são relatórios oficiais do projeto.**

Em particular:

- **Parecer não é decisão.** Nenhuma conclusão destes arquivos vale como decisão do projeto até ser deliberada pelo responsável pelo produto e registrada em `historico-decisoes.md` ou no ADR correspondente.
- **Parecer não é evidência conferida.** Onde um parecer propõe nível F1–F4, é proposta. A escala só é preenchida por revisão individual, e `em_revisao` numa evidência não valida a relação.
- **C1, C2 e D passaram por contestação independente em F5.3.** A contestação original desta fase (`RT_contestacao_frente_a.md`) incidiu sobre a **Frente A**. A revisão de C1, C2 e D está em `../../fase-5/F5.3_revisao-cruzada-C1-C2-D.md`, com as divergências abertas DIV-38 a DIV-48 em `../../registro-divergencias.md` §8. Isso cumpre a revisão cruzada do protocolo §8; não aprova os pareceres nem resolve as decisões humanas. O parecer B não integrou F5.3.
- **Divergências foram preservadas, não harmonizadas.** A contestação está publicada como documento independente, com o texto que contesta intacto ao lado dela. Onde as conclusões se opõem, as duas ficam legíveis. Não foi feita nenhuma edição para fazê-las concordar.

## Os cinco pareceres

| Arquivo | Frente | Escopo | Objetivo | Origem |
|---|---|---|---|---|
| `B_revisao_independente_lote1.md` | B | as 49 evidências do lote 1 (Aristóteles, Platão, Sócrates) e diagnóstico das 140 relações restantes | verificar, trecho por trecho, se cada citação existe onde se diz que está, e se o nível atribuído se sustenta | agente `relationship-auditor`, execução de 2026-12-07 |
| `C1_buda_krishna_jesus.md` | C | Buda, Krishna e Jesus de Nazaré | avaliar natureza ontológica, corpus, classificação possível e riscos de cada um | agentes `historical-scholar` e `comparative-traditions-scholar` |
| `C2_ganesha_shiva_rampa.md` | C | Ganesha, Shiva e Lobsang Rampa | o mesmo, para os três nomes restantes | agentes `historical-scholar` e `comparative-traditions-scholar` |
| `D_diversidade.md` | D | composição do acervo: universos, tipos, gênero, origem, período, tradições, cobertura das 48 virtudes | medir a distribuição, avaliar os 28 candidatos existentes e nomear lacunas | agente `diversity-auditor` |
| `RT_contestacao_frente_a.md` | contestação | os nove achados da Frente A | tentar falsificar os achados, não revisar a forma | agente `curation-red-team` |

## Relação com a fila de pendências

Cada parecer alimentou itens de `../../decisoes-pendentes.md`. A tabela diz **de onde vem** cada item, não que o item esteja decidido.

| Parecer | Pendências que originou | Correções que originou |
|---|---|---|
| B | PEN-N-07 (critério de F1), PEN-N-08 (defeitos do lote 1), PEN-N-09 (gate de localização), PEN-N-10 (testemunho único), PEN-N-11 (passagem compartilhada), PEN-N-14 (paginação canônica), PEN-N-15-A (quantos lotes faltam) | COR-17 |
| C1 e C2 | PEN-N-12 (política de figuras de culto), PEN-N-13 (os seis nomes), PEN-N-15-B (escopo de `tradicao-hinduismo`) | minuta `../../politica-figuras-fundadoras-e-de-culto.md` |
| D | PEN-N-16 (tipos e universo sem habilitado), PEN-N-17 (tradição judaica e vínculos vazios), PEN-N-18 (dez nomes novos), PEN-N-19 (catálogo sem "Cuidado") | — |
| RT | PEN-N-20 (escalas colapsadas), PEN-N-21 (obra da evidência fora do `workIds`), PEN-N-22 (campos mínimos ausentes), PEN-N-23 (erratas e estado de Git), PEN-N-24 (F4 de `EV-V40-aristoteles`) | COR-11 a COR-16, COR-18, COR-19 |

Resolvidos até 2026-12-07: PEN-N-07 (COR-18), PEN-N-20 (COR-19), PEN-N-12 (minuta, aguardando deliberação) e PEN-N-08 **em parte** (COR-17). Os demais seguem abertos.

## O que a contestação derrubou, e o que não

Registrado aqui para que ninguém leia a Frente A sem este contrapeso. O detalhe está em `../../registro-correcoes.md` §4 e `../../registro-divergencias.md` §7.

**Derrubou:** o instrumento da Frente A (`check_integridade.py` aborta e seus 23 avisos são todos falsos positivos); 12 valores `undefined` publicados em `matriz-fontes.md`; duas linhas de `matriz-relacoes.md` que pareciam somáveis e não eram, com interseção de 12 e união de 34; uma tabela que parecia partição de 189 e somava 184; a afirmação de que `DH-T-05` constava do ADR-CUR-04, que ocorre zero vezes nele; e o enquadramento do incidente de método, que acusava ocultação onde houve declaração espontânea.

**Enfraqueceu, por medição mais precisa:** os achados sobre as 57 relações sem obra, as 19 obras sem evidência e os Documentos 10 e 11 — este último é salto de numeração, não documento perdido.

**Fortaleceu um:** o achado sobre W03 (Protágoras) dizia menos do que a fonte sustenta.

**Não derrubou:** a integridade referencial, que resistiu a quatro métodos independentes; e a inexistência de DEC-CUR-01, que resistiu a cinco, incluindo `git log --all -p` sobre 67 revisões — com o limite declarado de que descrições de PR e issues no GitHub não foram verificadas.

## Rastreabilidade

Os arquivos foram copiados **sem reescrita, resumo ou correção do conteúdo**. A única alteração foi a redação de caminhos locais de sistema de arquivos, que não devem constar de um repositório público. Nenhuma linha de análise, número, citação ou conclusão foi modificada.

| Arquivo | Bytes no original | SHA-256 do original | SHA-256 do publicado | Redações |
|---|---:|---|---|---:|
| `B_revisao_independente_lote1.md` | 44 483 | `926765a1fc6c40b644b56fec496c9f22785316c61f633b55f7cfbbb75c9c2661` | `fd5a7e6e03dedd6813ae0314e1e87aaab70efbd154a1823df031bddfa61f0cb5` | 1 |
| `C1_buda_krishna_jesus.md` | 67 018 | `eeea51a020a0443507a5fd5517517bbe46266f0b8965a5f796b3f9f687e67095` | `eeea51a020a0443507a5fd5517517bbe46266f0b8965a5f796b3f9f687e67095` | 0 |
| `C2_ganesha_shiva_rampa.md` | 58 635 | `8e8818efd56eb04a1a4364d0ba85304ef0e1bfcdaa0d0294ccb67e50e3827860` | `8a1d63f1ea5934deff646fd08d3c7d9a82aadda09305bebe4bafb0ee7d78b0eb` | 1 |
| `D_diversidade.md` | 73 976 | `e5d5f2ca989b63394d1cb89d751d0e8d94f7e9b229524664900e24158a66ee9e` | `c80004b82096567cfb76ecfe4f4fd0f30488cf29d76640dcef8993828238e056` | 1 |
| `RT_contestacao_frente_a.md` | 68 706 | `d1433f286823b403df8bba33e078444604422ca7f483d9c1f576d5eab7b64484` | `6c34435a1e1470c42995656862ff282a7915ad48ae4ecd640a1b5a4ef823ccd8` | 4 |

`C1_buda_krishna_jesus.md` tem os dois hashes iguais porque não precisou de nenhuma redação: é byte a byte o original.

**Substituições aplicadas**, as mesmas em todos os arquivos:

| De | Para |
|---|---|
| caminho absoluto da raiz do repositório na máquina local | `<raiz do repositório>` |
| caminho absoluto do scratchpad da sessão | `<scratchpad da sessão>\fase4` |
| caminho absoluto do diretório de trabalho da contestação | `<diretório de trabalho da contestação, fora do repositório>` |

Varredura de conteúdo sensível: nenhuma credencial, token, chave, endereço de e-mail ou dado pessoal foi encontrado nos cinco arquivos. As ocorrências de "danie" que permanecem em `B_revisao_independente_lote1.md` e `RT_contestacao_frente_a.md` são o identificador `daniel-kahneman`, do pensador Daniel Kahneman, que é conteúdo do acervo e foi preservado.

**Verificação futura.** Para conferir que um arquivo publicado não foi alterado desde esta cópia, compare com a coluna "SHA-256 do publicado":

```bash
sha256sum docs/governanca/curadoria/evolucao/pareceres/fase-4/*.md
```

Os originais estão em diretório temporário da sessão que os produziu e podem ter sido removidos por limpeza de rotina; os hashes de origem ficam registrados aqui para o caso de alguém os recuperar de outra via.

## Limitações comuns aos cinco

1. **Nenhum alterou dado do acervo.** Os cinco declaram trabalho somente de leitura, e isso foi verificado: `git status` ao fim de cada execução não mostrou alteração em `src/`.
2. **Nenhum validou evidência.** Nenhuma evidência foi marcada `validada`, e o teto de fundamentação declarado nos pareceres que não conferiram passagem em edição identificada é **F2**.
3. **Cada um declara seus próprios bloqueios de acesso**, com o código de erro, e nenhum os contornou com cabeçalho de navegador falso. Onde uma página não abriu, o parecer registra lacuna — não prova contrária.
4. **Atribuições de gênero, origem geográfica e período em `D_diversidade.md` são do próprio parecer, não dado do acervo**, que não registra esses campos. O critério está declarado no §0.2 daquele arquivo justamente para poder ser contestado.
