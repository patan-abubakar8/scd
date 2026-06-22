interface ProductFiltersProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const categories = [
  { id: 'all', label: 'ALL MATERIALS' },
  { id: 'Boards', label: 'BOARDS' },
  { id: 'Tools', label: 'TOOLS' },
  { id: 'Accessories', label: 'ACCESSORIES' },
];

export const ProductFilters = ({ 
  activeCategory, 
  onCategoryChange, 
  searchQuery, 
  onSearchChange 
}: ProductFiltersProps) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-12">
      {/* Category Pills */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-6 py-2.5 rounded-[6px] text-xs font-bold tracking-widest transition-all duration-200 border ${
              activeCategory === cat.id
                ? 'bg-text-primary text-bg border-text-primary shadow-md'
                : 'bg-card-bg text-text-secondary border-border hover:border-gold hover:text-gold'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      <div className="relative w-full max-w-[280px]">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-card-bg border border-gold/30 rounded-[6px] py-2.5 pl-11 pr-6 text-sm focus:outline-none focus:border-gold text-text-primary transition-colors placeholder:text-gray-400 font-medium"
        />
      </div>
    </div>
  );
};
