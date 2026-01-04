import './SearchAndFilter.css';

function SearchAndFilter({ filters, setFilters, categories, onClearFilters }) {
  const handleSearchChange = (e) => {
    setFilters({
      ...filters,
      search: e.target.value
    });
  };

  const handleCategoryChange = (e) => {
    setFilters({
      ...filters,
      category: e.target.value
    });
  };

  const handleSortChange = (e) => {
    setFilters({
      ...filters,
      sort: e.target.value
    });
  };

  const isFiltered = filters.search || filters.category || filters.sort !== 'none';

  return (
    <div className="search-filter-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search products by name..."
          value={filters.search}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="category-select">Category:</label>
          <select
            id="category-select"
            value={filters.category}
            onChange={handleCategoryChange}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort-select">Sort by Price:</label>
          <select
            id="sort-select"
            value={filters.sort}
            onChange={handleSortChange}
            className="filter-select"
          >
            <option value="none">None</option>
            <option value="low-to-high">Low to High</option>
            <option value="high-to-low">High to Low</option>
          </select>
        </div>

        {isFiltered && (
          <button
            className="clear-filters-btn"
            onClick={onClearFilters}
          >
            Clear All Filters
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchAndFilter;
