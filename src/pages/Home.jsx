import { useEffect, useRef } from 'react'
import { Gamepad2, Gift, Heart, Monitor, PackageCheck, ShieldCheck, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/Hero'
import { ProductGrid } from '../components/ProductCard'
import { platforms, products } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'

gsap.registerPlugin(ScrollTrigger)

function Shelf({ title, to, linkText = 'Ver todos', items, id }) {
  return (
    <section className="shelf" aria-labelledby={id}>
      <div className="section-heading" data-reveal><h2 id={id}>{title}</h2><Link className="section-link" to={to}>{linkText}</Link></div>
      <ProductGrid products={items}/>
    </section>
  )
}

const benefits = [
  [Gamepad2, 'Para todas as plataformas', 'PlayStation, Xbox, Nintendo e PC.'],
  [Heart, 'Sua lista de favoritos', 'Salve os produtos para consultar depois.'],
  [PackageCheck, 'Carrinho persistente', 'Retome sua seleção neste navegador.'],
  [ShieldCheck, 'Checkout demonstrativo', 'Simule a compra com dados de exemplo.'],
]

export default function Home() {
  usePageTitle('Gaming Store')
  const scope = useRef(null)

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      for (const title of scope.current.querySelectorAll('[data-reveal]')) {
        gsap.from(title, {
          y: 12, opacity: 0.62, duration: 0.45, clearProps: 'transform,opacity',
          scrollTrigger: { trigger: title, start: 'top 96%', once: true },
        })
      }
    })
    return () => media.revert()
  }, [])

  return (
    <>
      <Hero />
      <div className="shell home-content" ref={scope}>
        <section className="platform-section" aria-labelledby="platform-title">
          <div className="section-heading" data-reveal><h2 id="platform-title">Explore por plataforma</h2></div>
          <div className="platform-grid">
            {platforms.map(({ id, name, detail, art, className }) => (
              <Link key={id} to={'/catalogo?plataforma=' + id} className={'platform-card ' + className}>
                <img src={'/images/' + art + '.webp'} alt="" loading="lazy" decoding="async"/>
                <div className="platform-caption">
                  {id === 'pc' ? <Monitor size={18} aria-hidden="true"/> : <Gamepad2 size={18} aria-hidden="true"/>}
                  <span>{name}</span><small>{detail}</small>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <Shelf id="featured" title="Jogos em destaque" to="/catalogo?categoria=jogos" linkText="Ver todos os jogos" items={products.filter((product) => product.shelf === 'destaque')}/>

        <section className="promo" aria-labelledby="promo-title">
          <img src="/images/promo.webp" alt="" loading="lazy" decoding="async"/>
          <div className="promo-copy">
            <p className="eyebrow"><Gift size={16} aria-hidden="true"/> Ofertas da loja</p>
            <h2 id="promo-title">Preço de oferta.<br/><em>Jogo de alto nível.</em></h2>
            <p>Economize em jogos e equipamentos selecionados.</p>
            <Link className="button primary" to="/catalogo?ofertas=1"><Tag size={17}/> Explorar ofertas</Link>
          </div>
        </section>

        <Shelf id="releases" title="Lançamentos em destaque" to="/catalogo?categoria=jogos&selecao=vitrine" linkText="Ver seleção" items={products.filter((product) => product.shelf === 'vitrine')}/>
        <Shelf id="gear" title="Consoles e acessórios" to="/catalogo?categoria=equipamentos" linkText="Ver equipamentos" items={products.filter((product) => product.category !== 'jogos').slice(0, 4)}/>

        <section className="benefits" aria-label="Benefícios da loja demonstrativa">
          {benefits.map(([Icon, title, copy]) => <div className="benefit" key={title}>
            <span><Icon size={20} aria-hidden="true"/></span><div><h3>{title}</h3><p>{copy}</p></div>
          </div>)}
        </section>
      </div>
    </>
  )
}
