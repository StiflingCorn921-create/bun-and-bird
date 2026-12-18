import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { branches } from '../data';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderService, SERVICED_DELIVERY_AREAS } from '../services/orderService';
import { DELIVERY_FEE } from '../models/Cart';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { QuantitySelector } from '../components/QuantitySelector';
import { EmptyState } from '../components/EmptyState';
import { FoodImage } from '../components/FoodImage';

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeItem,
    applyPromo,
    removePromo,
    setOrderType,
    clearCart,
  } = useCart();

  const { user, isAuthenticated, openAuthModal, logout } = useAuth();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAreaId, setDeliveryAreaId] = useState(SERVICED_DELIVERY_AREAS[0]?.id || '');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [selectedBranchId, setSelectedBranchId] = useState(branches[0]?.id || '');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery / Pickup');

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState({ type: null, text: '' });
  const [errors, setErrors] = useState({});
  const [placedOrder, setPlacedOrder] = useState(null);

  const currency = siteContent.common.currencySymbol;

  useEffect(() => {
    if (user) {
      if (user.name && !customerName) setCustomerName(user.name);
      if (user.phone && !customerPhone) setCustomerPhone(user.phone);
      if (user.address && !deliveryAddress) setDeliveryAddress(user.address);
    }
  }, [user]);

  const selectedArea = SERVICED_DELIVERY_AREAS.find((a) => a.id === deliveryAreaId);
  const availableBranches =
    cart.orderType === 'delivery' && selectedArea
      ? branches.filter((b) => b.region === selectedArea.region)
      : branches;

  const handleAreaChange = (areaId) => {
    setDeliveryAreaId(areaId);
    const area = SERVICED_DELIVERY_AREAS.find((a) => a.id === areaId);
    if (area && area.branchId) {
      setSelectedBranchId(area.branchId);
    }
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    const success = applyPromo(promoInput);
    if (success) {
      setPromoMessage({
        type: 'success',
        text: siteContent.cart.promoSuccessMsg,
      });
      setPromoInput('');
    } else {
      setPromoMessage({
        type: 'error',
        text: siteContent.cart.promoInvalidMsg,
      });
    }
  };

  const handleRemovePromo = () => {
    removePromo();
    setPromoMessage({ type: null, text: '' });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isAuthenticated) {
      newErrors.auth = siteContent.checkout.validationErrors.authRequired;
      setErrors(newErrors);
      openAuthModal('login');
      return false;
    }

    if (!customerName.trim()) {
      newErrors.name = siteContent.checkout.validationErrors.nameRequired;
    }

    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (!customerPhone.trim()) {
      newErrors.phone = siteContent.checkout.validationErrors.phoneRequired;
    } else if (cleanPhone.length < 10) {
      newErrors.phone = siteContent.checkout.validationErrors.phoneInvalid;
    }

    if (cart.orderType === 'delivery') {
      if (!deliveryAreaId || deliveryAreaId === 'outside') {
        newErrors.area = siteContent.checkout.validationErrors.areaRequired;
      }
      if (!deliveryAddress.trim()) {
        newErrors.address = siteContent.checkout.validationErrors.addressRequired;
      }
    }

    if (!selectedBranchId) {
      newErrors.branch = siteContent.checkout.validationErrors.branchRequired;
    }

    if (!cart.items || cart.items.length === 0) {
      newErrors.cart = siteContent.checkout.validationErrors.cartEmpty;
    }

    setErrors(newErrors);

    const firstErrorKey = Object.keys(newErrors)[0];
    if (firstErrorKey) {
      const fieldMap = {
        area: 'delivery-area',
        branch: 'branch-select',
        name: 'customer-name',
        phone: 'customer-phone',
        address: 'delivery-address',
      };
      const targetId = fieldMap[firstErrorKey];
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.focus({ preventScroll: true });
        }
      }
      return false;
    }

    return true;
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const branch =
      availableBranches.find((b) => b.id === selectedBranchId) ||
      availableBranches[0] ||
      branches[0];
    const chosenArea = SERVICED_DELIVERY_AREAS.find((a) => a.id === deliveryAreaId);

    const newOrder = orderService.createOrder({
      items: cart.items,
      customer: {
        name: customerName.trim(),
        phone: customerPhone.trim(),
        address: cart.orderType === 'delivery' ? deliveryAddress.trim() : '',
      },
      orderType: cart.orderType,
      branch: branch,
      total: cart.getTotal(),
      paymentMethod: paymentMethod,
      deliveryArea: chosenArea ? chosenArea.name : null,
    });

    setPlacedOrder(newOrder);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAdvanceStatus = () => {
    if (!placedOrder) return;
    const nextStatus = orderService.advanceStatus(placedOrder.status);
    placedOrder.status = nextStatus;
    setPlacedOrder(
      Object.assign(
        Object.create(Object.getPrototypeOf(placedOrder)),
        placedOrder,
        { status: nextStatus }
      )
    );
  };

  if (placedOrder) {
    const isCompleted = placedOrder.status === 'Completed';

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 w-full">
        <div className="text-center space-y-4 bg-charcoal text-cream rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center">
            <svg className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-cream">
            {siteContent.confirmation.title}
          </h1>
          <p className="text-base sm:text-lg text-cream/85 max-w-lg mx-auto">
            {siteContent.confirmation.subtitle}
          </p>
          <div className="inline-block bg-cream-light/10 border border-cream/20 text-cream font-mono font-bold px-5 py-2.5 rounded-xl text-sm sm:text-base">
            <span>{siteContent.confirmation.orderIdLabel} </span>
            <span className="text-gold-soft">{placedOrder.id}</span>
          </div>
        </div>

        <div className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal/10 pb-4">
            <div>
              <h2 className="text-xl font-bold text-charcoal">
                {siteContent.confirmation.statusTitle}
              </h2>
              <p className="text-sm font-bold text-ketchup mt-1">
                {siteContent.confirmation.statuses[placedOrder.status]}
              </p>
            </div>

            {!isCompleted ? (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleAdvanceStatus}
              >
                {siteContent.confirmation.advanceStatusBtn}
              </Button>
            ) : (
              <Badge variant="success">
                {siteContent.confirmation.statusCompletedNote}
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4 text-center">
            {['Preparing', 'Ready', 'Completed'].map((step, idx) => {
              const orderIndex = ['Preparing', 'Ready', 'Completed'].indexOf(placedOrder.status);
              const isCurrent = orderIndex === idx;
              const isPassed = orderIndex >= idx;

              return (
                <div
                  key={step}
                  className={`p-3.5 rounded-xl border-2 transition-colors duration-200 ${
                    isCurrent
                      ? 'border-ketchup bg-cream shadow-xs'
                      : isPassed
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : 'border-charcoal/10 bg-cream-light text-charcoal-muted opacity-70'
                  }`}
                >
                  <span className="text-xs uppercase font-bold tracking-wider block">
                    Step 0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base font-bold block mt-0.5">
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-4">
            <h3 className="text-lg font-bold text-charcoal border-b border-charcoal/10 pb-3">
              {siteContent.confirmation.fulfillmentDetailsTitle}
            </h3>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-charcoal-muted">
                  {siteContent.confirmation.orderTypeLabel}
                </span>
                <span className="font-bold text-charcoal capitalize">
                  {placedOrder.orderType}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-charcoal-muted">
                  {siteContent.confirmation.branchLabel}
                </span>
                <span className="font-bold text-charcoal text-right">
                  {placedOrder.branch?.name}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-charcoal-muted">
                  {siteContent.confirmation.customerNameLabel}
                </span>
                <span className="font-bold text-charcoal">
                  {placedOrder.customer?.name}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-charcoal-muted">
                  {siteContent.confirmation.customerPhoneLabel}
                </span>
                <span className="font-bold text-charcoal">
                  {placedOrder.customer?.phone}
                </span>
              </div>

              <div className="flex justify-between gap-2">
                <span className="text-charcoal-muted">
                  {siteContent.confirmation.paymentMethodLabel}
                </span>
                <span className="font-bold text-charcoal text-right">
                  {placedOrder.paymentMethod}
                </span>
              </div>

              {placedOrder.orderType === 'delivery' && (
                <div className="flex flex-col pt-2 border-t border-charcoal/10">
                  <span className="text-charcoal-muted text-xs">
                    {siteContent.confirmation.deliveryAddressLabel}
                  </span>
                  <span className="font-bold text-charcoal text-sm mt-0.5">
                    {placedOrder.customer?.address}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-charcoal border-b border-charcoal/10 pb-3">
                {siteContent.confirmation.orderSummaryTitle}
              </h3>

              <div className="space-y-3 mt-3 max-h-60 overflow-y-auto pr-1">
                {placedOrder.items.map((item) => (
                  <div key={item.id} className="flex items-start justify-between text-sm gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-charcoal/10">
                        <FoodImage
                          src={item.menuItem?.image}
                          alt={item.menuItem?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-bold text-charcoal">
                          {item.quantity} {siteContent.common.timesSymbol} {item.menuItem?.name}
                        </span>
                        {item.selectedAddOns?.length > 0 && (
                          <p className="text-xs text-charcoal-muted">
                            {siteContent.cart.itemAddOnsPrefix}
                            {item.selectedAddOns.map((a) => a.name).join(siteContent.common.separator)}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="font-bold text-charcoal">
                      {currency}
                      {item.getSubtotal().toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-charcoal/10 flex items-center justify-between">
              <span className="text-base font-bold text-charcoal">
                {siteContent.confirmation.totalPaidLabel}
              </span>
              <span className="text-2xl font-extrabold text-ketchup">
                {currency}
                {placedOrder.total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={() => setPlacedOrder(null)}
          >
            {siteContent.confirmation.newOrderBtn}
          </Button>
        </div>
      </div>
    );
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <EmptyState
          icon="bag"
          title={siteContent.cart.emptyTitle}
          subtitle={siteContent.cart.emptySubtitle}
          actionLabel={siteContent.cart.browseMenuBtn}
          actionTo="/menu"
        />
      </div>
    );
  }

  const isOutsideArea =
    cart.orderType === 'delivery' && (!deliveryAreaId || deliveryAreaId === 'outside');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 w-full">
      <div>
        <h1 className="text-3xl sm:text-5xl font-bold text-charcoal tracking-tight">
          {siteContent.cart.pageTitle}
        </h1>
        <p className="text-sm sm:text-base text-charcoal-muted mt-2 font-medium">
          {cart.items.length}{' '}
          {cart.items.length === 1
            ? siteContent.common.itemsBadgeSingle
            : siteContent.common.itemsBadgePlural}{' '}
          in your cart
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} noValidate>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-3">
                <h2 className="text-xl font-bold text-charcoal">
                  {siteContent.cart.itemsTitle}
                </h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-bold text-ketchup hover:underline cursor-pointer"
                >
                  {siteContent.cart.clearCartBtn}
                </button>
              </div>

              <div className="space-y-4 divide-y divide-charcoal/10">
                {cart.items.map((item) => (
                  <div
                    key={item.id}
                    className="pt-4 first:pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-16 h-16 rounded-xl bg-cream overflow-hidden shrink-0 border border-charcoal/10">
                        <FoodImage
                          src={item.menuItem?.image}
                          alt={item.menuItem?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-1">
                        <Link
                          to={`/menu/${item.menuItem?.id}`}
                          className="font-bold text-charcoal hover:text-ketchup transition-colors duration-150 block leading-tight text-base cursor-pointer"
                        >
                          {item.menuItem?.name}
                        </Link>
                        <span className="text-xs text-charcoal-muted block">
                          {siteContent.cart.unitPricePrefix}
                          {currency}
                          {(
                            (item.menuItem?.price || 0) +
                            (item.selectedAddOns || []).reduce(
                              (s, a) => s + (a.price || 0),
                              0
                            )
                          ).toFixed(2)}
                        </span>

                        {item.selectedAddOns?.length > 0 && (
                          <div className="text-xs text-charcoal flex flex-wrap gap-1 pt-0.5">
                            <span className="font-bold">
                              {siteContent.cart.itemAddOnsPrefix}
                            </span>
                            {item.selectedAddOns.map((a) => (
                              <span
                                key={a.id}
                                className="bg-cream px-2 py-0.5 rounded-md border border-charcoal/10 text-charcoal"
                              >
                                {a.name} ({siteContent.common.plus}
                                {currency}
                                {a.price})
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full sm:w-auto gap-4 shrink-0">
                      <QuantitySelector
                        quantity={item.quantity}
                        onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                        onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                      />

                      <div className="text-right min-w-[72px]">
                        <span className="font-extrabold text-base text-ketchup block">
                          {currency}
                          {item.getSubtotal().toFixed(2)}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={siteContent.cart.removeBtnAria}
                        className="p-2 rounded-lg text-charcoal-muted hover:text-ketchup hover:bg-cream transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-4">
              <h2 className="text-xl font-bold text-charcoal">
                {siteContent.cart.orderTypeTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setOrderType('pickup')}
                  className={`p-4 rounded-xl border-2 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
                    cart.orderType === 'pickup'
                      ? 'border-ketchup bg-cream'
                      : 'border-charcoal/10 bg-cream-light hover:border-charcoal/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-charcoal text-base">
                      {siteContent.cart.pickupOption}
                    </span>
                    <Badge variant="mustard">{siteContent.cart.freeDeliveryBadge}</Badge>
                  </div>
                  <p className="text-xs text-charcoal-muted">
                    {siteContent.cart.pickupDescription}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderType('delivery')}
                  className={`p-4 rounded-xl border-2 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ketchup ${
                    cart.orderType === 'delivery'
                      ? 'border-ketchup bg-cream'
                      : 'border-charcoal/10 bg-cream-light hover:border-charcoal/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-charcoal text-base">
                      {siteContent.cart.deliveryOption}
                    </span>
                    <span className="text-xs font-bold text-ketchup">
                      {siteContent.common.plus}
                      {currency}
                      {DELIVERY_FEE}
                    </span>
                  </div>
                  <p className="text-xs text-charcoal-muted">
                    {siteContent.cart.deliveryDescription}
                  </p>
                </button>
              </div>
            </section>

            {cart.orderType === 'delivery' && (
              <section className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h2 className="text-xl font-bold text-charcoal">
                    {siteContent.cart.deliveryAreaTitle}
                  </h2>
                  <Badge variant="mustard">Metro Manila & Cebu</Badge>
                </div>

                <label htmlFor="delivery-area" className="text-xs font-bold text-charcoal block">
                  {siteContent.cart.deliveryAreaLabel}
                </label>
                <select
                  id="delivery-area"
                  value={deliveryAreaId}
                  onChange={(e) => handleAreaChange(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/15 font-semibold text-charcoal focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20 text-sm cursor-pointer"
                >
                  <option value="">{siteContent.cart.deliveryAreaPlaceholder}</option>
                  <optgroup label="Metro Manila Branches (BGC & Tomas Morato)">
                    {SERVICED_DELIVERY_AREAS.filter((a) => a.region === 'Metro Manila').map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Metro Cebu Branches (Ayala & SM Seaside)">
                    {SERVICED_DELIVERY_AREAS.filter((a) => a.region === 'Metro Cebu').map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </optgroup>
                  <option value="outside">Other Location (Outside Coverage Zone)</option>
                </select>

                {deliveryAreaId === 'outside' && (
                  <div
                    role="alert"
                    className="p-3.5 bg-red-50 border border-red-300 rounded-xl text-xs text-red-800 font-semibold leading-relaxed flex items-start gap-2"
                  >
                    <svg className="w-4 h-4 shrink-0 mt-0.5 text-ketchup" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>{siteContent.cart.unsupportedAreaWarning}</span>
                  </div>
                )}
                {errors.area && (
                  <p role="alert" className="text-xs font-bold text-ketchup">{errors.area}</p>
                )}
              </section>
            )}

            <section className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-3">
              <label htmlFor="branch-select" className="text-xl font-display font-bold text-charcoal block">
                {siteContent.cart.branchTitle}
              </label>

              <select
                id="branch-select"
                value={selectedBranchId}
                onChange={(e) => setSelectedBranchId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/15 font-semibold text-charcoal focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20 text-sm cursor-pointer"
              >
                <option value="">{siteContent.cart.branchSelectPlaceholder}</option>
                {availableBranches.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} {siteContent.common.dash} {b.address}
                  </option>
                ))}
              </select>
              {errors.branch && (
                <p role="alert" className="text-xs font-bold text-ketchup">{errors.branch}</p>
              )}
            </section>

            <section className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-3">
                <h2 className="text-xl font-bold text-charcoal">
                  {siteContent.cart.customerTitle}
                </h2>
                {isAuthenticated && (
                  <button
                    type="button"
                    onClick={logout}
                    className="text-xs font-bold text-ketchup hover:underline cursor-pointer"
                  >
                    {siteContent.auth.switchAccount}
                  </button>
                )}
              </div>

              {!isAuthenticated ? (
                <div className="p-5 bg-cream border border-mustard/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-ketchup shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      <span className="text-sm font-bold text-charcoal">
                        {siteContent.auth.accountRequiredNotice}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal-muted">
                      Quick sign in or create an account with just your name and password.
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => openAuthModal('login')}
                    >
                      {siteContent.auth.tabLogin}
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => openAuthModal('signup')}
                    >
                      {siteContent.auth.tabSignup}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs shrink-0">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-emerald-950 block">
                        {siteContent.auth.signedInAs} <strong>{user?.name || 'Account'}</strong>
                      </span>
                      <span className="text-[11px] text-emerald-800">
                        {user?.email || user?.phone || ''}
                      </span>
                    </div>
                  </div>
                  <Badge variant="success">Verified</Badge>
                </div>
              )}

              {errors.auth && (
                <p role="alert" className="text-xs font-bold text-ketchup">{errors.auth}</p>
              )}

              <div className="space-y-4 pt-1">
                <div>
                  <label htmlFor="customer-name" className="text-xs font-bold text-charcoal block mb-1.5">
                    {siteContent.cart.nameLabel}
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={siteContent.cart.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/15 text-charcoal text-sm font-medium focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20"
                  />
                  {errors.name && (
                    <p role="alert" className="text-xs font-bold text-ketchup mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="customer-phone" className="text-xs font-bold text-charcoal block mb-1.5">
                    {siteContent.cart.phoneLabel}
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={siteContent.cart.phonePlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/15 text-charcoal text-sm font-medium focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20"
                  />
                  {errors.phone && (
                    <p role="alert" className="text-xs font-bold text-ketchup mt-1">{errors.phone}</p>
                  )}
                </div>

                {cart.orderType === 'delivery' && (
                  <div>
                    <label htmlFor="delivery-address" className="text-xs font-bold text-charcoal block mb-1.5">
                      {siteContent.cart.addressLabel}
                    </label>
                    <textarea
                      id="delivery-address"
                      rows={3}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder={siteContent.cart.addressPlaceholder}
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-charcoal/15 text-charcoal text-sm font-medium focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20"
                    />
                    {errors.address && (
                      <p role="alert" className="text-xs font-bold text-ketchup mt-1">{errors.address}</p>
                    )}
                  </div>
                )}
              </div>
            </section>

            <section className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-4">
              <h2 className="text-xl font-bold text-charcoal">
                {siteContent.cart.paymentTitle}
              </h2>

              <div className="space-y-2.5">
                {[
                  { id: 'cod', label: siteContent.cart.paymentCod, desc: 'Pay in cash upon arrival' },
                  { id: 'gcash', label: siteContent.cart.paymentGcash, desc: 'Scan driver QR or pay in store' },
                  { id: 'card', label: siteContent.cart.paymentCard, desc: 'Wireless terminal on delivery' },
                ].map((pm) => (
                  <label
                    key={pm.id}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 transition-colors duration-150 cursor-pointer ${
                      paymentMethod === pm.label
                        ? 'border-ketchup bg-cream'
                        : 'border-charcoal/10 bg-cream-light hover:border-charcoal/25'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={pm.label}
                      checked={paymentMethod === pm.label}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="mt-1 accent-ketchup cursor-pointer"
                    />
                    <div>
                      <span className="text-sm font-bold text-charcoal block">
                        {pm.label}
                      </span>
                      <span className="text-xs text-charcoal-muted">
                        {pm.desc}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 shadow-md space-y-3">
              <h3 className="text-base font-bold text-charcoal">
                {siteContent.cart.promoTitle}
              </h3>

              {!cart.promo ? (
                <div className="space-y-2.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder={siteContent.cart.promoPlaceholder}
                      aria-label={siteContent.cart.promoTitle}
                      className="flex-1 px-4 py-2.5 rounded-xl bg-cream border border-charcoal/15 uppercase text-sm font-bold text-charcoal focus:border-ketchup focus:outline-none focus:ring-2 focus:ring-ketchup/20"
                    />
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={handleApplyPromo}
                    >
                      {siteContent.cart.promoApplyBtn}
                    </Button>
                  </div>
                  <p className="text-xs text-charcoal-muted">
                    {siteContent.cart.promoAvailableHint}
                  </p>
                  {promoMessage.text && (
                    <p
                      role="status"
                      aria-live="polite"
                      className={`text-xs font-bold ${
                        promoMessage.type === 'error' ? 'text-ketchup' : 'text-emerald-800'
                      }`}
                    >
                      {promoMessage.text}
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-between p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <div>
                    <span className="font-mono font-bold text-emerald-950 text-sm block">
                      {cart.promo.code}
                    </span>
                    <span className="text-xs text-emerald-800">
                      {cart.promo.type === 'freeDelivery'
                        ? siteContent.cart.promoFreeDeliveryMsg
                        : siteContent.cart.promoSuccessMsg}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRemovePromo}
                    className="text-xs font-bold text-ketchup hover:underline cursor-pointer"
                  >
                    {siteContent.cart.promoRemoveBtn}
                  </button>
                </div>
              )}
            </div>

            <div className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xl">
              <h3 className="text-xl font-bold text-charcoal border-b border-charcoal/10 pb-3">
                {siteContent.cart.summaryTitle}
              </h3>

              <div className="space-y-3 text-sm sm:text-base">
                <div className="flex items-center justify-between">
                  <span className="text-charcoal-muted font-medium">
                    {siteContent.cart.subtotalLabel}
                  </span>
                  <span className="font-bold text-charcoal">
                    {currency}
                    {cart.getSubtotal().toFixed(2)}
                  </span>
                </div>

                {cart.getDiscount() > 0 && (
                  <div className="flex items-center justify-between text-emerald-800">
                    <span className="font-medium">{siteContent.cart.discountLabel}</span>
                    <span className="font-bold">
                      {siteContent.common.minus}
                      {currency}
                      {cart.getDiscount().toFixed(2)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-charcoal-muted font-medium">
                    {siteContent.cart.deliveryFeeLabel}
                  </span>
                  <span className="font-bold text-charcoal">
                    {cart.getFee() === 0 ? (
                      <Badge variant="mustard">{siteContent.cart.freeDeliveryBadge}</Badge>
                    ) : (
                      `${currency}${cart.getFee().toFixed(2)}`
                    )}
                  </span>
                </div>

                <div className="pt-4 border-t border-charcoal/15 flex items-center justify-between">
                  <span className="text-lg font-bold text-charcoal">
                    {siteContent.cart.totalLabel}
                  </span>
                  <span className="text-3xl font-extrabold text-ketchup">
                    {currency}
                    {cart.getTotal().toFixed(2)}
                  </span>
                </div>
              </div>

              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="text-xs font-bold text-red-800 bg-red-50 p-3 rounded-xl border border-red-200 space-y-1"
                >
                  {Object.values(errors).map((msg) => (
                    <p key={msg}>{msg}</p>
                  ))}
                </div>
              )}

              {isOutsideArea && (
                <div
                  role="alert"
                  className="text-xs font-bold text-red-800 text-center bg-red-50 p-3 rounded-xl border border-red-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 shrink-0 text-ketchup" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span>Delivery is not supported outside serviced zones.</span>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isOutsideArea}
                className="w-full"
              >
                {siteContent.cart.placeOrderBtn}
              </Button>
            </div>
          </aside>
        </div>
      </form>
    </div>
  );
}
