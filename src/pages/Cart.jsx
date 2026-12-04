import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Breadcrumb, DemoNote, EmptyState } from '../components/Common'
import { CartItems } from '../components/CartDrawer'
import { useStore } from '../context/store'
import { formatPrice } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Cart() {
  usePageTitle('Carrinho')
  const { totalCount, subtotal } = useStore()
  return (
    <section className="shell page-shell">
      <Breadcrumb items={[{ name: 'Carrinho' }]}/>
      <div className="page-heading"><h1>Seu carrinho</h1><DemoNote>Compra demonstrativa. O pedido e a entrega serão simulados.</DemoNote></div>
      {totalCount ? <div className="order-layout">
        <div className="panel"><h2>Produtos selecionados <small>({totalCount})</small></h2><CartItems /></div>
        <aside className="panel order-summary">
          <h2>Resumo</h2>
          <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <p>O frete é calculado na etapa de entrega simulada.</p>
          <Link to="/checkout" className="button primary">Ir para checkout</Link>
          <Link to="/catalogo" className="button secondary">Continuar comprando</Link>
        </aside>
      </div> : <EmptyState icon={ShoppingBag} title="Seu carrinho está vazio">
        <p>Encontre seu próximo jogo ou equipamento no catálogo.</p><Link to="/catalogo" className="button primary">Explorar catálogo</Link>
      </EmptyState>}
    </section>
  )
}
