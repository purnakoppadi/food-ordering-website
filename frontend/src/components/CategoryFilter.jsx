const CategoryFilter = ({ categories, selected, onSelect }) => {
  return (
    <div className="category-filter">
      <button className={`cat-btn ${selected === 'All' ? 'active' : ''}`} onClick={() => onSelect('All')}>
        All
      </button>
      {categories.map((cat) => (
        <button key={cat} className={`cat-btn ${selected === cat ? 'active' : ''}`} onClick={() => onSelect(cat)}>
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
