import React, { useState } from "react";
import { 
  Trash2, ShoppingBag, ArrowRight, Percent, Check, AlertCircle, 
  HelpCircle, ShieldAlert, Truck, Sparkles, RefreshCw
} from "lucide-react";
import { CartItem, Coupon } from "../types";

interface CartViewProps {
  cartItems: CartItem[];
  coupons: Coupon[];
  appliedCoupon: Coupon | null;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onApplyCoupon: (coupon: Coupon | null) => void;
  onNavigate: (page: string, extra?: any) => void;
}

export default function CartView({
  cartItems,
  coupons,
  appliedCoupon,
  onUpdateQuantity,
  onRemoveItem,
  onApplyCoupon,
  onNavigate
}: CartViewProps) {
  const [couponInput, setCouponInput] = useState(appliedCoupon ? appliedCoupon.code : "");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(appliedCoupon ? "Coupon applied successfully!" : null);

  // Recalculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  // Calculate discount
  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === "percentage") {
      discount = (subtotal * appliedCoupon.value) / 100;
    } else {
      discount = appliedCoupon.value;
    }
  }

  // Double check minimum purchase requirements
  const checkMinPurchase = () => {
    if (appliedCoupon && appliedCoupon.minPurchase && subtotal < appliedCoupon.minPurchase) {
      // Void coupon automatically if subtotal falls below requirement
      onApplyCoupon(null);
      setCouponSuccess(null);
      setCouponError(`Voided coupon "${appliedCoupon.code}": Requires minimum purchase of $${appliedCoupon.minPurchase} CAD.`);
    }
  };

  // Shipping estimate: Free shipping if subtotal >= 49 or if coupon code is FREESHIP
  const isFreeShipCoupon = appliedCoupon?.code === "FREESHIP";
  const shipping = (subtotal >= 49 || isFreeShipCoupon || subtotal === 0) ? 0 : 8.99;

  // Estimated tax (5% GST standard across Canada)
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.05;

  const total = taxableAmount + shipping + tax;

  const handleApplyCouponCode = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);

    const input = couponInput.trim().toUpperCase();
    if (!input) return;

    const matchingCoupon = coupons.find(c => c.code === input);

    if (!matchingCoupon) {
      setCouponError("Invalid coupon code! Try using 'DILOWASH10' or 'FESTIVE20'.");
      onApplyCoupon(null);
      return;
    }

    // Check minimum purchase requirements
    if (matchingCoupon.minPurchase && subtotal < matchingCoupon.minPurchase) {
      setCouponError(`Coupon "${matchingCoupon.code}" requires a minimum purchase of $${matchingCoupon.minPurchase.toFixed(2)} CAD.`);
      onApplyCoupon(null);
      return;
    }

    onApplyCoupon(matchingCoupon);
    setCouponSuccess(`Coupon "${matchingCoupon.code}" applied successfully! ${matchingCoupon.description}.`);
  };

  const handleRemoveCoupon = () => {
    onApplyCoupon(null);
    setCouponInput("");
    setCouponSuccess(null);
    setCouponError(null);
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-16 px-4 text-center">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-600 mx-auto mb-5">
          <ShoppingBag size={32} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-amber-950 tracking-tight">
          Your Snack Bag is Empty
        </h2>
        <p className="text-sm text-amber-900/60 mt-2 max-w-sm mx-auto">
          Add some spicy masala peanuts, buttery murukkus or crunchy banana chips to get the feast started.
        </p>
        <button
          onClick={() => onNavigate("shop")}
          className="mt-6 px-8 py-3 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg transition-colors cursor-pointer shadow inline-flex items-center gap-1.5 text-xs"
        >
          <span>Explore Snacks Catalog</span>
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Title */}
      <div className="mb-8 border-b border-orange-100 pb-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-950 tracking-tight">
          My Shopping Cart
        </h1>
        <p className="text-xs text-amber-600 font-mono tracking-widest mt-0.5 uppercase">
          Review your items, apply coupons & prepare shipping
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Cart Item lines list (7 cols) */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Shipping promotion reminder bar */}
          {subtotal < 49 ? (
            <div className="bg-amber-50 border border-amber-200/60 p-4 rounded-xl text-xs text-amber-950 flex items-center justify-between gap-4">
              <span className="flex items-center gap-2">
                <Truck size={16} className="text-amber-600" />
                <span>You are only <strong className="text-red-700">${(49 - subtotal).toFixed(2)} CAD</strong> away from <strong>FREE Cross-Canada Shipping!</strong></span>
              </span>
              <button 
                onClick={() => onNavigate("shop")} 
                className="text-xs text-red-700 font-bold hover:underline shrink-0"
              >
                Add More &rarr;
              </button>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200/60 p-4 rounded-xl text-xs text-emerald-800 flex items-center gap-2 font-bold animate-pulse">
              <Sparkles size={16} className="text-emerald-600" />
              <span>Congratulations! Your order qualifies for FREE Cross-Canada shipping!</span>
            </div>
          )}

          <div className="bg-white border border-orange-100 rounded-2xl overflow-hidden shadow-sm">
            {cartItems.map((item) => (
              <div 
                key={item.product.id}
                className="p-4 sm:p-5 border-b border-orange-50/60 flex gap-4 items-center justify-between last:border-b-0"
                id={`cart-line-${item.product.id}`}
              >
                {/* Thumbnail */}
                <div 
                  onClick={() => onNavigate("product-details", { productId: item.product.id })}
                  className="w-20 h-16 rounded-xl bg-orange-50 overflow-hidden shrink-0 cursor-pointer"
                >
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>

                {/* Details */}
                <div className="grow min-w-0 pr-2">
                  <h3 
                    onClick={() => onNavigate("product-details", { productId: item.product.id })}
                    className="font-bold text-amber-950 text-sm sm:text-base truncate hover:text-red-700 transition-colors cursor-pointer"
                  >
                    {item.product.name}
                  </h3>
                  <div className="flex flex-wrap gap-2 text-xs text-amber-600 mt-0.5">
                    <span>{item.product.weight}</span>
                    <span>•</span>
                    <span>Spice Level: {item.product.spiceLevel}</span>
                  </div>
                  <span className="text-xs font-bold text-red-700 block mt-1">
                    ${item.product.price.toFixed(2)} CAD
                  </span>
                </div>

                {/* Increments & delete */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="flex items-center border border-orange-100 rounded-lg bg-orange-50/10">
                    <button
                      onClick={() => {
                        onUpdateQuantity(item.product.id, item.quantity - 1);
                        checkMinPurchase();
                      }}
                      className="px-2.5 py-1 text-amber-950 font-bold hover:text-red-700"
                    >
                      -
                    </button>
                    <span className="px-2.5 font-bold text-amber-950 font-mono text-xs text-center w-7">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-amber-950 font-bold hover:text-red-700"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      onRemoveItem(item.product.id);
                      checkMinPurchase();
                    }}
                    className="p-1.5 rounded text-amber-800 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick shopping continuation */}
          <button
            onClick={() => onNavigate("shop")}
            className="text-xs text-amber-900 hover:text-red-700 font-bold flex items-center gap-1 justify-center py-2 border border-dashed border-orange-200 hover:border-red-400 bg-white rounded-xl transition-all cursor-pointer mt-2"
          >
            <span>+ Add More Indian Snacks to Cart</span>
          </button>
        </section>

        {/* Coupon and Summary panel (5 cols) */}
        <section className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Coupon codes box */}
          <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-amber-950 text-sm flex items-center gap-1.5 mb-3">
              <Percent size={15} className="text-red-700" />
              <span>Have a Promo Coupon Code?</span>
            </h3>

            {appliedCoupon ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-3.5 flex items-center justify-between gap-4 animate-in fade-in duration-200">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-full bg-green-100 text-green-700">
                    <Check size={14} className="stroke-[3]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold text-green-800 bg-white border border-green-200 px-2 py-0.5 rounded">
                      {appliedCoupon.code}
                    </span>
                    <p className="text-[10px] text-green-700/90 mt-1">{appliedCoupon.description}</p>
                  </div>
                </div>
                <button
                  onClick={handleRemoveCoupon}
                  className="text-xs font-semibold text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCouponCode} className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g., DILOWASH10"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-950 outline-none w-full uppercase focus:border-amber-300"
                />
                <button
                  type="submit"
                  className="bg-amber-950 hover:bg-amber-900 text-white font-bold text-xs px-4 rounded-lg transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>
            )}

            {couponError && (
              <div className="text-xs text-red-600 font-medium flex items-center gap-1 mt-2 animate-in fade-in">
                <AlertCircle size={12} />
                <span>{couponError}</span>
              </div>
            )}
            
            {couponSuccess && !appliedCoupon && (
              <div className="text-xs text-green-700 font-medium flex items-center gap-1 mt-2 animate-in fade-in">
                <Check size={12} />
                <span>{couponSuccess}</span>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-orange-50/60">
              <span className="text-[10px] text-amber-600 font-semibold block">POPULAR COUPON CHEAT-SHEETS:</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <button 
                  onClick={() => { setCouponInput("DILOWASH10"); setCouponError(null); }}
                  className="text-[10px] font-mono bg-orange-50 border border-orange-100 text-amber-800 px-1.5 py-0.5 rounded hover:bg-amber-100"
                >
                  DILOWASH10 (10% Off)
                </button>
                <button 
                  onClick={() => { setCouponInput("FESTIVE20"); setCouponError(null); }}
                  className="text-[10px] font-mono bg-orange-50 border border-orange-100 text-amber-800 px-1.5 py-0.5 rounded hover:bg-amber-100"
                >
                  FESTIVE20 (20% Off &gt;$60)
                </button>
              </div>
            </div>
          </div>

          {/* Pricing summary box */}
          <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm">
            <h3 className="font-bold text-amber-950 text-sm border-b border-orange-50 pb-3 mb-4">
              Order Summary
            </h3>

            <div className="flex flex-col gap-3.5 text-xs text-amber-950 font-medium">
              
              <div className="flex justify-between items-center">
                <span className="text-amber-800">Snack Items Subtotal</span>
                <span>${subtotal.toFixed(2)} CAD</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between items-center text-green-700 font-bold">
                  <span>Coupon discount</span>
                  <span>- ${discount.toFixed(2)} CAD</span>
                </div>
              )}

              <div className="flex justify-between items-center">
                <span className="text-amber-800">Canada Post Shipping</span>
                {shipping === 0 ? (
                  <span className="text-green-700 font-bold">FREE</span>
                ) : (
                  <span>${shipping.toFixed(2)} CAD</span>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-amber-800">Estimated Tax (5% GST)</span>
                <span>${tax.toFixed(2)} CAD</span>
              </div>

              <div className="border-t border-orange-100 pt-4 flex justify-between items-baseline mt-2">
                <span className="text-sm font-bold text-amber-950">Total Estimate</span>
                <span className="text-xl font-black text-red-700">${total.toFixed(2)} CAD</span>
              </div>

            </div>

            <button
              onClick={() => onNavigate("checkout")}
              className="w-full mt-6 py-3.5 bg-red-700 hover:bg-red-600 text-white font-extrabold text-sm rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-1.5 hover:shadow-md"
            >
              <span>Secure Checkout</span>
              <ArrowRight size={15} />
            </button>

            <div className="flex items-center justify-center gap-2.5 text-[10px] text-amber-600/70 font-semibold mt-4">
              <ShieldAlert size={12} className="shrink-0" />
              <span>SSL Encryption protected • Money-back freshness guaranteed</span>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
