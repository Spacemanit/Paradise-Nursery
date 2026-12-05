import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { decrement, increment, removeFromCart } from '../store/CartSlice.jsx'

function CartItem() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector((state) => state.cart.items)
  const items = Object.values(cartItems)
  const totalCount = items.reduce((total, item) => total + item.quantity, 0)
  const totalCost = items.reduce((total, item) => total + item.price * item.quantity, 0)
  const [checkoutMessage, setCheckoutMessage] = useState('')

  const handleCheckout = () => {
    setCheckoutMessage('Checkout feature is coming soon!')
    setTimeout(() => {
      setCheckoutMessage('')
      navigate('/products') // Navigate to products or wherever appropriate
    }, 2000)
  }

  return (
    <main className="p-5">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Shopping Cart ({totalCount} plants)</h1>
        <button type="button" className="rounded bg-gray-600 px-4 py-2 font-bold text-white" onClick={() => navigate('/products')}>
          Continue Shopping
        </button>
      </div>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {items.map((item) => (
            <article key={item.id} className="mb-4 flex flex-wrap items-center gap-4 rounded border p-4">
              <img src={item.image} alt={item.name} className="h-24 w-24 object-cover" />
              <div className="flex-1">
                <h2 className="font-bold">{item.name}</h2>
                <p>Unit price: ${item.price.toFixed(2)}</p>
                <p className="font-bold">Item total: ${(item.price * item.quantity).toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" aria-label={`Decrease ${item.name}`} className="rounded bg-gray-200 px-3 py-1" onClick={() => dispatch(decrement(item.id))}>−</button>
                <span className="min-w-6 text-center font-bold">{item.quantity}</span>
                <button type="button" aria-label={`Increase ${item.name}`} className="rounded bg-gray-200 px-3 py-1" onClick={() => dispatch(increment(item.id))}>+</button>
                <button type="button" className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => dispatch(removeFromCart(item.id))}>Delete</button>
              </div>
            </article>
          ))}

          <div className="mt-6 flex items-center justify-between border-t pt-4">
            <strong className="text-xl">Total: ${totalCost.toFixed(2)}</strong>
            <button type="button" className="rounded bg-green-700 px-5 py-2 font-bold text-white" onClick={handleCheckout}>
              Checkout
            </button>
          </div>

          {checkoutMessage && <p className="mt-4 text-center text-green-500">{checkoutMessage}</p>}
        </div>
      )}
    </main>
  )
}

export default CartItem
