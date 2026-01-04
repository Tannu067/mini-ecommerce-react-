import { useCart } from '../../context/CartContext';

function Header() {
  const { totalItems } = useCart();

  return (
    <header className="header">
      <h1>Mini E-Commerce</h1>
      <div className="header-cart-info">
        Cart items: {totalItems}
      </div>
    </header>
  );
}

export default Header;

