/* DEC-CUR-15: lote 1 da revisão das relações (Aristóteles, Platão e Sócrates).
 * O que muda é só curadoria/evidencias.json. As relações, as obras e a seleção do Conselho ficam como estavam. */
import { describe, expect, it } from 'vitest';
import { getWork, thinkerVirtues } from '../../src/domain/catalog';
import { evidencias, evidenciasDaRelacao, problemasDaEvidencia, relacaoUtilizavel } from '../../src/domain/curadoria';

/** FNV-1a, a mesma impressão digital dos outros testes de curadoria. */
const impressao = (valor: unknown) => {
  const s = JSON.stringify(valor);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
};

const AUTORES = ['aristoteles', 'platao', 'socrates'];
const doLote = thinkerVirtues.filter((r) => AUTORES.includes(r.thinkerId));
const nivelDe = (relacaoId: string) => evidenciasDaRelacao(relacaoId)[0]?.nivel;

describe('lote 1 das relações (DEC-CUR-15)', () => {
  it('uma evidência para cada uma das 49 relações dos três autores, e só para elas', () => {
    expect(doLote).toHaveLength(49);
    expect(evidencias.map((e) => e.relacaoId).sort()).toEqual(doLote.map((r) => r.id).sort());
    expect(new Set(evidencias.map((e) => e.id)).size).toBe(49);
  });

  it('o conteúdo é o aprovado: 23 F1, 18 F2 e 8 F3', () => {
    const porNivel = (n: string) => evidencias.filter((e) => e.nivel === n).length;
    expect([porNivel('F1'), porNivel('F2'), porNivel('F3'), porNivel('F4')]).toEqual([23, 18, 8, 0]);
    // era '77b60e1c'; COR-17 corrigiu o trecho, a justificativa e os limites de EV-V40-aristoteles,
    // que citava ‘who keeps faith in his agreements’ sem a negação em que a frase está. Nível, status,
    // obra e relação inalterados: a contagem [23, 18, 8, 0] acima é a mesma.
    // era 'a316c921'; COR-27 (F5.4, autorizada em 2026-12-08) declarou em `limites`, em 27 evidências,
    // os 18 pares de passagem compartilhada aprovados em F5.2 (protocolo §4.1). Nível, status, obra e
    // relação inalterados: a contagem [23, 18, 8, 0] acima é a mesma.
    expect(impressao(evidencias)).toBe('2fcb633a');
  });

  it('nada é validado: tudo em revisão, com localização, justificativa própria e revisor', () => {
    for (const e of evidencias) {
      expect(e.status, e.id).toBe('em_revisao');
      expect(problemasDaEvidencia(e), e.id).toEqual([]);
      expect(e.localizacao, e.id).not.toMatch(/a confirmar/i);
      expect(e.revisor, e.id).toBe('Responsável pelo produto (revisão editorial)');
    }
    expect(new Set(evidencias.map((e) => e.justificativa)).size).toBe(49);
  });

  it('a obra de cada evidência, quando é do catálogo, é do próprio autor', () => {
    for (const e of evidencias.filter((x) => x.obraId)) {
      const relacao = thinkerVirtues.find((r) => r.id === e.relacaoId)!;
      expect(getWork(e.obraId!)?.thinkerId, e.id).toBe(relacao.thinkerId);
    }
  });

  it('Sócrates: nenhuma obra própria é atribuída, e o limite do testemunho está escrito', () => {
    const deSocrates = evidencias.filter((e) => e.relacaoId.endsWith('-socrates'));
    expect(deSocrates).toHaveLength(9);
    for (const e of deSocrates) {
      expect(e.obraId, e.id).toBeUndefined();
      expect(e.obraDescricao, e.id).toMatch(/^Platão, /);
      expect(e.limites, e.id).toContain('testemunho de Platão');
    }
  });

  it('as 8 relações em F3 são as aprovadas como interpretação', () => {
    expect(evidencias.filter((e) => e.nivel === 'F3').map((e) => e.relacaoId).sort()).toEqual(
      ['V07', 'V15', 'V23', 'V34', 'V39', 'V40', 'V41'].map((v) => `TV-${v}-aristoteles`).concat('TV-V47-platao').sort(),
    );
    expect(nivelDe('TV-V47-platao')).toBe('F3');
  });

  it('as relações não mudaram: 189 em proposta e todas utilizáveis', () => {
    expect(thinkerVirtues).toHaveLength(189);
    expect(thinkerVirtues.every((r) => r.status === 'proposta' && relacaoUtilizavel(r))).toBe(true);
  });
});
