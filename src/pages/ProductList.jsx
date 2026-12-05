import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/CartSlice.jsx'

export const plantCategories = {
  'Air Purifying': [
    { id: 1, name: 'Snake Plant', price: 19.99, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400' },
    { id: 2, name: 'Spider Plant', price: 29.99, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400' },
    { id: 3, name: 'Peace Lily', price: 39.99, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b19?w=400' },
    { id: 4, name: 'Boston Fern', price: 24.99, image: 'https://images.unsplash.com/photo-1610630879218-f9dc0daefb20?w=400' },
    { id: 5, name: 'Rubber Plant', price: 34.99, image: 'https://images.unsplash.com/photo-1604762512526-b7ceabd6e4e0?w=400' },
    { id: 6, name: 'Aloe Vera', price: 17.99, image: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400' },
  ],
  'Low Light': [
    { id: 7, name: 'ZZ Plant', price: 27.99, image: 'https://images.unsplash.com/photo-1604762524889-3e2fcc145c4a?w=400' },
    { id: 8, name: 'Golden Pothos', price: 21.99, image: 'https://images.unsplash.com/photo-1597055181300-e3633a917c9c?w=400' },
    { id: 9, name: 'Cast Iron Plant', price: 31.99, image: 'https://images.unsplash.com/photo-1614594575810-6bb676f28c92?w=400' },
    { id: 10, name: 'Chinese Evergreen', price: 28.99, image: 'https://images.unsplash.com/photo-1607401421551-44f3a8e2dc24?w=400' },
    { id: 11, name: 'Heartleaf Philodendron', price: 25.99, image: 'https://images.unsplash.com/photo-1620127637666-7cf31b3e5b80?w=400' },
    { id: 12, name: 'Dracaena', price: 36.99, image: 'https://images.unsplash.com/photo-1603436326446-74c7ed22ea3d?w=400' },
  ],
  'Tropical': [
    { id: 13, name: 'Monstera', price: 44.99, image: 'https://images.unsplash.com/photo-1614594575810-6bb676f28c92?w=400' },
    { id: 14, name: 'Bird of Paradise', price: 49.99, image: 'https://images.unsplash.com/photo-1597055181300-e3633a917c9c?w=400' },
    { id: 15, name: 'Calathea', price: 32.99, image: 'https://images.unsplash.com/photo-1610630879218-f9dc0daefb20?w=400' },
    { id: 16, name: 'Fiddle Leaf Fig', price: 54.99, image: 'https://images.unsplash.com/photo-1604762512526-b7ceabd6e4e0?w=400' },
    { id: 17, name: 'Anthurium', price: 42.99, image: 'https://images.unsplash.com/photo-1593482892290-f54927ae2b19?w=400' },
    { id: 18, name: 'Jade Pothos', price: 26.99, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400' },
  ],
}

function ProductList() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  return (
    <main className="p-5">
      <h1 className="mb-6 text-3xl font-bold">Our Plants</h1>
      {Object.entries(plantCategories).map(([category, plants]) => (
        <section key={category} className="mb-10">
          <h2 className="mb-4 text-2xl font-bold text-green-800">{category}</h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {plants.map((plant) => {
              const inCart = Boolean(cartItems[plant.id])
              return (
                <article key={plant.id} className="flex flex-col items-center rounded-lg border p-5 shadow-sm">
                  <img src={plant.image} alt={plant.name} className="mb-4 h-40 w-full object-cover" />
                  <h3 className="font-bold">{plant.name}</h3>
                  <p className="my-2 font-bold text-green-700">${plant.price.toFixed(2)}</p>
                  <button
                    type="button"
                    disabled={inCart}
                    className="mt-2 rounded bg-blue-600 px-4 py-2 font-bold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                    onClick={() => dispatch(addToCart(plant))}
                  >
                    {inCart ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </article>
              )
            })}
          </div>
        </section>
      ))}
    </main>
  )
}

export default ProductList
