import { lazy, Suspense, useLayoutEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Check } from 'lucide-react'
import { useStore } from './context/store'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import NotFound from './pages/NotFound'

const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const Product = lazy(() => import('./pages/Product'))
const Favorites = lazy(() => import('./pages/Favorites'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout').then(({ Checkout }) => ({ default: Checkout })))
const OrderSuccess = lazy(() => import('./pages/Checkout').then(({ OrderSuccess }) => ({ default: OrderSuccess })))

export default function App() {
  const { pathname } = useLocation()
  const { toast } = useStore()
  const { scrollYProgress } = useScroll()
  const main = useRef(null)
  const previous = useRef(pathname)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    if (previous.current !== pathname && !document.querySelector('dialog[open]')) main.current?.focus({ preventScroll: true })
    previous.current = pathname
  }, [pathname])
  return (
    <>
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <Header />
      <main id="main-content" tabIndex={-1} ref={main}>
        <motion.div key={pathname} initial={{ opacity: 0.65 }} animate={{ opacity: 1 }} transition={{ duration: 0.22 }}>
          <Suspense fallback={<div className="shell page-loading" role="status">Carregando página…</div>}>
            <Routes>
              <Route index element={<Home/>}/>
              <Route path="catalogo" element={<Catalog/>}/>
              <Route path="produto/:id" element={<Product/>}/>
              <Route path="favoritos" element={<Favorites/>}/>
              <Route path="carrinho" element={<Cart/>}/>
              <Route path="checkout" element={<Checkout/>}/>
              <Route path="pedido" element={<OrderSuccess/>}/>
              <Route path="*" element={<NotFound/>}/>
            </Routes>
          </Suspense>
        </motion.div>
      </main>
      <Footer />
      <CartDrawer />
      <div className="toast-layer" role="status" aria-live="polite">
        <AnimatePresence>{toast && <motion.div className="toast" key={toast.key} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          exit={{ y: 8, opacity: 0 }}><Check size={18} aria-hidden="true"/>{toast.message}</motion.div>}</AnimatePresence>
      </div>
    </>
  )
}
