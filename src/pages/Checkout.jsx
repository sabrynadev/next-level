import { useEffect, useRef, useState } from 'react'
import { Check, CircleCheck, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Breadcrumb, DemoNote, EmptyState } from '../components/Common'
import { useStore } from '../context/store'
import { formatPrice } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

const steps = ['Identificação', 'Entrega', 'Revisão']
const options = [
  { id: 'padrao', name: 'Entrega padrão', description: '3 a 5 dias úteis (simulação)', price: 0 },
  { id: 'expressa', name: 'Entrega expressa', description: '1 a 2 dias úteis (simulação)', price: 1990 },
]

function OrderLines({ items }) {
  return <ul className="order-lines">{items.map(({ id, name, price, quantity }) =>
    <li key={id}><span>{quantity}× {name}</span><strong>{formatPrice(price * quantity)}</strong></li>,
  )}</ul>
}

function Totals({ subtotal, delivery }) {
  return <>
    <dl className="summary-breakdown"><div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
      <div><dt>Frete simulado</dt><dd>{delivery.price ? formatPrice(delivery.price) : 'Grátis'}</dd></div></dl>
    <div className="summary-total"><span>Total simulado</span><strong>{formatPrice(subtotal + delivery.price)}</strong></div>
  </>
}

export function Checkout() {
  usePageTitle('Checkout demonstrativo')
  const { items, subtotal, completeOrder } = useStore()
  const [step, setStep] = useState(0)
  const [delivery, setDelivery] = useState(options[0])
  const heading = useRef(null)
  const changed = useRef(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (changed.current) heading.current?.focus()
  }, [step])

  function goTo(step) {
    changed.current = true
    setStep(step)
  }

  function submit(event) {
    event.preventDefault()
    if (step < steps.length - 1) {
      goTo(step + 1)
      return
    }
    completeOrder(delivery)
    navigate('/pedido', { replace: true })
  }

  return (
    <section className="shell page-shell">
      <Breadcrumb items={[{ name: 'Carrinho', to: '/carrinho' }, { name: 'Checkout' }]}/>
      <div className="page-heading"><h1>Checkout demonstrativo</h1><DemoNote>Simulação de portfólio com dados fictícios. Nenhuma cobrança será realizada.</DemoNote></div>
      {items.length ? <>
        <ol className="checkout-steps">
          {steps.map((title, index) => <li key={title} aria-current={index === step ? 'step' : undefined} className={index < step ? 'complete' : ''}>
            <span aria-hidden="true">{index < step ? <Check size={15}/> : index + 1}</span>{title}
          </li>)}
        </ol>
        <div className="order-layout">
          <form className="panel checkout-panel" onSubmit={submit}>
            <h2 ref={heading} tabIndex={-1}>{['Identificação demonstrativa', 'Entrega simulada', 'Revise seu pedido'][step]}</h2>
            {step === 0 && <>
              <p>Use o perfil fictício abaixo para continuar.</p>
              <dl className="sample-details">
                <div><dt>Nome de exemplo</dt><dd>Alex Player</dd></div>
                <div><dt>E-mail de exemplo</dt><dd>player@example.com</dd></div>
              </dl>
            </>}
            {step === 1 && <fieldset className="delivery-options">
              <legend>Modalidade da entrega</legend>
              {options.map((option) => <label key={option.id}>
                <input type="radio" name="delivery" value={option.id} checked={delivery.id === option.id} onChange={() => setDelivery(option)}/>
                <span><strong>{option.name}</strong><small>{option.description}</small></span>
                <strong>{option.price ? formatPrice(option.price) : 'Grátis'}</strong>
              </label>)}
            </fieldset>}
            {step === 2 && <>
              <dl className="sample-details"><div><dt>Perfil de exemplo</dt><dd>Alex Player</dd></div><div><dt>Entrega simulada</dt><dd>{delivery.name}</dd></div></dl>
              <OrderLines items={items.map(({ product, quantity }) => ({ ...product, quantity }))} />
              <p>Ao finalizar, você receberá um número fictício e o resumo da simulação.</p>
            </>}
            <div className="checkout-actions">
              {step === 0 ? <Link className="button secondary" to="/carrinho">Voltar ao carrinho</Link> :
                <button className="button secondary" type="button" onClick={() => goTo(step - 1)}>Voltar</button>}
              <button type="submit" className="button primary">{step === 2 ? 'Finalizar pedido fictício' : 'Continuar'}</button>
            </div>
          </form>
          <aside className="panel order-summary"><h2>Resumo da compra</h2><Totals subtotal={subtotal} delivery={delivery}/></aside>
        </div>
      </> : <EmptyState icon={ShoppingBag} title="Adicione itens para simular uma compra">
        <Link className="button primary" to="/catalogo">Explorar catálogo</Link>
      </EmptyState>}
    </section>
  )
}

export function OrderSuccess() {
  usePageTitle('Pedido demonstrativo')
  const { order } = useStore()
  return (
    <section className="shell page-shell order-success">
      <Breadcrumb items={[{ name: 'Pedido demonstrativo' }]}/>
      {order ? <div className="success-layout">
        <div className="success-message">
          <span className="empty-icon"><CircleCheck size={34} aria-hidden="true"/></span>
          <h1>Pedido simulado com sucesso!</h1>
          <p>Pedido fictício <strong>{order.id}</strong></p>
          <DemoNote>Simulação da Nyx Studio. Nenhum pagamento ou envio será realizado.</DemoNote>
          <Link to="/catalogo" className="button primary">Voltar ao catálogo</Link>
        </div>
        <div className="panel order-summary"><h2>Resumo do pedido</h2>
          <p>{order.delivery.name} · {order.delivery.description}</p>
          <OrderLines items={order.items}/>
          <Totals subtotal={order.subtotal} delivery={order.delivery}/>
        </div>
      </div> : <EmptyState icon={ShoppingBag} title="Nenhum pedido nesta sessão" level={1}>
        <p>Faça uma compra demonstrativa para visualizar o resumo aqui.</p><Link to="/catalogo" className="button primary">Ir para o catálogo</Link>
      </EmptyState>}
    </section>
  )
}
