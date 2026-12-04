import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Gamepad2, Tag, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { productsById } from '../data/products'

const slides = [
  {
    id: 'next', label: 'Loja demonstrativa', title: ['Seu próximo nível', 'começa aqui.'],
    text: 'Explore novos mundos, descubra grandes aventuras e encontre tudo para elevar sua experiência gamer.',
    primary: ['Explorar jogos', '/catalogo?categoria=jogos'], secondary: ['Ver ofertas', '/catalogo?ofertas=1'],
    cards: [['god-of-war-ragnarok', 'God of War', 'RAGNARÖK'], ['elden-ring', 'Elden Ring', 'ENTRE AS TERRAS INTERMÉDIAS'], ['cyberpunk-2077', 'Cyberpunk', '2077']],
  },
  {
    id: 'worlds', label: 'Jogos', title: ['Novos mundos.', 'Grandes jornadas.'],
    text: 'Viaje de cidades verticais a ilhas suspensas com aventuras para PlayStation, Xbox, Nintendo e PC.',
    primary: ['Explorar jogos', '/catalogo?categoria=jogos'], secondary: ['Jogos de Switch', '/catalogo?categoria=jogos&plataforma=nintendo'],
    cards: [['hogwarts-legacy', 'Hogwarts', 'LEGACY'], ['zelda-tears-of-the-kingdom', 'Zelda', 'TEARS OF THE KINGDOM'], ['marvels-spider-man-2', 'Spider-Man', '2']],
  },
  {
    id: 'gear', label: 'Consoles e acessórios', title: ['Seu setup,', 'no próximo nível.'],
    text: 'Encontre consoles, controles e periféricos para jogar do seu jeito.',
    primary: ['Ver consoles', '/catalogo?categoria=consoles'], secondary: ['Ver acessórios', '/catalogo?categoria=acessorios'],
    cards: [['xbox-series-x', 'Xbox', 'SERIES X'], ['playstation-5', 'PlayStation', '5 SLIM'], ['nintendo-switch-oled', 'Nintendo', 'SWITCH OLED']],
  },
]

function CoverStack({ slide, initial }) {
  return (
    <motion.div className="cover-stack" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.36 }} aria-hidden="true">
      {slide.cards.map(([id, title, subtitle], index) => {
        const product = productsById[id]
        return <div className={'hero-cover cover-' + index} key={id}>
          <img src={product.image} alt="" fetchPriority={initial && index === 1 ? 'high' : 'auto'} />
          <div className="cover-copy"><span>{title}</span><small>{subtitle}</small></div>
        </div>
      })}
    </motion.div>
  )
}

export default function Hero() {
  const [active, setActive] = useState(0)
  const scope = useRef(null)
  const art = useRef(null)
  const slide = slides[active]
  const changeSlide = (offset) => setActive((current) => (current + offset + slides.length) % slides.length)

  useEffect(() => {
    const conditions = gsap.matchMedia()
    conditions.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to(art.current, {
        y: 36,
        ease: 'none',
        scrollTrigger: { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    })
    return () => conditions.revert()
  }, [])

  return (
    <section className={'hero hero-' + slide.id} ref={scope} aria-roledescription="carrossel" aria-label="Destaques da loja">
      <div className="hero-background" aria-hidden="true"/>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <AnimatePresence mode="wait">
            <motion.div key={slide.id} initial={{ opacity: 0.55, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.23 }} className="hero-message">
              <p className="eyebrow hero-label"><Zap size={14} fill="currentColor" aria-hidden="true"/> {slide.label}</p>
              <h1 id="hero-title">{slide.title[0]} <em>{slide.title[1]}</em></h1>
              <p className="hero-description">{slide.text}</p>
              <div className="hero-actions">
                <Link className="button primary" to={slide.primary[1]}><Gamepad2 size={19} />{slide.primary[0]}</Link>
                <Link className="button secondary" to={slide.secondary[1]}><Tag size={17} />{slide.secondary[0]}</Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hero-art" ref={art}>
          <span className="orbit orbit-one" aria-hidden="true"/><span className="orbit orbit-two" aria-hidden="true"/>
          <AnimatePresence mode="wait"><CoverStack key={slide.id} slide={slide} initial={active === 0} /></AnimatePresence>
        </div>
        <div className="hero-controls" aria-label="Navegação dos destaques" onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault()
            changeSlide(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}>
          <span className="slide-count" aria-live="polite"><strong>0{active + 1}</strong> / 0{slides.length}</span>
          <div className="slide-indicators">
            {slides.map((item, index) => <button key={item.id} type="button" aria-label={'Mostrar destaque ' + (index + 1)} aria-current={index === active ? 'true' : undefined} onClick={() => setActive(index)}><span/></button>)}
          </div>
          <div className="slide-arrows">
            <button className="icon-button" type="button" aria-label="Destaque anterior" onClick={() => changeSlide(-1)}><ChevronLeft size={18}/></button>
            <button className="icon-button" type="button" aria-label="Próximo destaque" onClick={() => changeSlide(1)}><ChevronRight size={18}/></button>
          </div>
        </div>
      </div>
    </section>
  )
}
