# Iogui v2.9.14 — Braço da Constância: 1 sessão do treino D por semana

## Mudança

O Braço da Constância passa a exigir, por semana:

- **2 treinos de musculação** (A, B ou C) — igual ao de antes
- **1 sessão do treino D** (coluna) — era 2

Os dois continuam sendo requisitos independentes: nenhum compensa o outro.
Os três níveis do braço continuam significando quantos dos dois requisitos
foram cumpridos — 2 de 2 levanta, 1 de 2 deixa a meia altura, 0 abaixa.

## Como ficou no código

`MANUTENCAO` acumulava dois significados que valiam 2 por coincidência: o
mínimo de sessões de um grupo e o nível cheio do braço. Os dois foram
separados.

```js
const MANUTENCAO = 2;                          // nível cheio: 2 requisitos cumpridos
const MINIMO_GRUPO = {musculacao:2, coluna:1}; // mínimo de sessões por grupo
function minimoGrupo(g){const n=MINIMO_GRUPO[g];return Number.isFinite(n)&&n>0?n:MANUTENCAO}
```

Quem for mexer nisso: **não volte a usar `MANUTENCAO` como mínimo de grupo.**
Trocaram-se as quatro comparações de mínimo por `minimoGrupo(g)`; as de nível
cheio continuam com `MANUTENCAO`.

Grupo sem entrada em `MINIMO_GRUPO` cai no padrão 2, então uma ficha de um
único grupo se comporta como antes.

## O que não mudou

- A migração do histórico: semanas anteriores à primeira sessão de coluna
  continuam valendo pela regra antiga, 2 sessões totais.
- A meta semanal de 3 treinos, que conta só musculação.
- O Sopro Firme e o cardio.
- As datas e o `dataManual` da v2.9.13.

## Testes feitos no navegador

- 2 musculação + 1 coluna → braço levantado
- 2 musculação + 0 coluna → meia altura, texto cobrando 1 sessão do treino D
- 0 musculação + 1 coluna → meia altura, texto cobrando 2 de musculação
- 1 musculação + 1 coluna → braço abaixado
- 2 musculação + 2 coluna → levantado (a segunda sessão não é exigida)
- 3 semanas fechadas com 2 musculação + 1 coluna → 3 semanas acumuladas
- Semana fechada sem coluna, ou com 1 musculação → braço cai e zera
- Semanas com exatamente 1 coluna não derrubam mais o braço
- Sopro Firme inalterado

## Arquivos para substituir no GitHub

- `app.js`
- `sw.js`
