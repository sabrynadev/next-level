import { useEffect, useRef, useState } from 'react'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../context/store'
import Brand from './Brand'

const links = [
  ['Home', '/'], ['Jogos', '/catalogo?categoria=jogos'], ['Consoles', '/catalogo?categoria=consoles'],
  ['Acessórios', '/catalogo?categoria=acessorios'], ['Ofertas', '/catalogo?ofertas=1'],
]

export default function Header() {
  const { favorites, totalCount, setCartOpen } = useStore()
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const [panel, setPanel] = useState(null)
  const [searchText, setSearchText] = useState('')
  const searchButton = useRef(null)
  const menuButton = useRef(null)
  const searchInput = useRef(null)

  useEffect(() => {
    if (panel === 'search') searchInput.current?.focus()
  }, [panel])

  function submit(event) {
    event.preventDefault()
    const query = searchText.trim()
    setPanel(null)
    navigate(query ? '/catalogo?' + new URLSearchParams({ q: query }) : '/catalogo')
  }

  function escape(event) {
    if (event.key !== 'Escape' || !panel) return
    setPanel(null)
    const lastButton = panel === 'search' ? searchButton : menuButton
    lastButton.current?.focus()
  }

  const params = new URLSearchParams(search)
  const current = pathname === '/catalogo'
    ? params.get('ofertas') === '1' ? '/catalogo?ofertas=1' : '/catalogo?categoria=' + params.get('categoria')
    : pathname

  return (
    <header className="site-header" onKeyDown={escape}>
      <div className="shell header-inner">
        <Brand />
        <nav className={'main-nav' + (panel === 'menu' ? ' is-open' : '')} aria-label="Menu principal" id="main-nav">
          {links.map(([label, url]) => (
            <Link key={label} to={url} onClick={() => setPanel(null)} aria-current={current === url ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="header-tools">
          <button ref={searchButton} className="icon-button" type="button" aria-label={panel === 'search' ? 'Fechar pesquisa' : 'Abrir pesquisa'} aria-expanded={panel === 'search'}
            onClick={() => setPanel(panel === 'search' ? null : 'search')}>
            {panel === 'search' ? <X /> : <Search />}
          </button>
          <Link className="icon-button counter-button" to="/favoritos" aria-label={'Favoritos (' + favorites.length + ')'} onClick={() => setPanel(null)}>
            <Heart /><span className="counter">{favorites.length}</span>
          </Link>
          <button className="icon-button counter-button" type="button" aria-label={'Abrir carrinho (' + totalCount + ')'}
            onClick={() => { setPanel(null); setCartOpen(true) }}>
            <ShoppingBag /><span className="counter" key={totalCount}>{totalCount}</span>
          </button>
          <button ref={menuButton} className="icon-button menu-button" type="button" aria-label={panel === 'menu' ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={panel === 'menu'} aria-controls="main-nav" onClick={() => setPanel(panel === 'menu' ? null : 'menu')}>
            {panel === 'menu' ? <X /> : <Menu />}
          </button>
        </div>
        {panel === 'search' && (
          <form className="header-search" role="search" aria-label="Busca na loja" onSubmit={submit}>
            <label className="sr-only" htmlFor="header-query">Pesquisar na loja</label>
            <Search aria-hidden="true" />
            <input ref={searchInput} id="header-query" type="search" placeholder="Buscar jogos, consoles e acessórios" value={searchText}
              onChange={(event) => setSearchText(event.target.value)} />
            <button className="button primary" type="submit">Buscar</button>
          </form>
        )}
      </div>
    </header>
  )
}
