import { memo } from 'react';
import { useCart } from '../../context/CartContext';

function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function ProductCard({ product }) {
  const { addItem } = useCart();
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <h3>{product.name}</h3>
      <p className="product-category">{capitalize(product.category)}</p>
      <p className="product-price">₹{product.price}</p>
      <p className={`product-stock ${outOfStock ? 'out' : 'in'}`}>
        {outOfStock ? 'Out of stock' : `In stock: ${product.stock}`}
      </p>
      <button
        disabled={outOfStock}
        onClick={() => addItem(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

export default memo(ProductCard);
