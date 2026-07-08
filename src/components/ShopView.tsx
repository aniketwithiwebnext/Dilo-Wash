import { useState, useEffect } from "react";
import { 
  SlidersHorizontal, X, ArrowUpDown, Flame, Star, ShoppingCart, 
  Heart, Eye, Check, RefreshCw, HelpCircle
} from "lucide-react";
import { Product } from "../types";

interface ShopViewProps {
  products: Product[];
  categories: string[];
  initialFilters?: {
    category?: string;
    search?: string;
    filterBy?: string;
    sortBy?: string;
  };
  onNavigate: (page: string, extra?: any) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onAddToWishlist: (productId: string) => void;
  wishlist: string[];
}

export default function ShopView({
  products,
  categories,
  initialFilters,
  onNavigate,
  onAddToCart,
  onAddToWishlist,
  wishlist
}: ShopViewProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(15);
  const [selectedSpice, setSelectedSpice] = useState<string>("All");
  const [sortBy, setSortBy] = useState("default");
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Synchronize with navigation state
  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.category) setSelectedCategory(initialFilters.category);
      if (initialFilters.search) setSearchQuery(initialFilters.search);
      if (initialFilters.sortBy) setSortBy(initialFilters.sortBy);
      if (initialFilters.filterBy === "new") {
        setSelectedSpice("All");
      }
    }
  }, [initialFilters]);

  // Handle clear all filters
  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setMaxPrice(15);
    setSelectedSpice("All");
    setSortBy("default");
  };

  const triggerCartSuccess = (pName: string) => {
    setSuccessMsg(`Added "${pName}" to your shopping cart!`);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 3000);
  };

  // Filtering Logic
  const filteredProducts = products.filter(product => {
    // Category match
    const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
    
    // Search match
    const searchMatch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.ingredients.some(i => i.toLowerCase().includes(searchQuery.toLowerCase()));

    // Price match
    const priceMatch = product.price <= maxPrice;

    // Spice match
    const spiceMatch = selectedSpice === "All" || product.spiceLevel === selectedSpice;

    // Is new arrivals if filter is passed
    const isNewMatch = initialFilters?.filterBy !== "new" || product.isNewArrival;

    return categoryMatch && searchMatch && priceMatch && spiceMatch && isNewMatch;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "popularity") return b.reviewCount - a.reviewCount;
    return 0; // default
  });

  // Helper color for spice level badge
  const getSpiceBadge = (spice: string) => {
    switch (spice) {
      case "None":
        return "bg-slate-100 text-slate-800 border-slate-200";
      case "Mild":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Spicy":
        return "bg-red-50 text-red-700 border-red-100";
      case "Extra Spicy":
        return "bg-purple-50 text-purple-700 border-purple-100";
      default:
        return "bg-slate-50 text-slate-600";
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Toast notification for adding to cart */}
      {successMsg && (
        <div className="fixed bottom-6 left-6 bg-amber-950 border-l-4 border-amber-500 text-amber-50 px-5 py-3 rounded-lg shadow-xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-250">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-amber-950">
            <Check size={12} className="stroke-[3]" />
          </div>
          <span className="text-sm font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Breadcrumb & Title */}
      <div className="mb-8">
        <nav className="text-xs text-amber-700 font-medium flex items-center gap-1.5 mb-2">
          <button onClick={() => onNavigate("home")} className="hover:underline">Home</button>
          <span>/</span>
          <span className="text-amber-950 font-semibold">Shop Indian Snacks</span>
        </nav>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-amber-950 tracking-tight">
          Browse Our Snacking Catalog
        </h1>
        <p className="text-sm text-amber-900/70 mt-1">
          Explore authentic, home-cooked savouries packed fresh and distributed across all of Canada.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block bg-white border border-orange-100 rounded-2xl p-5 shadow-sm sticky top-28 self-start max-h-[80vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-orange-50 pb-3 mb-4">
            <h2 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
              <SlidersHorizontal size={16} className="text-red-700" />
              <span>Filters</span>
            </h2>
            <button 
              onClick={handleResetFilters}
              className="text-[11px] text-red-600 hover:text-red-700 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw size={10} />
              Reset All
            </button>
          </div>

          {/* Search Local */}
          <div className="mb-5">
            <label className="block text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">Search</label>
            <input 
              type="text" 
              placeholder="e.g., Peanut, Banana..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2 outline-none text-amber-950 focus:border-amber-300 transition-colors"
            />
          </div>

          {/* Categories Filter */}
          <div className="mb-5">
            <label className="block text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">Snack Category</label>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-left text-xs px-2.5 py-1.5 rounded-md transition-all font-medium ${selectedCategory === cat ? "bg-red-700 text-white font-bold" : "text-amber-950 hover:bg-orange-50"}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Slider */}
          <div className="mb-5">
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs font-bold text-amber-900 uppercase tracking-wider">Max Price</label>
              <span className="text-xs font-bold text-red-700">${maxPrice.toFixed(2)} CAD</span>
            </div>
            <input 
              type="range" 
              min="4" 
              max="15" 
              step="0.5"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseFloat(e.target.value))}
              className="w-full accent-red-700 cursor-pointer h-1.5 bg-orange-100 rounded"
            />
            <div className="flex justify-between text-[10px] text-amber-600 font-medium mt-1">
              <span>$4.00</span>
              <span>$15.00</span>
            </div>
          </div>

          {/* Spice Level Filter */}
          <div className="mb-2">
            <label className="block text-xs font-bold text-amber-900 uppercase tracking-wider mb-2">Spice Tolerance</label>
            <div className="flex flex-wrap gap-1.5">
              {["All", "None", "Mild", "Medium", "Spicy", "Extra Spicy"].map((spice) => (
                <button
                  key={spice}
                  onClick={() => setSelectedSpice(spice)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${selectedSpice === spice ? "bg-amber-950 text-white border-amber-950 font-semibold" : "bg-white text-amber-950 border-orange-100 hover:border-amber-200"}`}
                >
                  {spice}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Mobile Filter Button */}
        <div className="lg:hidden flex items-center justify-between bg-orange-50/70 border border-orange-100 rounded-xl p-3 mb-4">
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="flex items-center gap-1.5 text-xs font-bold text-amber-950"
          >
            <SlidersHorizontal size={14} className="text-red-700" />
            <span>Open Filters / Search</span>
          </button>
          
          <div className="flex items-center gap-1">
            <span className="text-[11px] text-amber-800 font-medium">{filteredProducts.length} results</span>
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {showFiltersMobile && (
          <div className="lg:hidden bg-white border border-orange-100 rounded-xl p-4 shadow-md mb-6 animate-in slide-in-from-top-4 duration-200">
            <div className="flex items-center justify-between pb-2 border-b border-orange-50 mb-3">
              <span className="text-xs font-bold text-amber-950 uppercase">Filter Catalog</span>
              <button onClick={() => setShowFiltersMobile(false)} className="text-amber-800">
                <X size={16} />
              </button>
            </div>
            
            {/* Search */}
            <div className="mb-4">
              <input 
                type="text" 
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs bg-amber-50 border border-amber-100 rounded-lg px-3.5 py-2 outline-none"
              />
            </div>

            {/* Categories */}
            <div className="mb-4">
              <span className="block text-xs font-bold text-amber-900 mb-1.5">Categories</span>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-xs px-2.5 py-1 rounded transition-colors ${selectedCategory === cat ? "bg-red-700 text-white" : "bg-orange-50 text-amber-950"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Spice levels */}
            <div className="mb-4">
              <span className="block text-xs font-bold text-amber-900 mb-1.5">Spice Level</span>
              <div className="flex flex-wrap gap-1.5">
                {["All", "None", "Mild", "Medium", "Spicy", "Extra Spicy"].map((spice) => (
                  <button
                    key={spice}
                    onClick={() => setSelectedSpice(spice)}
                    className={`text-xs px-2.5 py-1 rounded border ${selectedSpice === spice ? "bg-amber-950 text-white" : "bg-white"}`}
                  >
                    {spice}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handleResetFilters}
                className="grow bg-slate-100 text-slate-800 text-xs font-bold py-2 rounded-lg"
              >
                Reset Filters
              </button>
              <button 
                onClick={() => setShowFiltersMobile(false)}
                className="grow bg-red-700 text-white text-xs font-bold py-2 rounded-lg"
              >
                Apply Filters
              </button>
            </div>
          </div>
        )}

        {/* Shop Grid (3/4 column) */}
        <section className="lg:col-span-3">
          
          {/* Top Sorting Bar */}
          <div className="bg-white border border-orange-50 rounded-xl p-3.5 flex flex-col sm:flex-row justify-between items-center gap-3.5 mb-6 shadow-sm">
            <span className="text-xs text-amber-900/80 font-medium">
              Showing <strong className="text-amber-950">{sortedProducts.length}</strong> delicious Indian snacks
            </span>
            
            <div className="flex items-center gap-2">
              <span className="text-xs text-amber-800 font-semibold flex items-center gap-1 shrink-0">
                <ArrowUpDown size={12} />
                Sort By:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-amber-50 border border-amber-100 text-xs rounded-lg px-2.5 py-1.5 outline-none font-medium text-amber-950 focus:border-amber-300"
              >
                <option value="default">Fresh Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Customer Ratings</option>
                <option value="popularity">Most Popular Reviews</option>
              </select>
            </div>
          </div>

          {/* Empty State */}
          {sortedProducts.length === 0 && (
            <div className="bg-white border border-orange-100 rounded-2xl p-12 text-center shadow-sm">
              <div className="w-14 h-14 bg-amber-50 rounded-full flex items-center justify-center text-amber-600 mx-auto mb-4">
                <HelpCircle size={28} />
              </div>
              <h3 className="text-lg font-bold text-amber-950">No snacks match your filters</h3>
              <p className="text-xs text-amber-900/60 mt-1 max-w-sm mx-auto">
                Try widening your price range, choosing another category, or selecting "All" spice levels.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-5 px-5 py-2 bg-red-700 hover:bg-red-600 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Reset Filter Settings
              </button>
            </div>
          )}

          {/* Grid list of snack products */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-xl overflow-hidden border border-orange-100 shadow-sm hover:shadow-xl hover:border-amber-200 transition-all flex flex-col relative group h-full"
                  id={`shop-product-${product.id}`}
                >
                  {/* Bestseller/New Badge */}
                  {product.isBestSeller && (
                    <span className="absolute top-3 left-3 bg-red-700 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10 shadow-sm flex items-center gap-0.5">
                      <Flame size={10} />
                      Bestseller
                    </span>
                  )}
                  {!product.isBestSeller && product.isNewArrival && (
                    <span className="absolute top-3 left-3 bg-amber-500 text-amber-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full z-10 shadow-sm">
                      New
                    </span>
                  )}

                  {/* Wishlist Toggle Button */}
                  <button
                    onClick={() => onAddToWishlist(product.id)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/90 backdrop-blur-sm text-amber-950 hover:text-red-600 shadow-sm hover:scale-105 transition-all cursor-pointer z-10"
                    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                  >
                    <Heart size={14} className={isWishlisted ? "fill-red-600 text-red-600" : ""} />
                  </button>

                  {/* Image wrapper */}
                  <div 
                    onClick={() => onNavigate("product-details", { productId: product.id })}
                    className="w-full aspect-[4/3] bg-orange-50 overflow-hidden relative cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/95 backdrop-blur-sm text-amber-950 text-xs font-bold px-4 py-2 rounded-lg shadow flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all">
                        <Eye size={13} />
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Details Card */}
                  <div className="p-4 flex flex-col grow">
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="text-[9px] text-amber-500 uppercase tracking-widest font-extrabold">
                        {product.category}
                      </p>
                      
                      {/* Spice Level indicator */}
                      <span className={`text-[9px] font-semibold border px-2 py-0.5 rounded-full uppercase tracking-wide ${getSpiceBadge(product.spiceLevel)}`}>
                        {product.spiceLevel} Spice
                      </span>
                    </div>

                    <h3 
                      onClick={() => onNavigate("product-details", { productId: product.id })}
                      className="font-bold text-amber-950 text-base mt-1.5 cursor-pointer hover:text-red-700 transition-colors line-clamp-1"
                    >
                      {product.name}
                    </h3>

                    {/* Star Ratings */}
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <div className="flex text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            size={11} 
                            className={i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-amber-200"} 
                          />
                        ))}
                      </div>
                      <span className="text-xs font-bold text-amber-950">{product.rating}</span>
                      <span className="text-[10px] text-amber-500 font-medium">({product.reviewCount})</span>
                    </div>

                    <p className="text-xs text-amber-900/70 mt-2.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Price and weight at the bottom */}
                    <div className="mt-4 pt-3 border-t border-orange-50 flex items-center justify-between gap-2 grow justify-end">
                      <div>
                        <span className="text-sm font-black text-red-700">${product.price.toFixed(2)} CAD</span>
                        <span className="text-[10px] text-amber-600 block">Net Weight: {product.weight}</span>
                      </div>
                      <button
                        onClick={() => {
                          onAddToCart(product, 1);
                          triggerCartSuccess(product.name);
                        }}
                        className="bg-amber-950 hover:bg-red-700 text-white p-2.5 rounded-lg transition-all cursor-pointer shadow hover:shadow-md flex items-center justify-center"
                        title="Add to Cart"
                      >
                        <ShoppingCart size={15} />
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </section>

      </div>
    </div>
  );
}
