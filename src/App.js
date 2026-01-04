import Cart from './components/cart/Cart';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import ProductList from './components/products/ProductList';
import './styles/globals.css';
import './styles/layout.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <section className="products-section">
          <ProductList />
        </section>
        <aside className="cart-section">
          <Cart />
        </aside>
      </main>
      <Footer />
    </div>
  );
}

export default App;

