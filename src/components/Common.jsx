import { ChevronRight, FlaskConical, Minus, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Caminho da página">
      <ol>
        <li><Link to="/">Home</Link></li>
        {items.map(({ name, to }) => (
          <li key={name}><ChevronRight size={14} aria-hidden="true" />
            {to ? <Link to={to}>{name}</Link> : <span aria-current="page">{name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function DemoNote({ children = 'Loja demonstrativa da Nyx Studio. Preços e disponibilidade simulados.' }) {
  return <div className="demo-note"><FlaskConical size={17} aria-hidden="true"/><p>{children}</p></div>
}

export function EmptyState({ icon: Icon, title, children, level = 2 }) {
  const Heading = 'h' + level
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon size={28} aria-hidden="true" /></span>
      <Heading>{title}</Heading>
      {children}
    </div>
  )
}

export function Quantity({ value, max, onChange, name }) {
  return (
    <div className="quantity" role="group" aria-label={'Quantidade de ' + name}>
      <button type="button" aria-label={'Diminuir quantidade de ' + name} disabled={value <= 1} onClick={() => onChange(value - 1)}><Minus size={15} /></button>
      <output aria-label={'Unidades de ' + name}>{value}</output>
      <button type="button" aria-label={'Aumentar quantidade de ' + name} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={15} /></button>
    </div>
  )
}
