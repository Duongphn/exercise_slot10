import Theme from './Theme'
import DishesList from './DishesList'
import Cart from './Cart'
import { CartProvider } from './CartContext'

// Exercise 14: useContext hook
function Exercise14() {
  return (
    <div>
      <h2>Exercise 14 — useContext</h2>
      <div className="grid">
        <Theme />
        <div className="card">
          <h3>2. Cart Application (useContext)</h3>
          <CartProvider>
            <div className="cart-layout">
              <DishesList />
              <Cart />
            </div>
          </CartProvider>
        </div>
      </div>
    </div>
  )
}

export default Exercise14
