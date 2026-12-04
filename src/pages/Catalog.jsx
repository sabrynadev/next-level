import { useState } from 'react'
import { Search, SearchX, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { Breadcrumb, DemoNote, EmptyState } from '../components/Common'
import { ProductGrid } from '../components/ProductCard'
import { categories, normalize, platforms, products } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

const priceRanges = {
  ate150: ['Até R$ 150', 0, 15000],
  ate300: ['De R$ 150 a R$ 300', 15000, 30000],
  ate1000: ['De R$ 300 a R$ 1.000', 30000, 100000],
  acima1000: ['Acima de R$ 1.000', 100000, Infinity],
}

const sorts = {
  menor: (a, b) => a.price - b.price,
  maior: (a, b) => b.price - a.price,
  nome: (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
}

export default function Catalog() {
  const [params, setParams] = useSearchParams()
  const [expanded, setExpanded] = useState(false)
  const platform = platforms.find(({ id }) => id === params.get('plataforma'))
  const category = params.get('categoria') ?? ''
  const filterCategory = category === 'equipamentos' || Object.hasOwn(categories, category) ? category : ''
  const isOnSale = params.get('ofertas') === '1'
  const query = params.get('q') ?? ''
  const rangeKey = params.get('preco') ?? ''
  const range = Object.hasOwn(priceRanges, rangeKey) ? priceRanges[rangeKey] : null
  const selection = params.get('selecao') === 'vitrine'
  const sortKey = params.get('ordem') ?? ''
  const sort = Object.hasOwn(sorts, sortKey) ? sorts[sortKey] : null
  const title = isOnSale ? 'Ofertas' : selection ? 'Lançamentos em destaque' : platform?.name ?? (filterCategory === 'equipamentos' ? 'Consoles e acessórios' : categories[filterCategory]) ?? 'Catálogo'
  usePageTitle(title)

  const term = normalize(query)
  const matches = products.filter((product) =>
    (!platform || product.platform === platform.id) &&
    (!filterCategory || (filterCategory === 'equipamentos' ? product.category !== 'jogos' : product.category === filterCategory)) &&
    (!isOnSale || product.oldPrice) &&
    (!range || (product.price > range[1] && product.price <= range[2])) &&
    (!selection || product.shelf === 'vitrine') &&
    (!term || normalize(product.name + ' ' + product.edition + ' ' + categories[product.category] + ' ' + platforms.find(({ id }) => id === product.platform)?.name).includes(term)),
  )
  if (sort) matches.sort(sort)

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key === 'categoria' && value !== 'jogos') next.delete('selecao')
    setParams(next, { replace: key === 'q' })
  }

  const clear = () => setParams({})
  const hasFilters = !!(platform || filterCategory || query || range || sort || isOnSale || selection)

  return (
    <section className="shell page-shell catalog">
      <Breadcrumb items={[{ name: 'Catálogo', to: title === 'Catálogo' ? undefined : '/catalogo' }, ...(title === 'Catálogo' ? [] : [{ name: title }])]}/>
      <div className="page-heading">
        <h1>{title}</h1>
        <DemoNote />
      </div>
      <div className="catalog-layout">
        <aside className="catalog-sidebar">
          <h2><SlidersHorizontal size={19}/> Filtros</h2>
          <button type="button" className="button secondary filter-toggle" aria-expanded={expanded} aria-controls="filters" onClick={() => setExpanded(!expanded)}>
            <SlidersHorizontal size={17}/> {expanded ? 'Recolher filtros' : 'Mostrar filtros'}
          </button>
          <div className={'filters' + (expanded ? ' expanded' : '')} id="filters">
            <label>Plataforma
              <select value={platform?.id ?? ''} onChange={(event) => update('plataforma', event.target.value)}>
                <option value="">Todas as plataformas</option>
                {platforms.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}
              </select>
            </label>
            <label>Categoria
              <select value={filterCategory} onChange={(event) => update('categoria', event.target.value)}>
                <option value="">Todas as categorias</option>
                {Object.entries(categories).map(([id, name]) => <option value={id} key={id}>{name}</option>)}
                <option value="equipamentos">Consoles e acessórios</option>
              </select>
            </label>
            <label>Faixa de preço
              <select value={range ? rangeKey : ''} onChange={(event) => update('preco', event.target.value)}>
                <option value="">Qualquer preço</option>
                {Object.entries(priceRanges).map(([id, [label]]) => <option value={id} key={id}>{label}</option>)}
              </select>
            </label>
            <label className="checkbox"><input type="checkbox" checked={isOnSale} onChange={(event) => update('ofertas', event.target.checked ? '1' : '')}/> Apenas ofertas</label>
            {hasFilters && <button type="button" className="text-button" onClick={clear}>Limpar filtros</button>}
          </div>
        </aside>
        <div className="catalog-results">
          <div className="catalog-tools">
            <label className="catalog-search">
              <span className="sr-only">Pesquisar produtos</span><Search size={18} aria-hidden="true"/>
              <input type="search" placeholder="Pesquisar produtos" value={query} onChange={(event) => update('q', event.target.value)} />
            </label>
            <label className="sort-select"><span className="sr-only">Ordenar por</span>
              <select value={sort ? sortKey : ''} onChange={(event) => update('ordem', event.target.value)}>
                <option value="">Ordenar por destaque</option>
                <option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="nome">Nome (A–Z)</option>
              </select>
            </label>
          </div>
          <p className="results-count" role="status">{matches.length} {matches.length === 1 ? 'produto encontrado' : 'produtos encontrados'}</p>
          {matches.length ? <ProductGrid products={matches}/> : <EmptyState icon={SearchX} title="Nenhum produto encontrado">
            <p>Experimente outro termo ou ajuste os filtros.</p>
            <button className="button primary" type="button" onClick={clear}>Limpar filtros</button>
          </EmptyState>}
        </div>
      </div>
    </section>
  )
}
