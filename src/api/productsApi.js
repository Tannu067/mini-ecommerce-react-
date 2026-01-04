export async function fetchProducts() {
  const res = await fetch('https://dummyjson.com/products?limit=20');
  const data = await res.json();
  return data.products.map(p => ({
    id: p.id,
    name: p.title,
    price: p.price,
    category: p.category,
    stock: p.stock ?? 10,
  }));
}
