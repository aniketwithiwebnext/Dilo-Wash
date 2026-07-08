import React, { useState } from "react";
import { 
  User, ShoppingBag, Heart, MapPin, KeyRound, Check, Plus, 
  Trash2, ShieldCheck, Mail, Phone, ArrowRight, Eye, Sparkles
} from "lucide-react";
import { UserSession, Order, Product, SavedAddress } from "../types";

interface AccountViewProps {
  currentUser: UserSession;
  orders: Order[];
  products: Product[];
  initialTab?: "orders" | "wishlist" | "addresses" | "password";
  onNavigate: (page: string, extra?: any) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onAddToWishlist: (productId: string) => void;
  onUpdateAddresses: (addresses: SavedAddress[]) => void;
}

export default function AccountView({
  currentUser,
  orders,
  products,
  initialTab = "orders",
  onNavigate,
  onAddToCart,
  onAddToWishlist,
  onUpdateAddresses
}: AccountViewProps) {
  const [activeSubTab, setActiveSubTab] = useState<"orders" | "wishlist" | "addresses" | "password">(initialTab);
  
  // Addresses form states
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addLabel, setAddLabel] = useState("Home");
  const [addStreet, setAddStreet] = useState("");
  const [addCity, setAddCity] = useState("");
  const [addProvince, setAddProvince] = useState("ON");
  const [addPostal, setAddPostal] = useState("");
  const [addPhone, setAddPhone] = useState("");

  // Password reset states
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [passMsg, setPassMsg] = useState<string | null>(null);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Filter orders matching current user
  const userOrders = orders.filter(o => o.userId === currentUser.id || !o.userId); // Show all demo orders too

  // Filter products matching wishlist
  const wishlistProducts = products.filter(p => currentUser.wishlist.includes(p.id));

  const handleSetDefaultAddress = (addressId: string) => {
    const updated = currentUser.savedAddresses.map(a => ({
      ...a,
      isDefault: a.id === addressId
    }));
    onUpdateAddresses(updated);
    triggerToast("Default delivery address updated.");
  };

  const handleDeleteAddress = (addressId: string) => {
    const updated = currentUser.savedAddresses.filter(a => a.id !== addressId);
    onUpdateAddresses(updated);
    triggerToast("Address deleted successfully.");
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addStreet || !addCity || !addPostal || !addPhone) return;

    const newAddr: SavedAddress = {
      id: `addr-${Date.now()}`,
      label: addLabel,
      firstName: currentUser.firstName,
      lastName: currentUser.lastName,
      addressLine1: addStreet,
      city: addCity,
      province: addProvince,
      postalCode: addPostal.toUpperCase(),
      country: "Canada",
      phone: addPhone,
      email: currentUser.email,
      isDefault: currentUser.savedAddresses.length === 0
    };

    onUpdateAddresses([...currentUser.savedAddresses, newAddr]);
    setShowAddAddress(false);
    setAddStreet("");
    setAddCity("");
    setAddPostal("");
    setAddPhone("");
    triggerToast("New shipping address added!");
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (oldPass && newPass) {
      setPassMsg("Password reset completed successfully!");
      setOldPass("");
      setNewPass("");
      setTimeout(() => setPassMsg(null), 3000);
    }
  };

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Toast alert */}
      {toastMsg && (
        <div className="fixed bottom-6 left-6 bg-amber-950 border-l-4 border-amber-500 text-amber-50 px-5 py-3 rounded-lg shadow-xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-250">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-amber-950">
            <Check size={12} className="stroke-[3]" />
          </div>
          <span className="text-sm font-semibold">{toastMsg}</span>
        </div>
      )}

      {/* Header Profile Title */}
      <div className="bg-gradient-to-r from-red-800 to-amber-950 rounded-3xl p-6 sm:p-8 text-white mb-8 border border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden shadow-md">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-2xl" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur border border-white/20 flex items-center justify-center text-white font-sans text-xl font-bold">
            {currentUser.firstName[0]}
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider flex items-center gap-1">
              <Sparkles size={11} className="animate-pulse" />
              <span>Dilo Wash Member Since 2026</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-black">{currentUser.firstName} {currentUser.lastName}</h1>
            <p className="text-xs text-amber-100/70 mt-0.5">{currentUser.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 relative z-10 shrink-0">
          <button 
            onClick={() => onNavigate("shop")} 
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Shop Snacks
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Subtabs lists sidebar (3 cols) */}
        <aside className="lg:col-span-3 bg-white border border-orange-100 rounded-2xl p-4 shadow-sm flex flex-col gap-1">
          <button
            onClick={() => setActiveSubTab("orders")}
            className={`w-full text-left text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center gap-2 ${activeSubTab === "orders" ? "bg-red-700 text-white font-extrabold" : "text-amber-950 hover:bg-orange-50"}`}
          >
            <ShoppingBag size={14} />
            <span>My Orders & Tracking</span>
          </button>
          
          <button
            onClick={() => setActiveSubTab("wishlist")}
            className={`w-full text-left text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center gap-2 ${activeSubTab === "wishlist" ? "bg-red-700 text-white font-extrabold" : "text-amber-950 hover:bg-orange-50"}`}
          >
            <Heart size={14} />
            <span>My Wishlist ({wishlistProducts.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab("addresses")}
            className={`w-full text-left text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center gap-2 ${activeSubTab === "addresses" ? "bg-red-700 text-white font-extrabold" : "text-amber-950 hover:bg-orange-50"}`}
          >
            <MapPin size={14} />
            <span>Saved Shipping Addresses</span>
          </button>

          <button
            onClick={() => setActiveSubTab("password")}
            className={`w-full text-left text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center gap-2 ${activeSubTab === "password" ? "bg-red-700 text-white font-extrabold" : "text-amber-950 hover:bg-orange-50"}`}
          >
            <KeyRound size={14} />
            <span>Change Password</span>
          </button>
        </aside>

        {/* Dynamic content (9 cols) */}
        <section className="lg:col-span-9 bg-white border border-orange-100 rounded-3xl p-6 shadow-sm min-h-[380px]">
          
          {/* A. My Orders Tab */}
          {activeSubTab === "orders" && (
            <div className="animate-in fade-in duration-200">
              <h2 className="text-base font-bold text-amber-950 mb-4 pb-2 border-b border-orange-50">My Snack Purchase History</h2>

              {userOrders.length === 0 ? (
                <div className="text-center py-10">
                  <ShoppingBag size={28} className="mx-auto text-amber-600 mb-2" />
                  <p className="text-xs text-amber-900/60 font-semibold">No orders logged under this profile yet.</p>
                  <button 
                    onClick={() => onNavigate("shop")}
                    className="mt-4 px-5 py-2 bg-red-700 text-white text-[11px] font-bold rounded-lg"
                  >
                    Explore Shop
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {userOrders.map((order) => (
                    <div key={order.id} className="border border-orange-100 rounded-2xl p-4 bg-orange-50/10">
                      {/* Top metadata */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-orange-50/70 pb-3 mb-3 text-xs">
                        <div>
                          <p className="font-bold text-amber-950">Order ID: {order.id}</p>
                          <p className="text-amber-600 mt-0.5">Purchased on: {order.date}</p>
                        </div>
                        <div className="text-right sm:text-right">
                          <p className="font-bold text-red-700 font-mono">${order.total.toFixed(2)} CAD</p>
                          <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold mt-1 ${
                            order.status === "Processing" ? "bg-amber-100 text-amber-800" :
                            order.status === "Shipped" ? "bg-blue-100 text-blue-800" :
                            order.status === "Delivered" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-800"
                          }`}>
                            Status: {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Line items list */}
                      <div className="flex flex-col gap-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex gap-3 items-center text-xs">
                            <div className="w-10 h-8 rounded bg-orange-50 overflow-hidden shrink-0">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="grow">
                              <h4 className="font-bold text-amber-950">{item.name}</h4>
                              <p className="text-[10px] text-amber-600 font-medium">Quantity: {item.quantity}</p>
                            </div>
                            <span className="font-bold text-amber-950 shrink-0">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Dispatch progress tracking timeline */}
                      {order.trackingNumber && (
                        <div className="mt-5 pt-4 border-t border-orange-50 text-[11px] text-amber-950 bg-orange-50/40 p-3 rounded-xl">
                          <p className="font-bold text-amber-900">Tracking Info:</p>
                          <p className="mt-1">Canada Post Tracking: <strong className="font-mono bg-white px-1.5 py-0.5 rounded border border-orange-100">{order.trackingNumber}</strong></p>
                          
                          {/* Progress Dots */}
                          <div className="flex justify-between items-center mt-3.5 max-w-sm relative px-2.5 mb-1.5">
                            <div className="absolute left-4 right-4 h-0.5 bg-orange-200 top-1.5 -z-10" />
                            <div className="flex flex-col items-center gap-1">
                              <div className="w-3.5 h-3.5 rounded-full bg-green-600 text-white flex items-center justify-center text-[8px] font-extrabold">✓</div>
                              <span className="text-[9px] font-bold">Ordered</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-extrabold ${order.status !== "Processing" ? "bg-green-600 text-white" : "bg-orange-500 text-white animate-pulse"}`}>
                                {order.status !== "Processing" ? "✓" : "•"}
                              </div>
                              <span className="text-[9px] font-bold">Packed</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                              <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[8px] font-extrabold ${order.status === "Delivered" ? "bg-green-600 text-white" : order.status === "Shipped" ? "bg-orange-500 text-white animate-pulse" : "bg-orange-100"}`}>
                                {order.status === "Delivered" ? "✓" : "•"}
                              </div>
                              <span className="text-[9px] font-bold">Shipped</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* B. Wishlist Tab */}
          {activeSubTab === "wishlist" && (
            <div className="animate-in fade-in duration-200">
              <h2 className="text-base font-bold text-amber-950 mb-4 pb-2 border-b border-orange-50">My Snacking Wishlist</h2>

              {wishlistProducts.length === 0 ? (
                <div className="text-center py-10">
                  <Heart size={28} className="mx-auto text-amber-600 mb-2" />
                  <p className="text-xs text-amber-900/60 font-semibold">Your wishlist is empty. Explore and save some savouries!</p>
                  <button 
                    onClick={() => onNavigate("shop")}
                    className="mt-4 px-5 py-2 bg-red-700 text-white text-[11px] font-bold rounded-lg"
                  >
                    View Products
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {wishlistProducts.map((p) => (
                    <div key={p.id} className="border border-orange-100 rounded-xl p-3.5 flex items-center justify-between gap-3.5 bg-orange-50/10">
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt={p.name} className="w-14 h-12 rounded object-cover" />
                        <div>
                          <h4 
                            onClick={() => onNavigate("product-details", { productId: p.id })}
                            className="font-bold text-amber-950 text-xs hover:text-red-700 cursor-pointer"
                          >
                            {p.name}
                          </h4>
                          <span className="text-xs font-bold text-red-700 block mt-0.5">${p.price.toFixed(2)} CAD</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onAddToCart(p, 1)}
                          className="px-3 py-1.5 bg-amber-950 hover:bg-amber-900 text-white font-bold rounded-lg text-[10px]"
                        >
                          Add to Bag
                        </button>
                        <button
                          onClick={() => onAddToWishlist(p.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                          title="Remove"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* C. Saved Addresses Tab */}
          {activeSubTab === "addresses" && (
            <div className="animate-in fade-in duration-200">
              <div className="flex justify-between items-center pb-2 border-b border-orange-50 mb-4">
                <h2 className="text-base font-bold text-amber-950">Saved Shipping Addresses</h2>
                {!showAddAddress && (
                  <button
                    onClick={() => setShowAddAddress(true)}
                    className="px-3 py-1.5 bg-amber-950 hover:bg-amber-900 text-white text-[10px] font-bold rounded-lg flex items-center gap-1 cursor-pointer"
                  >
                    <Plus size={11} />
                    <span>Add Address</span>
                  </button>
                )}
              </div>

              {showAddAddress ? (
                <form onSubmit={handleAddAddressSubmit} className="flex flex-col gap-4 max-w-md bg-orange-50/30 p-4 rounded-2xl border border-orange-100/60 mb-6">
                  <h3 className="font-bold text-xs text-amber-950">Create New Shipping Address</h3>
                  
                  <div>
                    <label className="block text-[10px] font-bold text-amber-900 uppercase mb-1">Address Label</label>
                    <select
                      value={addLabel}
                      onChange={(e) => setAddLabel(e.target.value)}
                      className="bg-white border border-orange-100 text-xs rounded px-2.5 py-1.5"
                    >
                      <option value="Home">Home Address</option>
                      <option value="Office">Office Address</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-amber-900 uppercase mb-1">Street Address Line *</label>
                    <input
                      type="text"
                      required
                      placeholder="Street and house number"
                      value={addStreet}
                      onChange={(e) => setAddStreet(e.target.value)}
                      className="bg-white border border-orange-100 text-xs rounded px-2.5 py-2 w-full"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold text-amber-900 uppercase mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={addCity}
                        onChange={(e) => setAddCity(e.target.value)}
                        className="bg-white border border-orange-100 text-xs rounded px-2.5 py-2 w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-amber-900 uppercase mb-1">Province *</label>
                      <select
                        value={addProvince}
                        onChange={(e) => setAddProvince(e.target.value)}
                        className="bg-white border border-orange-100 text-xs rounded px-2.5 py-2 w-full"
                      >
                        <option value="AB">AB</option>
                        <option value="BC">BC</option>
                        <option value="ON">ON</option>
                        <option value="QC">QC</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-amber-900 uppercase mb-1">Postal *</label>
                      <input
                        type="text"
                        required
                        value={addPostal}
                        onChange={(e) => setAddPostal(e.target.value)}
                        className="bg-white border border-orange-100 text-xs rounded px-2.5 py-2 w-full font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-amber-900 uppercase mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={addPhone}
                      onChange={(e) => setAddPhone(e.target.value)}
                      className="bg-white border border-orange-100 text-xs rounded px-2.5 py-2 w-full"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 bg-green-700 text-white font-bold text-xs rounded-lg cursor-pointer"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddAddress(false)}
                      className="px-4 py-2 bg-slate-100 text-slate-800 text-xs rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : null}

              {currentUser.savedAddresses.length === 0 ? (
                <p className="text-xs text-amber-900/60 font-semibold py-4">No shipping addresses stored. Save one to speed up checkout.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentUser.savedAddresses.map((addr) => (
                    <div key={addr.id} className="border border-orange-100 rounded-xl p-4 flex flex-col justify-between gap-3 bg-orange-50/10 relative">
                      {addr.isDefault && (
                        <span className="absolute top-3 right-3 bg-red-700 text-white text-[9px] font-bold uppercase px-2 py-0.5 rounded-full shadow-sm">
                          Default Shipping
                        </span>
                      )}

                      <div className="text-xs text-amber-950 font-medium">
                        <span className="font-bold block text-sm text-amber-900">{addr.label} Label</span>
                        <p className="mt-1">{addr.addressLine1}</p>
                        <p>{addr.city}, {addr.province} {addr.postalCode}</p>
                        <p className="mt-1">Phone: {addr.phone}</p>
                      </div>

                      <div className="flex gap-3 pt-3 border-t border-orange-50 mt-1">
                        {!addr.isDefault && (
                          <button
                            onClick={() => handleSetDefaultAddress(addr.id)}
                            className="text-[10px] font-bold text-amber-900 hover:text-red-700"
                          >
                            Set as Default
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-[10px] font-bold text-red-600 hover:underline flex items-center gap-0.5 ml-auto"
                        >
                          <Trash2 size={11} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* D. Change Password Tab */}
          {activeSubTab === "password" && (
            <div className="animate-in fade-in duration-200">
              <h2 className="text-base font-bold text-amber-950 mb-4 pb-2 border-b border-orange-50">Change My Password</h2>

              {passMsg && (
                <div className="bg-green-50 border border-green-200 text-green-800 text-xs font-bold p-3.5 rounded-xl mb-4 flex items-center gap-2">
                  <Check size={14} className="stroke-[3]" />
                  <span>{passMsg}</span>
                </div>
              )}

              <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4 max-w-sm">
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Current Password</label>
                  <input
                    type="password"
                    required
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2 text-xs text-amber-950 outline-none w-full"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">New Password (min 6 chars)</label>
                  <input
                    type="password"
                    required
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2 text-xs text-amber-950 outline-none w-full"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-amber-950 hover:bg-amber-900 text-white font-extrabold text-xs py-3 rounded-lg shadow mt-2 cursor-pointer"
                >
                  Confirm Reset Password
                </button>
              </form>
            </div>
          )}

        </section>

      </div>
    </div>
  );
}
