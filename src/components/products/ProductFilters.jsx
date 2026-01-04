function prettyCategory(cat) {
  if (cat === 'all') return 'All categories';
  if (!cat) return '';
  return cat.charAt(0).toUpperCase() + cat.slice(1);
}

function ProductFilters({
  search,
  category,
  sort,
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onClear,
}) {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {categories.map(cat => (
            <option key={cat} value={cat}>
            {prettyCategory(cat)}
            </option>
        ))}

      </select>

      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="none">Sort by price</option>
        <option value="price-asc">Low → High</option>
        <option value="price-desc">High → Low</option>
      </select>

      <button type="button" onClick={onClear}>
        Clear filters
      </button>
    </div>
  );
}

export default ProductFilters;
