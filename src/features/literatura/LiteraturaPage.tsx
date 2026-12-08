/* Tela nova — Literatura e Desafios (Documento 06, seção 3 e 3.1; DEC-16, 2026-12-08).
 * Reúne o que já existia para conhecimento, leitura e reflexão: as sete dimensões do ser humano e a
 * Bhagavad Gita. Não duplica DimensionsPage nem GitaLayout — só aponta para eles. */
import { Link } from 'react-router-dom';
import { PageHeader, Section } from '../../components/ui';

export function LiteraturaPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: 'Literatura e Desafios' }]}
        title="Literatura e Desafios"
        lede="Conhecimento, leitura e reflexão: conteúdos para estudar e experimentar, à parte da prática diária das virtudes."
      />

      <Section title="Explore">
        <div className="grid gap-3 sm:grid-cols-2">
          <Link to="/dimensoes" className="card">
            <h3>As sete dimensões do ser humano</h3>
            <p className="text-muted">Um mapa filosófico para compreender o desenvolvimento humano de maneira integral.</p>
          </Link>
          <Link to="/gita" className="card">
            <h3>Bhagavad Gita</h3>
            <p className="text-muted">Uma jornada em 18 capítulos, cada um com seis etapas de estudo.</p>
          </Link>
        </div>
      </Section>
    </>
  );
}
