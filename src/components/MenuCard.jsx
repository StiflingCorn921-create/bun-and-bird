import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from './Badge';
import { Button } from './Button';
import { FoodImage } from './FoodImage';
import { siteContent } from '../data/siteContent';
import { useCart } from '../context/CartContext';
import { CartItem } from '../models/CartItem';
import { Combo } from '../models/Combo';

export function MenuCard({ item }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const cartItem = new CartItem({
      menuItem: item,
      quantity: 1,
      selectedAddOns: [],
    });

    addItem(cartItem);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  const isCombo = item instanceof Combo;
  const currency = siteContent.common.currencySymbol;

  return (
    <article className="group bg-cream-light border border-charcoal/10 hover:border-ketchup/40 rounded-2xl p-5 flex flex-col justify-between shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
      <div className="space-y-3.5">
        <Link
          to={`/menu/${item.id}`}
          className="block relative aspect-4/3 w-full rounded-xl bg-cream overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup"
        >
          <FoodImage
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            containerClassName="w-full h-full"
          />

          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/20 transition-colors duration-200 flex items-end justify-end p-3">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-cream-light/95 text-charcoal text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
              {siteContent.menu.detailsBtn}
            </span>
          </div>

          {isCombo && (
            <div className="absolute top-2.5 right-2.5">
              <Badge variant="ketchup">
                {siteContent.itemDetails.comboSavingsPrefix}
                {currency}
                {item.getSavings()}
              </Badge>
            </div>
          )}
        </Link>

        {Array.isArray(item.tags) && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Badge
                key={tag}
                variant={tag === 'best seller' ? 'mustard' : tag === 'spicy' ? 'ketchup' : 'neutral'}
              >
                {siteContent.menu.tagLabels[tag] || tag}
              </Badge>
            ))}
          </div>
        )}

        <div>
          <Link
            to={`/menu/${item.id}`}
            className="block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup rounded-md"
          >
            <h3 className="text-lg sm:text-xl font-bold text-charcoal group-hover:text-ketchup transition-colors duration-200 line-clamp-1">
              {item.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-sm text-charcoal-muted line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {isCombo && Array.isArray(item.includedItems) && item.includedItems.length > 0 && (
          <div className="text-xs text-charcoal bg-cream px-3 py-2 rounded-xl border border-charcoal/10 line-clamp-1">
            <span className="font-bold">{siteContent.itemDetails.includedItemsTitle} </span>
            {item.includedItems.map((inc) => inc.name).join(siteContent.common.separator)}
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-charcoal/10 flex items-center justify-between gap-3">
        <div>
          <span className="text-xs text-charcoal-muted block font-semibold uppercase tracking-wide">
            {siteContent.itemDetails.priceLabel}
          </span>
          <span className="text-xl sm:text-2xl font-extrabold text-ketchup">
            {currency}
            {item.price.toFixed(2)}
          </span>
        </div>

        <Button
          type="button"
          size="sm"
          variant={justAdded ? 'secondary' : 'primary'}
          onClick={handleQuickAdd}
          ariaLabel={`${siteContent.menu.addToCartBtn} ${item.name}`}
        >
          {justAdded ? (
            <span className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {siteContent.menu.justAddedFeedback}
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              {siteContent.menu.addToCartBtn}
            </span>
          )}
        </Button>
      </div>
    </article>
  );
}
