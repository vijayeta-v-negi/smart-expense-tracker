function FilterBar({
  categoryFilter,
  setCategoryFilter,
  sortType,
  setSortType,
}) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      <select
        className="border p-2 rounded"
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
      >
        <option>All</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <select
        className="border p-2 rounded"
        value={sortType}
        onChange={(e) => setSortType(e.target.value)}
      >
        <option value="recent">Most Recent</option>
        <option value="highest">Highest Amount</option>
      </select>
    </div>
  );
}

export default FilterBar;