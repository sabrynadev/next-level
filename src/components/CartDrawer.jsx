import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, Trash2, X } from 'lucide-react'
import { useStore } from '../context/store'
import { formatPrice } from '../data/products'
import { EmptyState, Quantity } from './Common'
import { ProductImage } from './ProductCard'

export function CartItems() {
  const { items, setQuantity, clearCart } = useStore()
  const [confirmClear, setConfirmClear] = useState(false)
  return (<>
    <ul className="cart-list">
      {items.map(({ product, quantity }) => (
        <li className="cart-row" key={product.id}>
          <div className="cart-thumb"><ProductImage product={product}/></div>
          <div className="cart-item-description">
            <Link to={'/produto/' + product.id}>{product.name}</Link>
            <span>{product.edition} · {formatPrice(product.price)} por unidade</span>
            <Quantity value={quantity} max={product.stock} name={product.name} onChange={(value) => setQuantity(product.id, value)}/>
          </div>
          <div className="cart-item-end">
            <strong>{formatPrice(product.price * quantity)}</strong>
            <button type="button" className="icon-button remove-button" aria-label={'Remover ' + product.name} onClick={() => setQuantity(product.id, 0)}><Trash2 size={17} /></button>
          </div>
        </li>
      ))}
    </ul>
    {confirmClear ? <div className="clear-confirm">
      <span>Remover todos os itens?</span>
      <button type="button" className="button secondary" onClick={() => setConfirmClear(false)}>Cancelar</button>
      <button type="button" className="button danger" onClick={() => { clearCart(); setConfirmClear(false) }}>Sim, limpar</button>
    </div> : <button type="button" className="text-button" onClick={() => setConfirmClear(true)}>Limpar carrinho</button>}
  </>)
}

function DrawerContent() {
  const { totalCount, subtotal, setCartOpen } = useStore()
  const dialog = useRef(null)

  useEffect(() => {
    const element = dialog.current
    const restoreFocus = document.activeElement
    element.showModal()
    document.body.classList.add('dialog-open')
    return () => {
      element.close()
      document.body.classList.remove('dialog-open')
      if (restoreFocus instanceof HTMLElement && restoreFocus.isConnected && document.activeElement === document.body) restoreFocus.focus()
    }
  }, [])

  const close = () => setCartOpen(false)
  return (
    <motion.dialog className="cart-dialog" ref={dialog} aria-labelledby="drawer-title"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onCancel={(event) => { event.preventDefault(); close() }} onClick={(event) => { if (event.target === event.currentTarget) close() }}>
      <motion.div className="drawer-content" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.25 }}>
        <div className="drawer-head">
          <div><h2 id="drawer-title">Seu carrinho</h2><span>{totalCount} {totalCount === 1 ? 'item' : 'itens'}</span></div>
          <button type="button" className="icon-button" aria-label="Fechar carrinho" onClick={close}><X /></button>
        </div>
        <div className="drawer-body" onClick={(event) => { if (event.target.closest('a')) close() }}>
          {totalCount ? <CartItems /> : <EmptyState icon={ShoppingBag} title="Seu carrinho está vazio">
            <p>Encontre seu próximo jogo ou equipamento no catálogo.</p>
            <Link className="button primary" to="/catalogo" onClick={close}>Explorar catálogo</Link>
          </EmptyState>}
        </div>
        {!!totalCount && <div className="drawer-footer">
          <div className="summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <p>Compra demonstrativa.</p>
          <Link to="/checkout" className="button primary" onClick={close}>Ir para checkout</Link>
          <Link to="/carrinho" className="button secondary" onClick={close}>Ver carrinho completo</Link>
          <button type="button" className="text-button" onClick={close}>Continuar comprando</button>
        </div>}
      </motion.div>
    </motion.dialog>
  )
}

export default function CartDrawer() {
  const { cartOpen } = useStore()
  return <AnimatePresence>{cartOpen && <DrawerContent key="cart-drawer" />}</AnimatePresence>
}
