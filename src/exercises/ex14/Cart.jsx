import { useCart } from './CartContext'

function Cart() {
  const { cartItems, removeFromCart, clearCart, totalCount, totalValue } =
    useCart()

  return (
    <div>
      <h4>Your Cart</h4>
      {cartItems.length === 0 && <p className="muted">Cart is empty.</p>}
      <ul className="list">
        {cartItems.map((item, index) => (
          <li key={index}>
            <span>
              {item.name} — ${item.price}
            </span>
            <button className="danger" onClick={() => removeFromCart(index)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p>
        Total items: <strong>{totalCount}</strong>
      </p>
      <p>
        Total value: <strong>${totalValue.toFixed(2)}</strong>
      </p>
      {cartItems.length > 0 && (
        <button className="danger" onClick={clearCart}>
          Clear Cart
        </button>
      )}
    </div>
  )
}

export default Cart
