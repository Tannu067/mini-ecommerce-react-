import { useEffect, useMemo, useState } from 'react';
import { fetchProducts } from '../api/productsApi';

export function useProducts() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('none'); // 'price-asc' | 'price-desc'

  useEffect(() => {
    let cancelled = false;
    fetchProducts()
      .then(products => {
        if (!cancelled) {
          setAllProducts(products);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message || 'Failed to load products');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const set = new Set(allProducts.map(p => p.category));
    return ['all', ...Array.from(set)];
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }

    if (category !== 'all') {
      list = list.filter(p => p.category === category);
    }

    if (sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [allProducts, search, category, sort]);

  const clearFilters = () => {
    setSearch('');
    setCategory('all');
    setSort('none');
  };

  return {
    loading,
    error,
    products: filteredProducts,
    categories,
    search,
    category,
    sort,
    setSearch,
    setCategory,
    setSort,
    clearFilters,
  };
}
