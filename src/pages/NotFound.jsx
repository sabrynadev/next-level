import { SearchX } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EmptyState } from '../components/Common'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Página indisponível')
  return <section className="shell page-shell"><EmptyState icon={SearchX} title="Página não encontrada" level={1}>
    <p>O endereço pode ter mudado. Continue pelo catálogo ou pela página inicial.</p>
    <Link className="button primary" to="/catalogo">Ir para o catálogo</Link>
    <Link className="button secondary" to="/">Voltar à página inicial</Link>
  </EmptyState></section>
}
