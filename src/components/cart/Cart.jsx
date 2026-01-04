import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';

function Cart() {
  const {
    items,
    removeItem,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  return (
    <div className="cart">
      <h2>Cart</h2>
      <p>Total items: {totalItems}</p>
      <p>Total price: ₹{totalPrice}</p>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {items.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeItem}
                onQuantityChange={updateQuantity}
              />
            ))}
          </ul>
          <button type="button" onClick={clearCart}>
            Clear cart
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
