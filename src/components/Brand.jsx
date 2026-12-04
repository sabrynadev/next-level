import { Link } from 'react-router-dom'

export default function Brand({ small = false }) {
  return (
    <Link to="/" className={'brand' + (small ? ' brand-small' : '')} aria-label="NEXT LEVEL, página inicial">
      <span className="brand-mark" aria-hidden="true"><i/><i/></span>
      <span className="brand-text" aria-hidden="true">NEXT<span>LEVEL</span></span>
      {!small && <span className="brand-caption" aria-hidden="true">GAMING STORE</span>}
    </Link>
  )
}
