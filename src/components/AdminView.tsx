import React, { useState } from "react";
import { 
  TrendingUp, BarChart2, Package, ShoppingCart, Users, Percent, Plus, 
  Trash2, ShieldCheck, RefreshCw, Layers, Edit2, AlertCircle, TrendingDown,
  DollarSign, Check, Award
} from "lucide-react";
import { Product, Order, Coupon, UserSession } from "../types";

interface AdminViewProps {
  products: Product[];
  orders: Order[];
  coupons: Coupon[];
  onUpdateStock: (productId: string, stock: number) => void;
  onUpdatePrice: (productId: string, price: number) => void;
  onUpdateOrderStatus: (orderId: string, status: "Processing" | "Shipped" | "Delivered" | "Cancelled") => void;
  onAddCoupon: (coupon: Coupon) => void;
  onNavigate: (page: string, extra?: any) => void;
}

export default function AdminView({
  products,
  orders,
  coupons,
  onUpdateStock,
  onUpdatePrice,
  onUpdateOrderStatus,
  onAddCoupon,
  onNavigate
}: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<"analytics" | "products" | "orders" | "customers" | "coupons">("analytics");
  
  // Coupon state
  const [newCode, setNewCode] = useState("");
  const [newType, setNewType] = useState<"percentage" | "fixed">("percentage");
  const [newValue, setNewValue] = useState(15);
  const [newMin, setNewMin] = useState(0);
  const [newDesc, setNewDesc] = useState("");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  // Stock edit modal-like states
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [tempStock, setTempStock] = useState(0);
  const [tempPrice, setTempPrice] = useState(0.00);

  // Recalculate metrics based on orders
  const totalSales = orders
    .filter(o => o.status !== "Cancelled")
    .reduce((acc, o) => acc + o.total, 0);

  const totalItemCountSold = orders
    .filter(o => o.status !== "Cancelled")
    .reduce((acc, o) => acc + o.items.reduce((sum, item) => sum + item.quantity, 0), 0);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCode.trim() || !newDesc.trim()) return;

    const coupon: Coupon = {
      code: newCode.trim().toUpperCase(),
      discountType: newType,
      value: newValue,
      minPurchase: newMin > 0 ? newMin : undefined,
      description: newDesc.trim()
    };

    onAddCoupon(coupon);
    setNewCode("");
    setNewDesc("");
    setNewMin(0);
    setCouponMsg(`Coupon "${coupon.code}" successfully added to registry!`);
    setTimeout(() => setCouponMsg(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Title block */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-orange-100 pb-5">
        <div>
          <span className="text-xs font-bold text-amber-600 tracking-wider uppercase bg-orange-50 px-3 py-1 rounded-full">
            Dilo Wash Hub Control Panel
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-950 tracking-tight mt-1.5 font-sans">
            Snack Brand Admin Dashboard
          </h1>
        </div>

        {/* Quick Tabs toggler */}
        <div className="flex bg-amber-50 p-1 rounded-xl border border-amber-100 text-xs font-bold text-amber-950 overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-2 rounded-lg transition-all shrink-0 cursor-pointer ${activeTab === "analytics" ? "bg-amber-950 text-white" : "hover:bg-amber-100"}`}
          >
            <BarChart2 size={13} className="inline mr-1" />
            Analytics
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 rounded-lg transition-all shrink-0 cursor-pointer ${activeTab === "products" ? "bg-amber-950 text-white" : "hover:bg-amber-100"}`}
          >
            <Package size={13} className="inline mr-1" />
            Products & Stock
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`px-4 py-2 rounded-lg transition-all shrink-0 cursor-pointer ${activeTab === "orders" ? "bg-amber-950 text-white" : "hover:bg-amber-100"}`}
          >
            <ShoppingCart size={13} className="inline mr-1" />
            Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab("coupons")}
            className={`px-4 py-2 rounded-lg transition-all shrink-0 cursor-pointer ${activeTab === "coupons" ? "bg-amber-950 text-white" : "hover:bg-amber-100"}`}
          >
            <Percent size={13} className="inline mr-1" />
            Coupons ({coupons.length})
          </button>
        </div>
      </div>

      {/* 1. Analytics & Reports tab */}
      {activeTab === "analytics" && (
        <div className="flex flex-col gap-8 animate-in fade-in duration-200">
          {/* Key cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Total Sales</span>
                <span className="text-2xl font-black text-amber-950 block mt-1">${totalSales.toFixed(2)} CAD</span>
                <span className="text-[10px] text-green-700 font-bold flex items-center gap-0.5 mt-1.5">
                  <TrendingUp size={11} />
                  <span>+14.2% versus last week</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-50 text-red-600 flex items-center justify-center shrink-0">
                <DollarSign size={20} />
              </div>
            </div>

            <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Total Orders</span>
                <span className="text-2xl font-black text-amber-950 block mt-1">{orders.length} orders</span>
                <span className="text-[10px] text-green-700 font-bold flex items-center gap-0.5 mt-1.5">
                  <TrendingUp size={11} />
                  <span>+8.1% vs last week</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-50 text-red-600 flex items-center justify-center shrink-0">
                <ShoppingCart size={20} />
              </div>
            </div>

            <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Snacks Sold</span>
                <span className="text-2xl font-black text-amber-950 block mt-1">{totalItemCountSold} units</span>
                <span className="text-[10px] text-amber-500 font-semibold flex items-center gap-0.5 mt-1.5">
                  <span>Standard packaging velocity</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-50 text-red-600 flex items-center justify-center shrink-0">
                <Package size={20} />
              </div>
            </div>

            <div className="bg-white border border-orange-100 rounded-2xl p-5 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] text-amber-600 font-bold uppercase tracking-wider block">Active Customers</span>
                <span className="text-2xl font-black text-amber-950 block mt-1">112 active</span>
                <span className="text-[10px] text-green-700 font-bold flex items-center gap-0.5 mt-1.5">
                  <TrendingUp size={11} />
                  <span>24 registers across Canada</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-orange-50 text-red-600 flex items-center justify-center shrink-0">
                <Users size={20} />
              </div>
            </div>

          </div>

          {/* Elegant inline SVG graphics dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Sales Chart (SVG rendering) */}
            <div className="bg-white border border-orange-100 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-amber-950 text-sm mb-1">Weekly Sales Velocity</h3>
              <p className="text-[10px] text-amber-600 font-medium mb-6">Secured transactions across Canada (in CAD)</p>

              {/* Custom SVG line chart */}
              <div className="w-full h-48 bg-orange-50/20 rounded-xl border border-orange-50 p-4 flex flex-col justify-between">
                <svg viewBox="0 0 500 120" className="w-full h-full overflow-visible">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="500" y2="20" stroke="#fef3c7" strokeWidth="1" />
                  <line x1="0" y1="60" x2="500" y2="60" stroke="#fef3c7" strokeWidth="1" />
                  <line x1="0" y1="100" x2="500" y2="100" stroke="#fef3c7" strokeWidth="1" />

                  {/* Shaded Area */}
                  <path
                    d="M 10 120 L 10 90 L 90 70 L 170 85 L 250 50 L 330 65 L 410 40 L 490 20 L 490 120 Z"
                    fill="rgba(185, 28, 28, 0.05)"
                  />

                  {/* Plot Path */}
                  <path
                    d="M 10 90 L 90 70 L 170 85 L 250 50 L 330 65 L 410 40 L 490 20"
                    fill="none"
                    stroke="#b91c1c"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Dots */}
                  <circle cx="10" cy="90" r="4" fill="#b91c1c" />
                  <circle cx="90" cy="70" r="4" fill="#b91c1c" />
                  <circle cx="170" cy="85" r="4" fill="#b91c1c" />
                  <circle cx="250" cy="50" r="4" fill="#b91c1c" />
                  <circle cx="330" cy="65" r="4" fill="#b91c1c" />
                  <circle cx="410" cy="40" r="4" fill="#b91c1c" />
                  <circle cx="490" cy="20" r="4" fill="#d97706" />

                  {/* Tooltip dot */}
                  <circle cx="490" cy="20" r="7" fill="none" stroke="#d97706" strokeWidth="2" className="animate-ping" />
                </svg>

                {/* Legend labels */}
                <div className="flex justify-between text-[10px] text-amber-700 font-mono font-semibold pt-2 border-t border-orange-50">
                  <span>Mon (Jul 02)</span>
                  <span>Wed</span>
                  <span>Fri</span>
                  <span>Today (Jul 08)</span>
                </div>
              </div>
            </div>

            {/* Snack Category Ratios (SVG rendering) */}
            <div className="bg-white border border-orange-100 rounded-3xl p-6 shadow-sm">
              <h3 className="font-bold text-amber-950 text-sm mb-1">Snack Category Ratios</h3>
              <p className="text-[10px] text-amber-600 font-medium mb-6">Distribution of current stock counts</p>

              <div className="grid grid-cols-2 gap-4 items-center h-48">
                {/* SVG Ring Pie Chart */}
                <div className="relative w-full aspect-square flex items-center justify-center">
                  <svg viewBox="0 0 100 100" className="w-full max-w-32 h-full -rotate-90">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#f3f4f6" strokeWidth="12" />
                    {/* Ring segments */}
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#b91c1c" strokeWidth="12" strokeDasharray="100 251.2" strokeDashoffset="0" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#d97706" strokeWidth="12" strokeDasharray="70 251.2" strokeDashoffset="-100" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray="40 251.2" strokeDashoffset="-170" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#6b7280" strokeWidth="12" strokeDasharray="41.2 251.2" strokeDashoffset="-210" />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-[10px] text-amber-600 uppercase tracking-widest font-bold">Total Stock</span>
                    <span className="text-base font-black text-amber-950">345 pcs</span>
                  </div>
                </div>

                {/* Labels color legend */}
                <div className="flex flex-col gap-2 text-[11px] font-medium text-amber-950">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-red-700 rounded-full" />
                    <span>Crunchy Savouries (40%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
                    <span>Traditional Snacks (28%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
                    <span>Spicy Mixes (16%)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 bg-gray-500 rounded-full" />
                    <span>Other categories (16%)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Products & Stock management tab */}
      {activeTab === "products" && (
        <div className="bg-white border border-orange-100 rounded-3xl p-5 shadow-sm animate-in fade-in duration-200">
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-orange-50">
            <h3 className="font-bold text-amber-950 text-base">Inventory & Price Adjustments</h3>
            <span className="text-xs text-amber-600 font-semibold bg-orange-50 px-2.5 py-1 rounded-full">
              {products.length} catalog items tracked
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-amber-50 border-b border-orange-100 font-bold text-amber-900">
                  <th className="p-3 rounded-l-lg">Snack Product</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Net Weight</th>
                  <th className="p-3">Current Price</th>
                  <th className="p-3">Inventory Stock</th>
                  <th className="p-3 rounded-r-lg text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-orange-50/60 font-medium text-amber-950">
                {products.map((p) => {
                  const isEditing = editingProductId === p.id;
                  return (
                    <tr key={p.id} className="hover:bg-orange-50/20">
                      <td className="p-3">
                        <div className="flex items-center gap-2.5">
                          <img src={p.images[0]} alt={p.name} className="w-10 h-8 rounded object-cover" />
                          <div>
                            <span className="font-bold block">{p.name}</span>
                            <span className="text-[10px] text-amber-600 font-mono uppercase tracking-wide">ID: {p.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">{p.category}</td>
                      <td className="p-3 font-mono">{p.weight}</td>
                      <td className="p-3">
                        {isEditing ? (
                          <input
                            type="number"
                            step="0.1"
                            value={tempPrice}
                            onChange={(e) => setTempPrice(parseFloat(e.target.value) || 0)}
                            className="bg-white border border-orange-200 rounded px-1.5 py-1 w-16 font-mono text-xs outline-none"
                          />
                        ) : (
                          <span className="font-bold text-red-700 font-mono">${p.price.toFixed(2)} CAD</span>
                        )}
                      </td>
                      <td className="p-3">
                        {isEditing ? (
                          <input
                            type="number"
                            value={tempStock}
                            onChange={(e) => setTempStock(parseInt(e.target.value) || 0)}
                            className="bg-white border border-orange-200 rounded px-1.5 py-1 w-16 font-mono text-xs outline-none"
                          />
                        ) : (
                          <span className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-bold ${p.stock < 22 ? "bg-red-100 text-red-800 animate-pulse" : "bg-green-100 text-green-800"}`}>
                            {p.stock} units
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        {isEditing ? (
                          <div className="flex gap-2 justify-end">
                            <button
                              onClick={() => {
                                onUpdateStock(p.id, tempStock);
                                onUpdatePrice(p.id, tempPrice);
                                setEditingProductId(null);
                              }}
                              className="px-2.5 py-1.5 bg-green-700 text-white font-bold rounded-lg hover:bg-green-600"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingProductId(null)}
                              className="px-2.5 py-1.5 bg-slate-100 text-slate-800 rounded-lg"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setEditingProductId(p.id);
                              setTempStock(p.stock);
                              setTempPrice(p.price);
                            }}
                            className="px-2 py-1 border border-orange-200 text-amber-900 hover:bg-orange-50 hover:text-red-700 rounded-lg font-bold flex items-center gap-1 ml-auto"
                          >
                            <Edit2 size={11} />
                            <span>Edit</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. Orders list & dispatch management tab */}
      {activeTab === "orders" && (
        <div className="bg-white border border-orange-100 rounded-3xl p-5 shadow-sm animate-in fade-in duration-200">
          <div className="flex justify-between items-center pb-4 mb-4 border-b border-orange-50">
            <h3 className="font-bold text-amber-950 text-base">Secured Customer Transactions</h3>
            <span className="text-xs text-amber-600 font-semibold bg-orange-50 px-2.5 py-1 rounded-full">
              {orders.length} transactions processed
            </span>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-10">
              <AlertCircle size={28} className="mx-auto text-amber-600 mb-2" />
              <p className="text-xs text-amber-900/60 font-semibold">No orders secured in local state database yet.</p>
              <p className="text-[10px] text-amber-600 mt-0.5">Place mock orders using the Cart & Checkout page!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-amber-50 border-b border-orange-100 font-bold text-amber-900">
                    <th className="p-3 rounded-l-lg">Order ID</th>
                    <th className="p-3">Customer Email</th>
                    <th className="p-3">Transaction Date</th>
                    <th className="p-3">Line items Summary</th>
                    <th className="p-3">Amount Paid</th>
                    <th className="p-3">Order Status</th>
                    <th className="p-3 rounded-r-lg text-right">Dispatch Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-orange-50/60 font-medium text-amber-950">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-orange-50/20">
                      <td className="p-3 font-bold text-amber-950">{o.id}</td>
                      <td className="p-3">{o.shippingAddress.email}</td>
                      <td className="p-3 font-mono">{o.date}</td>
                      <td className="p-3 truncate max-w-xs font-mono font-medium">
                        {o.items.map(i => `${i.name} (x${i.quantity})`).join(", ")}
                      </td>
                      <td className="p-3 font-bold text-red-700 font-mono">${o.total.toFixed(2)}</td>
                      <td className="p-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          o.status === "Processing" ? "bg-amber-100 text-amber-800" :
                          o.status === "Shipped" ? "bg-blue-100 text-blue-800" :
                          o.status === "Delivered" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-800"
                        }`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <select
                          value={o.status}
                          onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as any)}
                          className="bg-amber-50 border border-amber-100 rounded px-1.5 py-1 text-[11px] font-bold text-amber-950 outline-none"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 4. Coupons creation & registry tab */}
      {activeTab === "coupons" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in duration-200">
          
          {/* Coupon creation form (5 cols) */}
          <div className="lg:col-span-5 bg-white border border-orange-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-bold text-amber-950 text-base mb-4 flex items-center gap-1.5">
              <Plus size={16} className="text-red-700" />
              <span>Create New Promotional Coupon</span>
            </h3>

            {couponMsg && (
              <div className="bg-green-50 border border-green-200 text-green-800 text-xs font-semibold p-3.5 rounded-xl mb-4 flex items-center gap-2">
                <Check size={14} className="stroke-[3]" />
                <span>{couponMsg}</span>
              </div>
            )}

            <form onSubmit={handleCouponSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Unique Coupon Code *</label>
                <input
                  type="text"
                  placeholder="e.g. SNACKY25"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full uppercase focus:border-amber-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Discount Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as any)}
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full"
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="fixed">Fixed Dollar ($)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Discount Value *</label>
                  <input
                    type="number"
                    value={newValue}
                    onChange={(e) => setNewValue(parseFloat(e.target.value) || 0)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Min Purchase Requirement (CAD)</label>
                <input
                  type="number"
                  placeholder="e.g. 40"
                  value={newMin}
                  onChange={(e) => setNewMin(parseFloat(e.target.value) || 0)}
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Description *</label>
                <input
                  type="text"
                  placeholder="Save 25% on our new savouries!"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 bg-amber-950 hover:bg-amber-900 text-white font-extrabold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Register Promo Coupon
              </button>
            </form>
          </div>

          {/* Active coupons list (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-orange-100 rounded-3xl p-5 shadow-sm">
            <h3 className="font-bold text-amber-950 text-base mb-4 border-b border-orange-50 pb-2.5">
              Active Brand Coupons ({coupons.length})
            </h3>

            <div className="flex flex-col gap-3.5">
              {coupons.map((c) => (
                <div key={c.code} className="bg-orange-50/30 border border-orange-100 rounded-xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs font-mono font-bold text-red-700 bg-white border border-orange-100 px-2 py-0.5 rounded select-all shadow-sm">
                      {c.code}
                    </span>
                    <h4 className="font-bold text-amber-950 text-xs mt-2">{c.description}</h4>
                    <p className="text-[10px] text-amber-600 mt-0.5 font-medium">
                      Discount value: <strong className="text-amber-950">{c.value}{c.discountType === "percentage" ? "%" : " CAD"}</strong>
                      {c.minPurchase && <span> • Min Order Required: <strong className="text-amber-950">${c.minPurchase} CAD</strong></span>}
                    </p>
                  </div>
                  
                  <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full shrink-0">
                    Active System
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
