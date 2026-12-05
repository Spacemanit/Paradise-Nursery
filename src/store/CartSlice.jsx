import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: {},
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const id = action.payload.id
      state.items[id] = state.items[id]
        ? { ...action.payload, quantity: state.items[id].quantity + 1 }
        : { ...action.payload, quantity: 1 }
    },
    increment(state, action) {
      const item = state.items[action.payload]
      if (item) item.quantity += 1
    },
    decrement(state, action) {
      const item = state.items[action.payload]
      if (!item) return
      if (item.quantity <= 1) delete state.items[action.payload]
      else item.quantity -= 1
    },
    removeFromCart(state, action) {
      delete state.items[action.payload]
    },
  },
})

export const { addToCart, increment, decrement, removeFromCart } = cartSlice.actions
export default cartSlice.reducer
