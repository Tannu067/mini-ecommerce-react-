function CartItem({ item, onRemove, onQuantityChange }) {
  const handleChange = (e) => {
    const value = Number(e.target.value) || 1;
    onQuantityChange(item.id, value, item.stock);
  };

  return (
    <li className="cart-item">
      <div>
        <h4>{item.name}</h4>
        <p>₹{item.price} × {item.quantity}</p>
        <p>Remaining stock: {item.stock - item.quantity}</p>

      </div>
      <div className="cart-item-actions">
        <input
          type="number"
          min="1"
          max={item.stock}
          value={item.quantity}
          onChange={handleChange}
        />
        <button type="button" onClick={() => onRemove(item.id)}>
          Remove
        </button>
      </div>
    </li>
  );
}

export default CartItem;
