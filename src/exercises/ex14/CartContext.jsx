import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])

  const addToCart = (dish) => {
    setCartItems((prev) => [...prev, dish])
  }

  const removeFromCart = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index))
  }

  const clearCart = () => {
    setCartItems([])
  }

  // recalculated whenever cartItems changes -> real-time count & value
  const totalCount = cartItems.length
  const totalValue = useMemo(
    () => cartItems.reduce((sum, item) => sum + parseFloat(item.price), 0),
    [cartItems]
  )

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    totalCount,
    totalValue,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  return useContext(CartContext)
}
