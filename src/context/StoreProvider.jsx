import { useEffect, useReducer, useRef, useState } from 'react'
import { productsById } from '../data/products'
import { StoreContext } from './store'

const key = 'next-level.store.v1'
const orderKey = 'next-level.order.v1'
const emptyStore = { cart: {}, favorites: [] }

function init() {
  try {
    const saved = JSON.parse(localStorage.getItem(key)) ?? emptyStore
    const cart = Object.fromEntries(Object.entries(saved.cart ?? {}).filter(([id, quantity]) =>
      Object.hasOwn(productsById, id) && productsById[id].stock && Number.isInteger(quantity) && quantity > 0,
    ).map(([id, quantity]) => [id, Math.min(quantity, productsById[id].stock)]))
    const favorites = Array.isArray(saved.favorites)
      ? [...new Set(saved.favorites.filter((id) => Object.hasOwn(productsById, id)))]
      : []
    return { cart, favorites }
  } catch {
    return emptyStore
  }
}

function readOrder() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(orderKey))
    return saved?.id && Array.isArray(saved.items) ? saved : null
  } catch {
    return null
  }
}

function reducer(state, action) {
  const { id, quantity } = action
  switch (action.type) {
    case 'favorite':
      return {
        ...state,
        favorites: state.favorites.includes(id)
          ? state.favorites.filter((favorite) => favorite !== id)
          : [...state.favorites, id],
      }
    case 'clear':
      return { ...state, cart: {} }
    case 'add':
    case 'quantity': {
      const target = action.type === 'add' ? (state.cart[id] ?? 0) + quantity : quantity
      const allowed = Math.min(productsById[id].stock, target)
      const cart = { ...state.cart }
      if (allowed > 0) cart[id] = allowed
      else delete cart[id]
      return { ...state, cart }
    }
    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, init)
  const [cartOpen, setCartOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [order, setOrder] = useState(readOrder)
  const toastTimer = useRef(null)
  const items = Object.entries(state.cart).map(([id, quantity]) => ({ product: productsById[id], quantity }))
  const totalCount = items.reduce((total, { quantity }) => total + quantity, 0)
  const subtotal = items.reduce((total, { product, quantity }) => total + product.price * quantity, 0)

  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(state)) } catch { /* A sessão atual continua em memória. */ }
  }, [state])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  function announce(message) {
    window.clearTimeout(toastTimer.current)
    setToast({ message, key: performance.now() })
    toastTimer.current = window.setTimeout(() => setToast(null), 2900)
  }

  function addItem(product, quantity = 1) {
    if ((state.cart[product.id] ?? 0) >= product.stock) {
      announce('Limite de disponibilidade atingido.')
      return
    }
    dispatch({ type: 'add', id: product.id, quantity })
    announce('Produto adicionado ao carrinho.')
  }

  function toggleFavorite(product) {
    const wasSaved = state.favorites.includes(product.id)
    dispatch({ type: 'favorite', id: product.id })
    announce(wasSaved ? 'Produto removido dos favoritos.' : 'Produto salvo nos favoritos.')
  }

  function completeOrder(delivery) {
    if (!items.length) return
    const order = {
      id: 'NL-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
      items: items.map(({ product, quantity }) => ({ name: product.name, id: product.id, price: product.price, quantity })),
      subtotal,
      delivery,
      total: subtotal + delivery.price,
    }
    setOrder(order)
    try { sessionStorage.setItem(orderKey, JSON.stringify(order)) } catch { /* O resumo continua em memória. */ }
    dispatch({ type: 'clear' })
  }

  return (
    <StoreContext.Provider value={{
      ...state, items, subtotal, totalCount, order, cartOpen, setCartOpen, toast, addItem, toggleFavorite, completeOrder,
      setQuantity: (id, quantity) => dispatch({ type: 'quantity', id, quantity }),
      clearCart: () => dispatch({ type: 'clear' }),
    }}>{children}</StoreContext.Provider>
  )
}
