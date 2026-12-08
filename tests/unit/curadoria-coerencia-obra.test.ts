/* PEN-N-21: coerência obra–evidência–relação.
 *
 * A contestação independente da Frente A mostrou que nenhum teste verificava se a obra
 * citada por uma evidência pertence às `workIds` da relação que ela fundamenta. O
 * responsável pelo produto aceitou a distinção — integridade referencial não é
 * integridade curatorial — e determinou que a verificação entrasse no conjunto de testes.
 *
 * Este arquivo é um teste de caracterização: fixa o estado medido hoje, de modo que uma
 * divergência NOVA quebre a suíte, e nomeia a única exceção conhecida com a pendência que
 * a cobre. Não é gate: `problemasDaEvidencia` segue sem consultar esta verificação, e
 * nenhuma relação é retirada da seleção por causa dela. */
import { describe, expect, it } from 'vitest';
import { thinkerVirtues } from '../../src/domain/catalog';
import {
  coerenciaObraRelacao,
  evidencias,
  incoerenciasObraRelacao,
  problemasDaEvidencia,
} from '../../src/domain/curadoria';

/** Única exceção conhecida em 2026-12-07, registrada em PEN-N-21.
 *  `EV-V47-platao` apoia-se em "Platão, O Banquete", obra ausente de `works.json`,
 *  enquanto `TV-V47-platao` declara ["W02","W03"] — a República e o diálogo de Protágoras.
 *  A passagem citada existe e é do Banquete: é a relação que declara outras obras. */
const EXCECOES_CONHECIDAS = ['EV-V47-platao'];

describe('coerência obra–evidência–relação (PEN-N-21)', () => {
  it('nenhuma evidência cita obra do catálogo que a relação não declara', () => {
    const foraDaRelacao = evidencias.filter((e) => coerenciaObraRelacao(e) === 'fora_da_relacao');
    expect(foraDaRelacao.map((e) => e.id)).toEqual([]);
  });

  it('a única divergência é a exceção conhecida, e nenhuma outra apareceu', () => {
    const naoComparaveis = evidencias
      .filter((e) => coerenciaObraRelacao(e) === 'descricao_nao_comparavel')
      .map((e) => e.id)
      .sort();
    expect(naoComparaveis).toEqual(EXCECOES_CONHECIDAS);
  });

  it('a exceção conhecida é exatamente o caso descrito em PEN-N-21', () => {
    const e = evidencias.find((x) => x.id === 'EV-V47-platao');
    expect(e).toBeDefined();
    expect(e?.obraId).toBeUndefined();
    expect(e?.obraDescricao).toBe('Platão, O Banquete');
    const relacao = thinkerVirtues.find((r) => r.id === e?.relacaoId);
    expect(relacao?.workIds).toEqual(['W02', 'W03']);
    // A evidência segue consistente pelo gate do Documento 14: o defeito é de coerência,
    // não de completude, e por isso é aviso e não problema.
    expect(problemasDaEvidencia(e!)).toEqual([]);
  });

  it('nenhuma evidência fica sem obra: as 49 apontam obra do catálogo ou descrita por extenso', () => {
    const semObra = evidencias.filter((e) => coerenciaObraRelacao(e) === 'sem_obra');
    expect(semObra.map((e) => e.id)).toEqual([]);
  });

  it('a distribuição medida: 39 coerentes, 9 em relação sem obra, 1 não comparável', () => {
    const por = (situacao: string) => evidencias.filter((e) => coerenciaObraRelacao(e) === situacao).length;
    expect({
      coerente: por('coerente'),
      relacao_sem_obra: por('relacao_sem_obra'),
      descricao_nao_comparavel: por('descricao_nao_comparavel'),
      fora_da_relacao: por('fora_da_relacao'),
      sem_obra: por('sem_obra'),
    }).toEqual({
      coerente: 39,
      relacao_sem_obra: 9,
      descricao_nao_comparavel: 1,
      fora_da_relacao: 0,
      sem_obra: 0,
    });
    expect(evidencias).toHaveLength(49);
  });

  it('as nove de Sócrates estão em relação sem obra, que é a rota prevista enquanto PEN-N-05 não for decidida', () => {
    const noveDeSocrates = evidencias.filter((e) => e.relacaoId.endsWith('-socrates'));
    expect(noveDeSocrates).toHaveLength(9);
    for (const e of noveDeSocrates) {
      expect(coerenciaObraRelacao(e), e.id).toBe('relacao_sem_obra');
      expect(e.obraId, e.id).toBeUndefined();
      expect(e.obraDescricao, e.id).toMatch(/^Platão, /);
    }
  });

  it('o resumo por situação só reporta o que é divergência', () => {
    const mapa = incoerenciasObraRelacao();
    expect([...mapa.keys()].sort()).toEqual(['descricao_nao_comparavel']);
    expect(mapa.get('descricao_nao_comparavel')).toEqual(EXCECOES_CONHECIDAS);
    expect(mapa.has('coerente')).toBe(false);
    expect(mapa.has('relacao_sem_obra')).toBe(false);
  });

  it('a verificação detecta de fato uma obra fora da relação, com dados fictícios', () => {
    // Prova que o teste acima não passa por omissão: com uma relação que declara W01 e uma
    // evidência que aponta W02, a função tem de dizer `fora_da_relacao`.
    const relacoes = [
      { ...thinkerVirtues[0], id: 'TV-TESTE', workIds: ['W01'] },
      { ...thinkerVirtues[0], id: 'TV-TESTE-SEM-OBRA', workIds: [] },
    ];
    const base = { ...evidencias[0], id: 'EV-TESTE', obraDescricao: undefined };
    expect(coerenciaObraRelacao({ ...base, relacaoId: 'TV-TESTE', obraId: 'W02' }, { relacoes })).toBe('fora_da_relacao');
    expect(coerenciaObraRelacao({ ...base, relacaoId: 'TV-TESTE', obraId: 'W01' }, { relacoes })).toBe('coerente');
    expect(coerenciaObraRelacao({ ...base, relacaoId: 'TV-TESTE-SEM-OBRA', obraId: 'W01' }, { relacoes })).toBe('relacao_sem_obra');
    expect(
      coerenciaObraRelacao({ ...base, relacaoId: 'TV-TESTE', obraId: undefined, obraDescricao: 'Obra descrita' }, { relacoes }),
    ).toBe('descricao_nao_comparavel');
    expect(coerenciaObraRelacao({ ...base, relacaoId: 'TV-TESTE', obraId: undefined }, { relacoes })).toBe('sem_obra');
  });

  it('a verificação continua sendo aviso: as 49 seguem consistentes pelo gate do Documento 14', () => {
    for (const e of evidencias) expect(problemasDaEvidencia(e), e.id).toEqual([]);
  });
});
