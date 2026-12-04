import Brand from './Brand'

export default function Footer() {
  return <footer className="site-footer"><div className="shell footer-inner">
    <Brand small />
    <span>© 2026 · Projeto conceitual</span>
    <span>Desenvolvido por <a href="https://nyx-studio-eight.vercel.app/" target="_blank" rel="noreferrer">Nyx Studio</a></span>
  </div></footer>
}
