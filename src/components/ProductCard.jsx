import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/store'
import { discount, formatPrice } from '../data/products'

export function ProductImage({ product, eager = false, className = '', src = product.image }) {
  const [loadedImage, setLoadedImage] = useState('')
  const [failedImage, setFailedImage] = useState('')
  const actualSrc = failedImage === src ? '/images/fallback.webp' : src
  return (
    <div className={'product-image ' + (loadedImage === actualSrc || eager ? '' : 'skeleton ') + className}>
      <img src={actualSrc} alt={'Arte ilustrativa de ' + product.name} loading={eager ? 'eager' : 'lazy'}
        decoding="async" onLoad={() => setLoadedImage(actualSrc)} onError={() => setFailedImage(src)} />
    </div>
  )
}

export function FavoriteButton({ product, className = '' }) {
  const { favorites, toggleFavorite } = useStore()
  const active = favorites.includes(product.id)
  return (
    <button type="button" className={'icon-button favorite-button ' + className} aria-pressed={active}
      aria-label={(active ? 'Remover dos favoritos: ' : 'Favoritar: ') + product.name} onClick={() => toggleFavorite(product)}>
      <Heart size={18} fill={active ? 'currentColor' : 'none'} />
    </button>
  )
}

export function Price({ product }) {
  return <div className="price"><strong>{formatPrice(product.price)}</strong>{product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}</div>
}

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useStore()
  const off = discount(product)
  const to = '/produto/' + product.id
  return (
    <motion.article className={'product-card ' + (product.category === 'jogos' ? 'game-card' : 'gear-card')}
      layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ opacity: { duration: 0.24, delay: Math.min(index, 7) * 0.035 } }}>
      <div className="card-media">
        <Link to={to} tabIndex={-1} aria-hidden="true"><ProductImage product={product}/></Link>
        {!product.stock ? <span className="product-badge sold">Indisponível</span> :
          off > 0 && <span className="product-badge">−{off}%</span>}
        <FavoriteButton product={product} />
      </div>
      <div className="card-body">
        <span className={'edition ' + product.platform}>{product.edition}</span>
        <h3><Link to={to}>{product.name}</Link></h3>
        <div className="card-bottom">
          <Price product={product}/>
          <button type="button" className="icon-button add-button" disabled={!product.stock}
            aria-label={'Adicionar ' + product.name + ' ao carrinho'} onClick={() => addItem(product)}><ShoppingBag size={17}/></button>
        </div>
      </div>
    </motion.article>
  )
}

export function ProductGrid({ products }) {
  return <div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} index={index}/>)}</div>
}
