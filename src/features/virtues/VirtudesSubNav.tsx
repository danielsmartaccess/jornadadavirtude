/* Navegação interna da área Virtudes: catálogo, diário e histórico (Documento 06, seção 3; DEC-16).
 * Arquivo próprio, sem as dependências do catálogo de virtudes, para não engordar o pacote do
 * Diário e do Histórico, que só precisam deste componente pequeno. */
import { NavLink } from 'react-router-dom';

const ITENS = [
  { to: '/virtudes', label: 'Catálogo', end: true },
  { to: '/virtudes/diario', label: 'Diário', end: false },
  { to: '/virtudes/historico', label: 'Histórico', end: false },
] as const;

export function VirtudesSubNav() {
  return (
    <nav aria-label="Dentro de Virtudes" className="mb-4 flex flex-wrap gap-2">
      {ITENS.map((item) => (
        <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `chip !min-h-9 ${isActive ? 'bg-ink text-paper' : ''}`}>
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}
