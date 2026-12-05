import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Navbar() {
  const location = useLocation()
  const items = useSelector((state) => state.cart.items)
  const count = Object.values(items).reduce((total, item) => total + item.quantity, 0)

  return (
    <header className="flex items-center justify-between gap-4 bg-green-900 px-5 py-4 text-white">
      <Link to="/" className="text-xl font-bold">Paradise Nursery</Link>
      <nav className="flex items-center gap-5">
        <Link className={location.pathname === '/' ? 'underline' : ''} to="/">Home</Link>
        <Link className={location.pathname === '/products' ? 'underline' : ''} to="/products">Plants</Link>
        <Link className="flex items-center gap-2 rounded border border-white px-3 py-1" to="/cart" aria-label={`Cart with ${count} plants`}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45A2 2 0 007.1 17H19v-2H7.42a.25.25 0 01-.22-.37L8.1 13h7.45a2 2 0 001.79-1.11l3.58-6.49A1 1 0 0020.1 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2z" />
          </svg>
          <span className="rounded-full bg-white px-2 text-green-900">{count}</span>
        </Link>
      </nav>
    </header>
  )
}

export default Navbar
