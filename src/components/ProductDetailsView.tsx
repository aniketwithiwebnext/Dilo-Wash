import React, { useState, useEffect } from "react";
import { 
  Star, Heart, ShoppingBag, Truck, ShieldCheck, Flame, Scale, Check, 
  ChevronRight, Sparkles, MessageSquare, Award, ArrowLeft, Send
} from "lucide-react";
import { Product, Review, NutritionFact } from "../types";

interface ProductDetailsProps {
  product: Product;
  products: Product[]; // for related products and recently viewed
  onNavigate: (page: string, extra?: any) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onAddToWishlist: (productId: string) => void;
  wishlist: string[];
  recentlyViewedIds: string[];
  onAddToRecentlyViewed: (productId: string) => void;
}

export default function ProductDetailsView({
  product,
  products,
  onNavigate,
  onAddToCart,
  onAddToWishlist,
  wishlist,
  recentlyViewedIds,
  onAddToRecentlyViewed
}: ProductDetailsProps) {
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"ingredients" | "nutrition" | "delivery">("ingredients");
  
  // Review submission state
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [localReviews, setLocalReviews] = useState<Review[]>(product.reviews);

  // Delivery check state
  const [postalCode, setPostalCode] = useState("");
  const [deliveryEstimate, setDeliveryEstimate] = useState<string | null>(null);

  // Cart success state
  const [cartSuccess, setCartSuccess] = useState(false);

  // Trigger tracking for recently viewed when product changes
  useEffect(() => {
    onAddToRecentlyViewed(product.id);
    setSelectedImage(product.images[0]);
    setQuantity(1);
    setLocalReviews(product.reviews);
    setReviewSuccess(false);
    setDeliveryEstimate(null);
  }, [product.id]);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setCartSuccess(true);
    setTimeout(() => setCartSuccess(false), 3000);
  };

  const handleBuyNow = () => {
    onAddToCart(product, quantity);
    onNavigate("cart", { autoCheckout: true });
  };

  const handlePostalCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (postalCode.trim().length >= 3) {
      const pc = postalCode.trim().toUpperCase();
      // Ontario postal codes start with K, L, M, N, P
      const isOntario = /^[KLMNP]/i.test(pc);
      if (isOntario) {
        setDeliveryEstimate("Estimated Delivery: 2-3 Business Days via Canada Post Express (Ontario Local Delivery)");
      } else {
        setDeliveryEstimate("Estimated Delivery: 4-6 Business Days via Canada Post Regular (National Canadian Shipping)");
      }
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() && reviewComment.trim()) {
      const newReview: Review = {
        id: `local-${Date.now()}`,
        userName: reviewName.trim(),
        rating: reviewRating,
        date: new Date().toISOString().split("T")[0],
        comment: reviewComment.trim(),
        verified: true
      };
      setLocalReviews([newReview, ...localReviews]);
      setReviewName("");
      setReviewComment("");
      setReviewSuccess(true);
    }
  };

  const isWishlisted = wishlist.includes(product.id);

  // Filter related products (same category, excluding current product)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  // Filter recently viewed items
  const recentlyViewed = products
    .filter(p => recentlyViewedIds.includes(p.id) && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Toast alert */}
      {cartSuccess && (
        <div className="fixed bottom-6 left-6 bg-amber-950 border-l-4 border-amber-500 text-amber-50 px-5 py-3 rounded-lg shadow-xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-250">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-amber-950">
            <Check size={12} className="stroke-[3]" />
          </div>
          <span className="text-sm font-semibold">Added {quantity} unit(s) of "{product.name}" to cart!</span>
        </div>
      )}

      {/* Navigation Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <nav className="text-xs text-amber-700 font-medium flex items-center gap-1.5">
          <button onClick={() => onNavigate("home")} className="hover:underline">Home</button>
          <span>/</span>
          <button onClick={() => onNavigate("shop")} className="hover:underline">Shop</button>
          <span>/</span>
          <button onClick={() => onNavigate("shop", { category: product.category })} className="hover:underline">{product.category}</button>
          <span>/</span>
          <span className="text-amber-950 font-semibold truncate max-w-40">{product.name}</span>
        </nav>
        
        <button 
          onClick={() => onNavigate("shop")}
          className="text-xs text-amber-900 font-semibold hover:text-red-700 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft size={13} />
          <span>Back to Shop</span>
        </button>
      </div>

      {/* Main product card view split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm">
        
        {/* Gallery Panel (Left side - 5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-orange-50 border border-orange-100 relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 bg-red-700 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md flex items-center gap-0.5">
                <Flame size={10} className="animate-pulse" />
                Bestseller Choice
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-16 rounded-xl overflow-hidden bg-orange-50 border-2 transition-all ${selectedImage === img ? "border-red-600 scale-105" : "border-orange-50 hover:border-amber-200"}`}
                >
                  <img src={img} alt={`${product.name} gallery ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Panel (Right side - 7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-extrabold text-amber-500 uppercase tracking-widest">
                {product.category}
              </span>
              <span className="text-xs text-amber-600 font-bold bg-orange-50 px-3 py-1 rounded-full">
                Weight: {product.weight}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-amber-950 mt-1 font-sans">
              {product.name}
            </h1>

            {/* Stars summary */}
            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star 
                    key={i} 
                    size={15} 
                    className={i < Math.floor(product.rating) ? "fill-amber-400" : "text-amber-200"} 
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-amber-950">{product.rating}</span>
              <span className="text-xs text-amber-600">({localReviews.length} customer reviews)</span>
              <span className="text-xs text-green-700 font-semibold flex items-center gap-0.5 ml-2">
                <ShieldCheck size={14} />
                In Stock & Free Packing
              </span>
            </div>

            {/* Pricing Tag */}
            <div className="mt-5 p-4 bg-orange-50/50 rounded-2xl border border-orange-100 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-red-700">${product.price.toFixed(2)} CAD</span>
              <span className="text-xs text-amber-700 font-medium">plus local sales taxes</span>
            </div>

            {/* Description */}
            <p className="text-sm text-amber-900/80 leading-relaxed mt-5">
              {product.description}
            </p>

            {/* Quick specifications bullets */}
            <div className="grid grid-cols-2 gap-3 mt-6 text-xs text-amber-950 font-medium border-t border-orange-50 pt-5">
              <div className="flex items-center gap-2">
                <Flame size={14} className="text-amber-600 shrink-0" />
                <span>Spice Tolerance: <strong>{product.spiceLevel}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={14} className="text-amber-600 shrink-0" />
                <span>Small Batch Hand-cooked</span>
              </div>
              <div className="flex items-center gap-2">
                <Scale size={14} className="text-amber-600 shrink-0" />
                <span>Net Weight: <strong>{product.weight}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-amber-600 shrink-0" />
                <span>No Artificial Colors</span>
              </div>
            </div>
          </div>

          {/* Checkout & Quantity management */}
          <div className="mt-8 border-t border-orange-50 pt-6">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              
              {/* Quantity Selector */}
              <div className="flex items-center border border-orange-200 rounded-xl bg-orange-50/20 max-w-xs shrink-0">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-2 text-amber-950 font-bold hover:text-red-700 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 font-mono font-bold text-amber-950 text-center w-12">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="px-3 py-2 text-amber-950 font-bold hover:text-red-700 transition-colors"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={handleAddToCart}
                className="grow px-6 py-3 bg-amber-950 hover:bg-amber-900 text-white font-bold rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-2 text-sm"
              >
                <span>Add to Cart</span>
              </button>

              {/* Buy Now button */}
              <button
                onClick={handleBuyNow}
                className="grow px-6 py-3 bg-red-700 hover:bg-red-600 text-white font-bold rounded-xl transition-all cursor-pointer shadow flex items-center justify-center gap-2 text-sm"
              >
                <ShoppingBag size={16} />
                <span>Buy It Now</span>
              </button>

              {/* Wishlist Heart */}
              <button
                onClick={() => onAddToWishlist(product.id)}
                className={`p-3 border border-orange-200 rounded-xl hover:bg-orange-50 transition-colors cursor-pointer shrink-0 flex items-center justify-center ${isWishlisted ? "text-red-600 border-red-200 bg-red-50/50" : "text-amber-950"}`}
                title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              >
                <Heart size={18} className={isWishlisted ? "fill-red-600" : ""} />
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* Tabs segment for Ingredients, Nutrition, Delivery (Bento container) */}
      <div className="bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 mt-8 shadow-sm">
        
        {/* Tab triggers */}
        <div className="flex border-b border-orange-100 mb-6 gap-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab("ingredients")}
            className={`pb-3 text-xs sm:text-sm font-bold tracking-wide uppercase transition-all shrink-0 cursor-pointer ${activeTab === "ingredients" ? "text-red-700 border-b-2 border-red-700" : "text-amber-900/60 hover:text-amber-950"}`}
          >
            Ingredients List
          </button>
          <button
            onClick={() => setActiveTab("nutrition")}
            className={`pb-3 text-xs sm:text-sm font-bold tracking-wide uppercase transition-all shrink-0 cursor-pointer ${activeTab === "nutrition" ? "text-red-700 border-b-2 border-red-700" : "text-amber-900/60 hover:text-amber-950"}`}
          >
            Nutrition Facts
          </button>
          <button
            onClick={() => setActiveTab("delivery")}
            className={`pb-3 text-xs sm:text-sm font-bold tracking-wide uppercase transition-all shrink-0 cursor-pointer ${activeTab === "delivery" ? "text-red-700 border-b-2 border-red-700" : "text-amber-900/60 hover:text-amber-950"}`}
          >
            Canada Delivery Estimator
          </button>
        </div>

        {/* Tab Content Panels */}
        {activeTab === "ingredients" && (
          <div className="animate-in fade-in duration-200">
            <h3 className="font-bold text-amber-950 text-base mb-2">Ingredients Used:</h3>
            <div className="flex flex-wrap gap-2">
              {product.ingredients.map((ing, idx) => (
                <span key={idx} className="text-xs bg-amber-50 border border-orange-100/60 text-amber-950 px-3 py-1.5 rounded-lg font-medium">
                  {ing}
                </span>
              ))}
            </div>
            <div className="bg-amber-50/50 border border-amber-100/50 rounded-xl p-4 mt-6 flex items-center gap-3">
              <Award className="text-amber-600 shrink-0" size={18} />
              <p className="text-xs text-amber-900/80 leading-relaxed font-light">
                <strong>Allergy Statement:</strong> Prepared in a facility that handles almonds, cashews, peanuts, wheat, sesame, and dairy. Sourced with strict sanitary controls.
              </p>
            </div>
          </div>
        )}

        {activeTab === "nutrition" && (
          <div className="animate-in fade-in duration-200">
            <h3 className="font-bold text-amber-950 text-base mb-3 flex items-center gap-1">
              <Scale size={16} className="text-red-700" />
              <span>Nutritional Information Panel</span>
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {product.nutritionFacts.map((fact, idx) => (
                <div key={idx} className="bg-orange-50/40 border border-orange-100 p-3.5 rounded-xl text-center">
                  <span className="block text-[10px] text-amber-600 font-bold uppercase tracking-wider">{fact.label}</span>
                  <span className="block text-sm font-bold text-amber-950 mt-1">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "delivery" && (
          <div className="animate-in fade-in duration-200">
            <h3 className="font-bold text-amber-950 text-base mb-2 flex items-center gap-1.5">
              <Truck size={16} className="text-red-700" />
              <span>Canada Shipping Schedule</span>
            </h3>
            <p className="text-xs text-amber-900/80 mb-4">
              Enter your Canadian Postal Code (e.g., M5V 2H1) to check transit estimates.
            </p>

            <form onSubmit={handlePostalCheck} className="flex gap-2 max-w-md">
              <input
                type="text"
                placeholder="Postal Code (e.g. M5V)"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                maxLength={7}
                className="bg-amber-50 border border-amber-100 rounded-lg px-3.5 py-2.5 outline-none text-xs text-amber-950 focus:border-amber-300 w-full"
              />
              <button
                type="submit"
                className="bg-amber-950 hover:bg-amber-900 text-white font-bold text-xs px-5 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                Estimate
              </button>
            </form>

            {deliveryEstimate && (
              <div className="bg-green-50 border border-green-200/60 rounded-xl p-3.5 mt-4 text-xs font-bold text-green-800 flex items-center gap-2 animate-in fade-in duration-250">
                <Check size={14} className="text-green-600 shrink-0" />
                <span>{deliveryEstimate}</span>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Review & Feedback Section (Interactive!) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-8">
        
        {/* Review Submission Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm h-fit">
          <h3 className="font-bold text-amber-950 text-lg mb-1 flex items-center gap-1.5">
            <MessageSquare size={18} className="text-red-700" />
            <span>Submit a Snack Review</span>
          </h3>
          <p className="text-xs text-amber-900/60 mb-5">
            Your real-life experience feeds our micro-batch culinary iterations.
          </p>

          {reviewSuccess ? (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-5 text-center animate-in fade-in duration-250">
              <Award className="mx-auto text-green-600 mb-2" size={32} />
              <p className="font-bold text-sm">Review Submitted Successfully!</p>
              <p className="text-xs text-green-700/80 mt-1">Thank you for rating our authentic snacks. Your feedback is visible in real-time below.</p>
              <button
                onClick={() => setReviewSuccess(false)}
                className="mt-4 text-xs font-bold text-green-800 hover:underline"
              >
                Write Another Review
              </button>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[11px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Your Name</label>
                <input
                  type="text"
                  placeholder="e.g. Anand Kumar"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Rating Score</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      type="button"
                      key={starValue}
                      onClick={() => setReviewRating(starValue)}
                      className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star size={24} className={starValue <= reviewRating ? "fill-amber-400" : "text-amber-200"} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Comments & Experience</label>
                <textarea
                  placeholder="Tell Canadian snack lovers how much you loved the crunch..."
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3 py-2 text-xs text-amber-950 outline-none w-full focus:border-amber-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-950 hover:bg-amber-900 text-white font-bold text-xs py-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow"
              >
                <span>Submit My Review</span>
                <Send size={12} />
              </button>
            </form>
          )}
        </div>

        {/* Existing Reviews List (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          <h3 className="font-bold text-amber-950 text-lg mb-5 border-b border-orange-50 pb-3">
            Customer Reviews ({localReviews.length})
          </h3>

          <div className="flex flex-col gap-5 max-h-[420px] overflow-y-auto pr-2">
            {localReviews.map((rev) => (
              <div key={rev.id} className="border-b border-orange-50 pb-5 last:border-b-0 last:pb-0">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
                      <span>{rev.userName}</span>
                      {rev.verified && (
                        <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-bold">Verified Buyer</span>
                      )}
                    </h4>
                    
                    {/* Stars */}
                    <div className="flex text-amber-400 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={11} className={i < rev.rating ? "fill-amber-400" : "text-amber-200"} />
                      ))}
                    </div>
                  </div>
                  <span className="text-[10px] text-amber-600 font-medium">{rev.date}</span>
                </div>
                <p className="text-xs text-amber-900/80 leading-relaxed mt-2 italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Related Products Showcase */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h3 className="font-bold text-amber-950 text-xl tracking-tight mb-6">
            Related Indian Savouries
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map(p => (
              <div 
                key={p.id}
                onClick={() => onNavigate("product-details", { productId: p.id })}
                className="bg-white border border-orange-100 rounded-2xl overflow-hidden p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              >
                <div className="w-full aspect-[4/3] rounded-lg bg-orange-50 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                </div>
                <h4 className="font-bold text-amber-950 text-sm mt-3 group-hover:text-red-700 transition-colors truncate">
                  {p.name}
                </h4>
                <div className="flex justify-between items-center mt-1.5">
                  <span className="text-xs font-bold text-red-700">${p.price.toFixed(2)} CAD</span>
                  <span className="text-[10px] text-amber-600 font-medium">{p.weight}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Panel */}
      {recentlyViewed.length > 0 && (
        <section className="mt-12 border-t border-orange-100 pt-8">
          <h3 className="font-bold text-amber-900 text-sm uppercase tracking-wider mb-5">
            Recently Viewed Snacks
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {recentlyViewed.map(p => (
              <div 
                key={p.id}
                onClick={() => onNavigate("product-details", { productId: p.id })}
                className="bg-white/40 border border-orange-100/50 rounded-2xl p-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex items-center gap-3.5"
              >
                <div className="w-16 h-12 rounded-lg bg-orange-50 overflow-hidden shrink-0">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="font-bold text-amber-950 text-xs truncate">
                    {p.name}
                  </h4>
                  <span className="text-xs font-bold text-red-700 block mt-0.5">${p.price.toFixed(2)} CAD</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
