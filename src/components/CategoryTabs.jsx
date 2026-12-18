import { siteContent } from '../data/siteContent';

export function CategoryTabs({ categories = [], selectedCategory = 'all', onSelectCategory }) {
  return (
    <div
      role="tablist"
      aria-label={siteContent.menu.filterCategoryAria}
      className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none select-none"
    >
      <button
        type="button"
        role="tab"
        aria-selected={selectedCategory === 'all'}
        onClick={() => onSelectCategory('all')}
        className={`px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
          selectedCategory === 'all'
            ? 'bg-ketchup text-white shadow-md'
            : 'bg-cream-light text-charcoal border border-charcoal/15 hover:border-ketchup/50 hover:text-ketchup'
        }`}
      >
        {siteContent.menu.allCategoriesLabel}
      </button>

      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
              isSelected
                ? 'bg-ketchup text-white shadow-md'
                : 'bg-cream-light text-charcoal border border-charcoal/15 hover:border-ketchup/50 hover:text-ketchup'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
