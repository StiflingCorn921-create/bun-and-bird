import { useState, useMemo } from 'react';
import { siteContent } from '../data/siteContent';
import { categories, allMenuItems } from '../data';
import { menuService } from '../services/menuService';
import { MenuCard } from '../components/MenuCard';
import { CategoryTabs } from '../components/CategoryTabs';
import { SearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';
import { SectionHeading } from '../components/SectionHeading';

const TAG_OPTIONS = ['all', 'best seller', 'spicy', 'new', 'vegetarian-friendly'];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [sortOption, setSortOption] = useState('default');

  const filteredItems = useMemo(() => {
    return menuService.searchAndFilter({
      items: allMenuItems,
      query: searchQuery,
      categoryId: selectedCategory,
      activeTag: selectedTag === 'all' ? null : selectedTag,
      sortBy:
        sortOption === 'priceAsc'
          ? 'price-asc'
          : sortOption === 'priceDesc'
          ? 'price-desc'
          : sortOption === 'nameAsc'
          ? 'alpha-asc'
          : 'featured',
    });
  }, [selectedCategory, searchQuery, selectedTag, sortOption]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedTag('all');
    setSortOption('default');
  };

  const resultsCountText =
    filteredItems.length === 1
      ? siteContent.menu.resultsCountSingle
      : siteContent.menu.resultsCountPlural.replace('{count}', filteredItems.length);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 w-full">
      <SectionHeading
        title={siteContent.menu.title}
        subtitle={siteContent.menu.subtitle}
      />

      <div className="bg-cream-light border border-charcoal/10 rounded-2xl p-5 sm:p-6 shadow-md space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              onClear={() => setSearchQuery('')}
            />
          </div>

          <div className="md:col-span-4 flex items-center justify-end gap-2.5">
            <label htmlFor="menu-sort" className="text-xs sm:text-sm font-bold text-charcoal whitespace-nowrap">
              {siteContent.menu.sortLabel}
            </label>
            <select
              id="menu-sort"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full md:w-auto px-4 py-3 rounded-xl bg-cream border border-charcoal/15 font-bold text-sm text-charcoal focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20 transition-colors duration-200 cursor-pointer"
            >
              <option value="default">{siteContent.menu.sortOptions.default}</option>
              <option value="priceAsc">{siteContent.menu.sortOptions.priceAsc}</option>
              <option value="priceDesc">{siteContent.menu.sortOptions.priceDesc}</option>
              <option value="nameAsc">{siteContent.menu.sortOptions.nameAsc}</option>
            </select>
          </div>
        </div>

        <div className="border-t border-charcoal/10 pt-4">
          <CategoryTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-charcoal/10 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {TAG_OPTIONS.map((tag) => {
              const isSelected = selectedTag === tag;
              const label = siteContent.menu.tagLabels[tag] || tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
                    isSelected
                      ? 'bg-charcoal text-cream shadow-xs'
                      : 'bg-cream text-charcoal border border-charcoal/15 hover:border-ketchup/40 hover:text-ketchup'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <span className="text-xs sm:text-sm font-semibold text-charcoal-muted">
            {resultsCountText}
          </span>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <EmptyState
          icon="search"
          title={siteContent.menu.emptyTitle}
          subtitle={siteContent.menu.emptySubtitle}
          actionLabel={siteContent.menu.resetFiltersBtn}
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
