import { dishes } from './dishes'
import { useCart } from './CartContext'

function DishesList() {
  const { addToCart, totalCount, totalValue } = useCart()

  return (
    <div>
      <div className="cart-summary">
        Cart: {totalCount} item(s) — ${totalValue.toFixed(2)}
      </div>
      <div className="dishes">
        {dishes.map((dish) => (
          <div key={dish.id} className="dish">
            <div className="dish-info">
              <strong>{dish.name}</strong>
              {dish.label && <span className="badge">{dish.label}</span>}
              <span className="price">${dish.price}</span>
            </div>
            <p className="muted small">{dish.description}</p>
            <button onClick={() => addToCart(dish)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DishesList
