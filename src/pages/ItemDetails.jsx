import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allMenuItemsMap } from '../data';
import { siteContent } from '../data/siteContent';
import { useCart } from '../context/CartContext';
import { CartItem } from '../models/CartItem';
import { Combo } from '../models/Combo';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { QuantitySelector } from '../components/QuantitySelector';
import { FoodImage } from '../components/FoodImage';
import { EmptyState } from '../components/EmptyState';

export default function ItemDetails() {
  const { id } = useParams();
  const { addItem } = useCart();

  const item = useMemo(() => allMenuItemsMap.get(id), [id]);

  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [notification, setNotification] = useState(false);

  if (!item) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <EmptyState
          icon="search"
          title={siteContent.itemDetails.notFoundTitle}
          subtitle={siteContent.itemDetails.notFoundSubtitle}
          actionLabel={siteContent.itemDetails.backToMenuBtn}
          actionTo="/menu"
        />
      </div>
    );
  }

  const isCombo = item instanceof Combo;
  const currency = siteContent.common.currencySymbol;

  const addOnsTotal = selectedAddOns.reduce((sum, a) => sum + (Number(a.price) || 0), 0);
  const unitPrice = item.price + addOnsTotal;
  const totalPrice = unitPrice * quantity;

  const handleToggleAddOn = (addOn) => {
    setSelectedAddOns((prev) => {
      const exists = prev.some((a) => a.id === addOn.id);
      if (exists) {
        return prev.filter((a) => a.id !== addOn.id);
      }
      return [...prev, addOn];
    });
  };

  const handleAddToCart = () => {
    const cartItem = new CartItem({
      menuItem: item,
      quantity,
      selectedAddOns: [...selectedAddOns],
    });

    addItem(cartItem);
    setNotification(true);
    setTimeout(() => {
      setNotification(false);
    }, 2200);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
      <div className="mb-6">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-ketchup hover:text-ketchup-hover transition-colors duration-200 cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>{siteContent.itemDetails.backBtn}</span>
        </Link>
      </div>

      <div className="bg-cream-light border border-charcoal/10 rounded-3xl p-6 sm:p-10 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col items-center space-y-4">
            <div className="w-full aspect-square rounded-2xl bg-cream border border-charcoal/10 overflow-hidden shadow-md">
              <FoodImage
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
            </div>

            {Array.isArray(item.tags) && item.tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2">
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
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
                {item.name}
              </h1>
              <p className="mt-3 text-base text-charcoal-muted leading-relaxed">
                {item.description}
              </p>
            </div>

            {isCombo && (
              <div className="bg-cream border border-mustard/40 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <Badge variant="ketchup">
                    {siteContent.itemDetails.comboSavingsPrefix}
                    {currency}
                    {item.getSavings()}
                  </Badge>
                  <span className="text-xs sm:text-sm font-semibold text-charcoal-muted">
                    {siteContent.itemDetails.comboTotalValuePrefix}
                    {currency}
                    {item.getTotalValue()}
                  </span>
                </div>

                {Array.isArray(item.includedItems) && item.includedItems.length > 0 && (
                  <div>
                    <h4 className="text-sm font-bold text-charcoal mb-2">
                      {siteContent.itemDetails.includedItemsTitle}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-charcoal">
                      {item.includedItems.map((inc) => (
                        <li key={inc.id} className="flex items-center gap-2">
                          <span className="font-medium">{inc.name}</span>
                          <span className="text-charcoal-muted ml-auto font-bold">
                            {currency}
                            {inc.price.toFixed(2)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {Array.isArray(item.addOns) && item.addOns.length > 0 && (
              <div className="space-y-3 pt-2">
                <div>
                  <h3 className="text-base font-bold text-charcoal">
                    {siteContent.itemDetails.addOnsTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted">
                    {siteContent.itemDetails.addOnsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.addOns.map((addOn) => {
                    const isChecked = selectedAddOns.some((a) => a.id === addOn.id);
                    return (
                      <label
                        key={addOn.id}
                        className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-colors duration-150 ${
                          isChecked
                            ? 'border-ketchup bg-cream'
                            : 'border-charcoal/10 bg-cream-light hover:border-charcoal/25'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleAddOn(addOn)}
                            className="w-4 h-4 text-ketchup accent-ketchup rounded focus:ring-ketchup cursor-pointer"
                          />
                          <span className="text-xs sm:text-sm font-bold text-charcoal">
                            {addOn.name}
                          </span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-ketchup whitespace-nowrap">
                          {siteContent.common.plus}
                          {currency}
                          {addOn.price}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-charcoal/10 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-charcoal-muted block font-semibold uppercase tracking-wide">
                    {siteContent.itemDetails.priceLabel}
                  </span>
                  <span className="text-3xl font-extrabold text-ketchup">
                    {currency}
                    {totalPrice.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="text-xs sm:text-sm font-bold text-charcoal-muted hidden sm:inline">
                    {siteContent.itemDetails.quantityLabel}:
                  </span>
                  <QuantitySelector
                    quantity={quantity}
                    onIncrease={() => setQuantity((q) => q + 1)}
                    onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                  />
                </div>
              </div>

              {notification && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl text-center font-bold text-sm flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{siteContent.itemDetails.addedNotification}</span>
                </div>
              )}

              <Button
                type="button"
                size="lg"
                variant="primary"
                className="w-full"
                onClick={handleAddToCart}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span>{siteContent.itemDetails.addToCartBtn}</span>
                <span>{siteContent.common.bullet}</span>
                <span>
                  {currency}
                  {totalPrice.toFixed(2)}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
