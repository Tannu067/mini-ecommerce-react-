import ProductFilters from './ProductFilters';
import ProductCard from './ProductCard';
import { useProducts } from '../../hooks/useProducts';

function ProductList() {
  const {
    loading,
    error,
    products,
    categories,
    search,
    category,
    sort,
    setSearch,
    setCategory,
    setSort,
    clearFilters,
  } = useProducts();

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <ProductFilters
        search={search}
        category={category}
        sort={sort}
        categories={categories}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        onClear={clearFilters}
      />

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="products-grid">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
