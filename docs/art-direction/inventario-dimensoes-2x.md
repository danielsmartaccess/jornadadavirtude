# Inventário e prévia dos desenhos das dimensões

A aplicação não continha sete arquivos independentes de ilustração. A fonte era o componente vetorial `src/components/simbolos.tsx`, função `AneisDimensao`, que desenha sete círculos concêntricos e destaca a dimensão solicitada. Os arquivos nesta pasta foram exportados a partir dessa geometria existente, sem redesenho ou mudança de composição.

## Arquivos derivados

| Ordem | Dimensão | Original | Proposta 2× |
|---:|---|---|---|
| 1 | Etéreo-físico | `public/images/dimensoes/originais/dim01-eterico-fisico.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim01-eterico-fisico.svg` (96 × 96) |
| 2 | Vital ou energético | `public/images/dimensoes/originais/dim02-vital.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim02-vital.svg` (96 × 96) |
| 3 | Emocional ou psicológico | `public/images/dimensoes/originais/dim03-emocional-psicologico.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim03-emocional-psicologico.svg` (96 × 96) |
| 4 | Mental concreto | `public/images/dimensoes/originais/dim04-mental-concreto.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim04-mental-concreto.svg` (96 × 96) |
| 5 | Mente pura | `public/images/dimensoes/originais/dim05-mente-pura.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim05-mente-pura.svg` (96 × 96) |
| 6 | Intuição | `public/images/dimensoes/originais/dim06-intuicao.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim06-intuicao.svg` (96 × 96) |
| 7 | Vontade | `public/images/dimensoes/originais/dim07-vontade.svg` (48 × 48) | `public/images/dimensoes/proposta-2x/dim07-vontade.svg` (96 × 96) |

As versões 2× mantêm `viewBox` 48 × 48 e a mesma geometria, para que o traço também dobre ao renderizar em dobro. Elas são propostas de escala, não refinamentos de desenho: como vetor, a fonte já mantém contornos nítidos em qualquer tamanho.

## Medidas de interface para avaliar

| Uso | Antes | Agora (2×) |
|---|---:|---:|
| Card no catálogo de dimensões | 44 px | 88 px |
| Detalhe da dimensão | 88 px | 176 px |
| Histórico | 36 px | 72 px |
| Assinatura relacional no card de virtude | 40 px | 80 px |
| Assinatura relacional no detalhe de virtude | 64 px | 128 px |
| Assinatura relacional no card da tela inicial | 44 px | 88 px |
| Assinatura relacional no percurso da jornada | 28 px | 56 px |
| Tamanho padrão de `AneisDimensao` | 56 px | 112 px |
| Tamanho padrão de `AssinaturaVirtude` | 64 px | 128 px |

A prancha `previa-dimensoes-2x.html` compara os sete desenhos no tamanho usado pelo catálogo. A interface apresenta os tamanhos 2× listados acima e utiliza agora os SVGs da pasta `proposta-2x`; a geometria original foi preservada na pasta `originais`. Cada anel é referenciado separadamente para manter a animação em sequência, `currentColor` e o acento do tema.