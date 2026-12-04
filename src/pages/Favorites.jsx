import { Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Breadcrumb, EmptyState } from '../components/Common'
import { ProductGrid } from '../components/ProductCard'
import { useStore } from '../context/store'
import { productsById } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Favorites() {
  usePageTitle('Favoritos')
  const { favorites } = useStore()

  return (
    <section className="shell page-shell">
      <Breadcrumb items={[{ name: 'Favoritos' }]}/>
      <div className="page-heading"><h1>Seus favoritos</h1>
        <p>{favorites.length ? favorites.length + (favorites.length === 1 ? ' produto salvo' : ' produtos salvos') : 'Reúna os produtos que você quer consultar depois.'}</p>
      </div>
      {favorites.length ? <ProductGrid products={favorites.map((id) => productsById[id])}/> :
        <EmptyState icon={Heart} title="Sua lista está vazia">
          <p>Toque no coração de um produto para salvá-lo aqui.</p><Link className="button primary" to="/catalogo">Explorar catálogo</Link>
        </EmptyState>}
    </section>
  )
}
