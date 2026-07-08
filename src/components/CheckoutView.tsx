import React, { useState, useEffect } from "react";
import { 
  Check, ArrowRight, Truck, CreditCard, ShieldCheck, Mail, Phone,
  Lock, ArrowLeft, ClipboardCheck, Sparkles, MapPin, AlertCircle
} from "lucide-react";
import { CartItem, Coupon, ShippingAddress, Order, OrderItem } from "../types";

interface CheckoutViewProps {
  cartItems: CartItem[];
  appliedCoupon: Coupon | null;
  onApplyCoupon: (coupon: Coupon | null) => void;
  onClearCart: () => void;
  onNavigate: (page: string, extra?: any) => void;
  onAddOrder: (order: Order) => void;
  currentUser: any;
}

export default function CheckoutView({
  cartItems,
  appliedCoupon,
  onApplyCoupon,
  onClearCart,
  onNavigate,
  onAddOrder,
  currentUser
}: CheckoutViewProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping/Billing, 2: Payment, 3: Completed
  
  // Shipping form fields
  const [firstName, setFirstName] = useState(currentUser?.firstName || "");
  const [lastName, setLastName] = useState(currentUser?.lastName || "");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("ON");
  const [postalCode, setPostalCode] = useState("");
  const [country] = useState("Canada");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState(currentUser?.email || "");

  const [sameAsBilling, setSameAsBilling] = useState(true);

  // Delivery method selection
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState<"card" | "apple" | "google" | "paypal">("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const [formError, setFormError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // Recalculate totals
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === "percentage") {
      discount = (subtotal * appliedCoupon.value) / 100;
    } else {
      discount = appliedCoupon.value;
    }
  }

  // Shipping costs: standard is free if subtotal >= 49 or if coupon is FREESHIP, otherwise $8.99
  const isFreeShipCoupon = appliedCoupon?.code === "FREESHIP";
  const baseShippingCost = (subtotal >= 49 || isFreeShipCoupon) ? 0 : 8.99;
  const shippingCost = shippingMethod === "express" ? baseShippingCost + 9.99 : baseShippingCost;

  // Tax calculation (5% GST)
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.05;

  const total = taxableAmount + shippingCost + tax;

  // Prepopulate addresses if user has saved ones
  useEffect(() => {
    if (currentUser && currentUser.savedAddresses && currentUser.savedAddresses.length > 0) {
      const def = currentUser.savedAddresses.find((a: any) => a.isDefault) || currentUser.savedAddresses[0];
      setFirstName(def.firstName);
      setLastName(def.lastName);
      setAddressLine1(def.addressLine1);
      setAddressLine2(def.addressLine2 || "");
      setCity(def.city);
      setProvince(def.province);
      setPostalCode(def.postalCode);
      setPhone(def.phone);
      setEmail(def.email);
    }
  }, [currentUser]);

  const handleValidationStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!firstName || !lastName || !addressLine1 || !city || !postalCode || !phone || !email) {
      setFormError("Please fill in all mandatory shipping address fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setFormError("Please supply a valid email address.");
      return;
    }

    // Go to payment step
    setStep(2);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (paymentMethod === "card") {
      if (!cardNumber || !cardExpiry || !cardCvc) {
        setFormError("Please complete your credit card information.");
        return;
      }
    }

    // Prepare Order object
    const shippingAddress: ShippingAddress = {
      firstName,
      lastName,
      addressLine1,
      addressLine2: addressLine2 || undefined,
      city,
      province,
      postalCode,
      country,
      phone,
      email
    };

    const orderItems: OrderItem[] = cartItems.map(item => ({
      productId: item.product.id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity,
      image: item.product.images[0]
    }));

    const newOrder: Order = {
      id: `DW-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split("T")[0],
      items: orderItems,
      subtotal,
      discount,
      shipping: shippingCost,
      tax,
      total,
      shippingAddress,
      paymentMethod: paymentMethod.toUpperCase(),
      status: "Processing",
      trackingNumber: `CA${Math.floor(100000000 + Math.random() * 900000000)}CA`,
      userId: currentUser?.id || undefined
    };

    onAddOrder(newOrder);
    setCompletedOrder(newOrder);
    onClearCart();
    onApplyCoupon(null);
    setStep(3);
  };

  // Render Completed Step
  if (step === 3 && completedOrder) {
    return (
      <div className="max-w-3xl mx-auto py-16 px-4">
        <div className="bg-white border border-orange-100 rounded-3xl p-8 sm:p-12 shadow-sm text-center">
          
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
            <ClipboardCheck size={40} />
          </div>

          <span className="text-[10px] uppercase font-bold text-amber-600 tracking-wider bg-orange-50 px-3 py-1 rounded-full">
            Payment Completed
          </span>

          <h2 className="text-3xl font-black text-amber-950 mt-3 font-sans">
            Thank you for shopping with Dilo Wash!
          </h2>

          <p className="text-sm text-amber-900/70 mt-2 max-w-lg mx-auto leading-relaxed">
            Your premium snack order <strong className="text-amber-950 font-bold">{completedOrder.id}</strong> has been secured and dispatched to our packing artisans. A confirmation email has been routed to <strong className="text-amber-950">{completedOrder.shippingAddress.email}</strong>.
          </p>

          {/* Delivery & Tracking Details card */}
          <div className="bg-orange-50/50 rounded-2xl p-6 border border-orange-100 max-w-md mx-auto my-8 text-left text-xs text-amber-950">
            <h3 className="font-bold text-sm mb-3 pb-1.5 border-b border-orange-100/70">Shipping Summary</h3>
            <div className="flex flex-col gap-2.5">
              <p><strong>Recipient:</strong> {completedOrder.shippingAddress.firstName} {completedOrder.shippingAddress.lastName}</p>
              <p><strong>Address:</strong> {completedOrder.shippingAddress.addressLine1}, {completedOrder.shippingAddress.city}, {completedOrder.shippingAddress.province}, {completedOrder.shippingAddress.postalCode}</p>
              <p><strong>Carrier:</strong> Canada Post Express Tracked</p>
              <p><strong>Tracking Number:</strong> <span className="bg-white border border-orange-200 px-2 py-0.5 rounded font-mono font-bold text-amber-950 select-all">{completedOrder.trackingNumber}</span></p>
              <p><strong>Status Timeline:</strong> <span className="text-green-700 font-bold">In Progress &rarr; Packing</span></p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate("shop")}
              className="px-6 py-3 bg-red-700 hover:bg-red-600 text-white font-bold rounded-lg transition-colors cursor-pointer text-xs shadow"
            >
              Order More Snacks
            </button>
            <button
              onClick={() => onNavigate("account")}
              className="px-6 py-3 bg-amber-950 hover:bg-amber-900 text-white font-bold rounded-lg transition-colors cursor-pointer text-xs shadow"
            >
              Track My Order
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Checkout Steps bar */}
      <div className="flex justify-center items-center gap-4 sm:gap-8 mb-10 max-w-md mx-auto">
        <div className="flex items-center gap-2">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 1 ? "bg-red-700 text-white" : "bg-amber-100 text-amber-800"}`}>
            {step > 1 ? <Check size={14} /> : "1"}
          </div>
          <span className={`text-xs font-bold ${step >= 1 ? "text-amber-950" : "text-amber-600"}`}>Shipping</span>
        </div>
        <div className="h-0.5 w-10 bg-orange-100" />
        <div className="flex items-center gap-2">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${step >= 2 ? "bg-red-700 text-white" : "bg-amber-100 text-amber-800"}`}>
            {step > 2 ? <Check size={14} /> : "2"}
          </div>
          <span className={`text-xs font-bold ${step >= 2 ? "text-amber-950" : "text-amber-600"}`}>Payment</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main interactive form column (7 cols) */}
        <section className="lg:col-span-7">
          
          {formError && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-xs font-semibold mb-6 flex items-center gap-2 animate-in fade-in">
              <AlertCircle size={14} className="shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Step 1: Address Collection */}
          {step === 1 && (
            <form onSubmit={handleValidationStep1} className="bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-5">
              <div className="border-b border-orange-50 pb-3 mb-2">
                <h2 className="font-extrabold text-amber-950 text-base flex items-center gap-2">
                  <MapPin size={18} className="text-red-700" />
                  <span>1. Delivery Shipping Address</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">First Name *</label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Last Name *</label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Address Line 1 *</label>
                <input
                  type="text"
                  placeholder="Street name and house/apt number"
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Address Line 2 (Optional)</label>
                <input
                  type="text"
                  placeholder="Apartment, suite, unit, etc."
                  value={addressLine2}
                  onChange={(e) => setAddressLine2(e.target.value)}
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">City *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Province *</label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300 font-medium"
                  >
                    <option value="AB">Alberta (AB)</option>
                    <option value="BC">British Columbia (BC)</option>
                    <option value="MB">Manitoba (MB)</option>
                    <option value="NB">New Brunswick (NB)</option>
                    <option value="NL">Newfoundland (NL)</option>
                    <option value="NS">Nova Scotia (NS)</option>
                    <option value="ON">Ontario (ON)</option>
                    <option value="PE">Prince Edward Island (PE)</option>
                    <option value="QC">Quebec (QC)</option>
                    <option value="SK">Saskatchewan (SK)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Postal Code *</label>
                  <input
                    type="text"
                    placeholder="e.g. M5V 2H1"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="e.g. 647-513-2247"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    placeholder="e.g. customer@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
              </div>

              {/* Delivery Speed preferences */}
              <div className="mt-4 pt-4 border-t border-orange-50">
                <span className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-2.5">2. Choose Delivery Method</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  <div
                    onClick={() => setShippingMethod("standard")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${shippingMethod === "standard" ? "border-red-600 bg-red-50/20" : "border-orange-100 bg-white"}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-amber-950">Canada Post Regular Tracked</span>
                      <span className="text-xs font-bold text-red-700">
                        {baseShippingCost === 0 ? "FREE" : `$${baseShippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <p className="text-[10px] text-amber-900/60">Takes 4-7 business days. Secured inside custom-sealed thermal bags.</p>
                  </div>

                  <div
                    onClick={() => setShippingMethod("express")}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${shippingMethod === "express" ? "border-red-600 bg-red-50/20" : "border-orange-100 bg-white"}`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-amber-950">Canada Post Priority Express</span>
                      <span className="text-xs font-bold text-red-700">${(baseShippingCost + 9.99).toFixed(2)} CAD</span>
                    </div>
                    <p className="text-[10px] text-amber-900/60">Takes 2-3 business days. First priority packaging schedule.</p>
                  </div>

                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 py-3.5 bg-amber-950 hover:bg-amber-900 text-white font-extrabold text-sm rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow"
              >
                <span>Proceed to Payment Method</span>
                <ArrowRight size={15} />
              </button>
            </form>
          )}

          {/* Step 2: Payment Provider */}
          {step === 2 && (
            <form onSubmit={handlePlaceOrder} className="bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
              <div className="border-b border-orange-50 pb-3 mb-1 flex items-center justify-between">
                <h2 className="font-extrabold text-amber-950 text-base flex items-center gap-2">
                  <CreditCard size={18} className="text-red-700" />
                  <span>2. Secure Payment Gateway</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-amber-800 hover:text-red-700 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft size={11} />
                  <span>Edit Address</span>
                </button>
              </div>

              {/* Secure lock disclaimer */}
              <div className="bg-amber-50 border border-amber-200/50 rounded-xl p-3 text-[11px] text-amber-950 flex items-center gap-2">
                <Lock size={14} className="text-amber-600 shrink-0" />
                <span>Your connection is heavily encrypted using standard 256-bit SSL tunnels. No actual cards are permanently cached.</span>
              </div>

              {/* Payment Methods Options */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3 rounded-lg border-2 font-bold text-xs transition-colors cursor-pointer text-center ${paymentMethod === "card" ? "border-red-600 bg-red-50/20 text-red-700" : "border-orange-100 text-amber-950"}`}
                >
                  Credit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("apple")}
                  className={`p-3 rounded-lg border-2 font-bold text-xs transition-colors cursor-pointer text-center ${paymentMethod === "apple" ? "border-red-600 bg-red-50/20 text-red-700" : "border-orange-100 text-amber-950"}`}
                >
                  Apple Pay
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("google")}
                  className={`p-3 rounded-lg border-2 font-bold text-xs transition-colors cursor-pointer text-center ${paymentMethod === "google" ? "border-red-600 bg-red-50/20 text-red-700" : "border-orange-100 text-amber-950"}`}
                >
                  Google Pay
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("paypal")}
                  className={`p-3 rounded-lg border-2 font-bold text-xs transition-colors cursor-pointer text-center ${paymentMethod === "paypal" ? "border-red-600 bg-red-50/20 text-red-700" : "border-orange-100 text-amber-950"}`}
                >
                  PayPal
                </button>
              </div>

              {/* Dynamic form based on selection */}
              {paymentMethod === "card" ? (
                <div className="flex flex-col gap-4 p-4 border border-orange-100/60 bg-orange-50/15 rounded-2xl animate-in fade-in duration-200">
                  <div>
                    <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Card Number *</label>
                    <input
                      type="text"
                      placeholder="4111 2222 3333 4444"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      required
                      maxLength={19}
                      className="bg-white border border-orange-200 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Expiry Date *</label>
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        required
                        maxLength={5}
                        className="bg-white border border-orange-200 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">CVC / Security Code *</label>
                      <input
                        type="password"
                        placeholder="123"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        required
                        maxLength={4}
                        className="bg-white border border-orange-200 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full font-mono"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-orange-50/40 border border-orange-100 rounded-2xl p-6 text-center text-xs text-amber-900 font-medium animate-in fade-in duration-200">
                  <p>You have selected <strong className="capitalize">{paymentMethod} Pay</strong> as your preferred checkout method.</p>
                  <p className="text-amber-600 mt-1">Press the action button below to authorize through their secure external popup windows.</p>
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-2 py-4 bg-red-700 hover:bg-red-600 text-white font-extrabold text-sm rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow hover:shadow-md"
              >
                <ShieldCheck size={16} />
                <span>Authorize & Place Snack Order</span>
              </button>
            </form>
          )}

        </section>

        {/* Floating Order Summary Column (5 cols) */}
        <section className="lg:col-span-5 bg-white border border-orange-100 rounded-3xl p-5 shadow-sm sticky top-28">
          <h3 className="font-bold text-amber-950 text-sm border-b border-orange-50 pb-3 mb-4">
            Order Review ({cartItems.length} items)
          </h3>

          {/* Mini lines */}
          <div className="flex flex-col gap-3.5 max-h-[180px] overflow-y-auto mb-5 pr-1.5">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex gap-3 items-center text-xs text-amber-950 font-medium">
                <div className="w-10 h-8 rounded bg-orange-50 overflow-hidden shrink-0">
                  <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="grow min-w-0 pr-2">
                  <h4 className="font-bold truncate">{item.product.name}</h4>
                  <span className="text-[10px] text-amber-600">{item.quantity} x {item.product.weight}</span>
                </div>
                <span className="font-bold shrink-0">${(item.product.price * item.quantity).toFixed(2)} CAD</span>
              </div>
            ))}
          </div>

          <div className="border-t border-orange-50/60 pt-4 flex flex-col gap-3 text-xs text-amber-950 font-medium">
            <div className="flex justify-between items-center">
              <span className="text-amber-800">Subtotal</span>
              <span>${subtotal.toFixed(2)} CAD</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between items-center text-green-700 font-bold">
                <span>Promotional discount</span>
                <span>- ${discount.toFixed(2)} CAD</span>
              </div>
            )}

            <div className="flex justify-between items-center">
              <span className="text-amber-800">Shipping (Post)</span>
              {shippingCost === 0 ? (
                <span className="text-green-700 font-bold">FREE</span>
              ) : (
                <span>${shippingCost.toFixed(2)} CAD</span>
              )}
            </div>

            <div className="flex justify-between items-center">
              <span className="text-amber-800">Canada GST (5%)</span>
              <span>${tax.toFixed(2)} CAD</span>
            </div>

            <div className="border-t border-orange-100 pt-3.5 flex justify-between items-baseline mt-2">
              <span className="text-sm font-bold text-amber-950">Grand Total</span>
              <span className="text-xl font-black text-red-700">${total.toFixed(2)} CAD</span>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
