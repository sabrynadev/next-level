import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { useStore } from '../context/store'
import { categories, discount, products, productsById } from '../data/products'
import { usePageTitle } from '../hooks/usePageTitle'
import { Breadcrumb, DemoNote, Quantity } from '../components/Common'
import { FavoriteButton, Price, ProductGrid, ProductImage } from '../components/ProductCard'
import NotFound from './NotFound'

function ProductPage({ product }) {
  usePageTitle(product.name, product.description)
  const { addItem, cart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const images = [product.image, ...(product.gallery ?? [])]
  const remaining = product.stock - (cart[product.id] ?? 0)
  const nextQuantity = Math.min(quantity, Math.max(remaining, 1))
  const off = discount(product)
  const related = products.filter((item) => item.id !== product.id && item.category === product.category)
    .sort((a, b) => Number(b.platform === product.platform) - Number(a.platform === product.platform)).slice(0, 4)

  return (
    <section className="shell page-shell">
      <Breadcrumb items={[{ name: 'Catálogo', to: '/catalogo' }, { name: categories[product.category], to: '/catalogo?categoria=' + product.category }, { name: product.name }]}/>
      <div className="product-detail">
        <div className={'product-gallery ' + (product.category === 'jogos' ? 'game-gallery' : '')}>
          <ProductImage product={product} eager src={images[activeImage]} className="detail-image"/>
          {images.length > 1 && <div className="product-thumbnails" aria-label="Galeria do produto">
            {images.map((src, index) => <button type="button" key={src} aria-label={'Ver imagem ' + (index + 1)} aria-pressed={index === activeImage} onClick={() => setActiveImage(index)}>
              <img src={src} alt=""/>
            </button>)}
          </div>}
        </div>
        <div className="detail-info">
          <span className={'edition ' + product.platform}>{product.edition}</span>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <div className="detail-price"><Price product={product}/>{off > 0 && <span className="product-badge inline-badge">−{off}%</span>}</div>
          <p className={'stock-status ' + (product.stock ? 'in-stock' : '')}>{product.stock ? 'Disponível na demonstração' : 'Indisponível na demonstração'}</p>
          {product.stock > 0 && remaining === 0 && <p className="stock-status">Todas as unidades disponíveis já estão no carrinho.</p>}
          <div className="detail-actions">
            {remaining > 0 && <Quantity value={nextQuantity} max={remaining} name={product.name} onChange={setQuantity}/>}
            <button type="button" className="button primary" disabled={remaining === 0} onClick={() => addItem(product, nextQuantity)}><ShoppingBag size={18}/> Adicionar ao carrinho</button>
            <FavoriteButton product={product}/>
          </div>
          <DemoNote />
          <section className="specs" aria-labelledby="spec-title">
            <h2 id="spec-title">Especificações técnicas</h2>
            <dl>{Object.entries(product.specs).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </section>
        </div>
      </div>
      <section className="related" aria-labelledby="related-title">
        <div className="section-heading"><h2 id="related-title">Produtos relacionados</h2></div>
        <ProductGrid products={related}/>
      </section>
    </section>
  )
}

export default function Product() {
  const { id } = useParams()
  return Object.hasOwn(productsById, id) ? <ProductPage product={productsById[id]} key={id}/> : <NotFound />
}
