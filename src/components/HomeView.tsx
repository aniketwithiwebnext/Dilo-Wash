import { useState, useRef } from "react";
import { 
  ArrowRight, Flame, Sparkles, Award, ShieldCheck, Truck, Utensils, Star, 
  Heart, ShoppingBag, Eye, Percent, Check, AlertCircle, ShoppingCart,
  Volume2, VolumeX
} from "lucide-react";
import { Product } from "../types";

interface HomeViewProps {
  products: Product[];
  categories: string[];
  onNavigate: (page: string, extra?: any) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onAddToWishlist: (productId: string) => void;
  wishlist: string[];
}

export default function HomeView({
  products,
  categories,
  onNavigate,
  onAddToCart,
  onAddToWishlist,
  wishlist
}: HomeViewProps) {
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  // Filter bestsellers and new arrivals
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 3);

  const triggerCartSuccess = (pName: string) => {
    setSuccessMsg(`Added "${pName}" to your shopping cart!`);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 3000);
  };

  // Category Banner Image mapping
  const getCategoryImage = (cat: string) => {
    switch (cat) {
      case "Crunchy Savouries":
        return "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?auto=format&fit=crop&w=400&q=80";
      case "Spicy Mixes":
        return "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=400&q=80";
      case "Traditional Snacks":
        return "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=400&q=80";
      case "Festive Specials":
        return "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=400&q=80";
      case "Mild & Salty":
        return "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&q=80";
      default:
        return "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=400&q=80";
    }
  };

  return (
    <div className="w-full pb-16">
      
      {/* Toast notification for adding to cart */}
      {successMsg && (
        <div className="fixed bottom-6 left-6 bg-amber-950 border-l-4 border-amber-500 text-amber-50 px-5 py-3 rounded-lg shadow-xl z-50 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-250">
          <div className="w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center text-amber-950">
            <Check size={12} className="stroke-[3]" />
          </div>
          <span className="text-sm font-semibold">{successMsg}</span>
        </div>
      )}

      {/* Bento Grid Hero Banner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Hero Bento Card (Col span 12) */}
          <div className="lg:col-span-12 bg-bento-orange rounded-[32px] p-8 sm:p-12 text-white relative overflow-hidden flex flex-col justify-between min-h-[460px] shadow-sm">
            {/* Background Video with elegant overlay */}
            <div className="absolute inset-0 z-0">
              <video 
                ref={videoRef}
                src="https://uvb1jhfvhtxczhoc.public.blob.vercel-storage.com/Rice_flour_falling_dark_stone_202607090329.mp4" 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="w-full h-full object-cover opacity-65 mix-blend-multiply"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-bento-orange via-bento-orange/70 to-transparent"></div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -right-10 -bottom-10 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl z-0"></div>
            <div className="absolute -left-10 -top-10 w-40 h-40 bg-bento-red opacity-20 rounded-full blur-2xl z-0"></div>
            
            <div className="z-10 max-w-xl">
              <span className="uppercase tracking-widest text-xs font-mono font-bold bg-bento-red/20 px-3 py-1.5 rounded-full inline-block mb-4 border border-white/10">
                Authentic Indian Flavors
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold leading-[1.1] tracking-tight mt-1 mb-6">
                Premium Snacks for Every Occasion.
              </h1>
              <p className="text-base sm:text-lg opacity-95 mb-8 leading-relaxed font-sans max-w-md">
                Handcrafted in small batches and delivered fresh across Canada. Taste the real crunch of South & North Indian tradition.
              </p>
            </div>

            <div className="z-10 flex flex-wrap gap-4 items-center mt-auto">
              <button 
                onClick={() => onNavigate("shop")}
                className="bg-bento-red text-white px-8 py-4 rounded-full font-bold text-sm tracking-wide uppercase hover:shadow-lg hover:scale-[1.02] active:scale-100 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Shop Best Sellers</span>
                <ArrowRight size={14} />
              </button>
              <button 
                onClick={() => onNavigate("about")}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-4 rounded-full font-bold text-sm tracking-wide uppercase transition-all cursor-pointer"
              >
                Our Heritage
              </button>
            </div>

            {/* Mute/Unmute Toggle Button */}
            <button
              onClick={toggleMute}
              className="absolute bottom-6 right-6 sm:bottom-12 sm:right-12 z-20 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full backdrop-blur-md border border-white/15 transition-all active:scale-95 shadow-lg flex items-center justify-center cursor-pointer"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>

        </div>
      </section>

      {/* Promotional Discount Offer Bar */}
      <section className="bg-bento-peach border-y border-bento-border py-4 px-4 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-y-2 gap-x-6 text-xs sm:text-sm font-semibold text-bento-text">
          <span className="flex items-center gap-1.5 text-bento-red">
            <Percent size={14} className="animate-pulse" />
            <span className="uppercase tracking-wider font-mono">FESTIVE SAVINGS:</span>
          </span>
          <span className="text-bento-muted font-medium">Save 20% on all orders above $60 CAD!</span>
          <span className="bg-bento-red text-white font-mono font-bold px-2.5 py-0.5 rounded text-[11px] select-all shadow-sm">
            FESTIVE20
          </span>
          <button 
            onClick={() => onNavigate("shop")}
            className="text-bento-red hover:text-bento-red/80 underline flex items-center gap-0.5 font-bold cursor-pointer"
          >
            Apply Code &rarr;
          </button>
        </div>
      </section>

      {/* Shop By Category Bento Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest font-mono">Curated Collections</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-bento-green mt-1">
            Shop Indian Snacks by Category
          </h2>
          <div className="w-16 h-[2px] bg-bento-orange mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {categories.slice(1).map((cat) => (
            <div
              key={cat}
              onClick={() => onNavigate("shop", { category: cat })}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-bento-border hover:border-bento-orange shadow-sm hover:shadow-md transition-all flex flex-col h-44 relative"
            >
              <div className="w-full h-2/3 overflow-hidden bg-bento-peach relative">
                <img
                  src={getCategoryImage(cat)}
                  alt={cat}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              <div className="p-3.5 flex items-center justify-between bg-white grow">
                <span className="text-xs sm:text-sm font-serif font-bold text-bento-green group-hover:text-bento-red transition-colors leading-tight">
                  {cat}
                </span>
                <span className="w-6 h-6 shrink-0 rounded-full bg-bento-peach text-bento-red flex items-center justify-center group-hover:bg-bento-red group-hover:text-white transition-all">
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="bg-bento-peach/30 border-y border-bento-border py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-bento-red uppercase tracking-widest font-mono flex items-center gap-1">
                <Flame size={12} />
                Customer Favorites
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-bento-green mt-1">
                Best Selling Crunchy Delights
              </h2>
            </div>
            <button
              onClick={() => onNavigate("shop", { sortBy: "popularity" })}
              className="text-xs sm:text-sm font-bold text-bento-red hover:text-bento-red/80 flex items-center gap-1.5 group cursor-pointer"
            >
              <span>Explore All Snacks</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Product grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => {
              const isWishlisted = wishlist.includes(product.id);
              return (
                <div 
                  key={product.id}
                  className="bg-white rounded-[24px] overflow-hidden border border-bento-border shadow-sm hover:shadow-md hover:border-bento-orange transition-all flex flex-col relative group h-full"
                  id={`best-seller-${product.id}`}
                >
                  {/* Badge */}
                  <span className="absolute top-3 left-3 bg-bento-red text-white text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-0.5 shadow-sm z-10 font-mono uppercase tracking-wider">
                    <Flame size={10} />
                    Bestseller
                  </span>

                  {/* Wishlist Icon */}
                  <button
                    onClick={() => onAddToWishlist(product.id)}
                    className="absolute top-3 right-3 p-1.5 rounded-full bg-white/95 backdrop-blur-sm text-bento-green hover:text-bento-red shadow-sm hover:scale-105 transition-all cursor-pointer z-10 border border-bento-border"
                    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                  >
                    <Heart size={14} className={isWishlisted ? "fill-bento-red text-bento-red" : ""} />
                  </button>

                  {/* Product Thumbnail */}
                  <div 
                    onClick={() => onNavigate("product-details", { productId: product.id })}
                    className="w-full aspect-[4/3] bg-bento-peach/40 overflow-hidden relative cursor-pointer"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark overlay with hover view */}
                    <div className="absolute inset-0 bg-bento-green/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white/95 backdrop-blur-sm text-bento-green text-xs font-bold px-4 py-2 rounded-xl shadow flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all border border-bento-border">
                        <Eye size={13} />
                        Quick View
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex flex-col grow">
                    <p className="text-[10px] text-bento-orange uppercase tracking-widest font-mono font-bold">
                      {product.category}
                    </p>
                    <h3 
                      onClick={() => onNavigate("product-details", { productId: product.id })}
                      className="font-serif font-bold text-bento-green text-base mt-1 cursor-pointer hover:text-bento-red transition-colors line-clamp-1"
                    >
                      {product.name}
                    </h3>
                    
                    {/* Rating summary */}
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <div className="flex text-bento-orange">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star 
                            key={i} 
                            size={12} 
                            className={i < Math.floor(product.rating) ? "fill-bento-orange text-bento-orange" : "text-bento-peach"} 
                          />
                        ))}
                      </div>
                      <span className="text-xs text-bento-muted font-bold">{product.rating}</span>
                      <span className="text-[9px] text-bento-muted/70 font-mono">({product.reviewCount})</span>
                    </div>

                    <p className="text-xs text-bento-muted mt-2.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-bento-border/40 flex items-center justify-between gap-2 grow items-end">
                      <div>
                        <span className="text-sm font-bold text-bento-red">${product.price.toFixed(2)} CAD</span>
                        <span className="text-[10px] text-bento-muted block font-mono">Weight: {product.weight}</span>
                      </div>
                      <button
                        onClick={() => {
                          onAddToCart(product, 1);
                          triggerCartSuccess(product.name);
                        }}
                        className="bg-bento-green hover:bg-bento-red text-white p-2.5 rounded-xl transition-all cursor-pointer shadow-sm hover:shadow-md flex items-center justify-center border border-transparent"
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

        </div>
      </section>

      {/* New Arrivals Promo Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-4 flex flex-col justify-center">
            <span className="text-xs font-bold text-bento-red uppercase tracking-widest font-mono">Fresh Out the Kadai</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-bento-green mt-1 leading-tight">
              Our Newest Additions
            </h2>
            <p className="text-sm text-bento-muted mt-4 leading-relaxed font-sans">
              Crafted with authentic ground rice flour, butter, and hand-milled spices, these new snacks preserve centuries-old family recipes with absolute purity. Savor them before they sell out!
            </p>
            <button
              onClick={() => onNavigate("shop", { filterBy: "new" })}
              className="mt-6 self-start px-6 py-2.5 bg-bento-red hover:bg-bento-red/90 text-white text-xs font-bold rounded-full transition-all flex items-center gap-1.5 cursor-pointer shadow"
            >
              <span>Explore New Additions</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {newArrivals.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-2xl border border-bento-border overflow-hidden p-4 hover:shadow-md transition-shadow group relative"
              >
                <div className="w-full aspect-square rounded-xl bg-bento-peach/40 overflow-hidden relative">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-bento-orange text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm border border-white/20">
                    New Arrival
                  </span>
                </div>
                <h3 
                  onClick={() => onNavigate("product-details", { productId: product.id })}
                  className="font-serif font-bold text-bento-green text-sm mt-3 hover:text-bento-red transition-colors cursor-pointer truncate"
                >
                  {product.name}
                </h3>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-bento-border/20">
                  <span className="text-xs font-bold text-bento-red">${product.price.toFixed(2)} CAD</span>
                  <button
                    onClick={() => onNavigate("product-details", { productId: product.id })}
                    className="text-[11px] font-bold text-bento-muted hover:text-bento-red flex items-center gap-0.5 transition-colors cursor-pointer"
                  >
                    <span>View Detail</span>
                    <ArrowRight size={10} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Dilo Wash Section */}
      <section className="bg-bento-green text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative corner blurs */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-bento-orange/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-bento-orange uppercase tracking-widest font-mono">Our Quality Promise</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mt-1">
              Why Dilo Wash Snack Lovers Trust Us
            </h2>
            <div className="w-16 h-[2px] bg-bento-orange mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Pillar 1 */}
            <div className="flex flex-col items-center text-center bg-white/5 rounded-[24px] p-6 border border-white/10 hover:border-bento-orange/40 transition-all group">
              <div className="w-12 h-12 rounded-full bg-white/10 text-bento-orange flex items-center justify-center mb-4 group-hover:bg-bento-orange group-hover:text-white transition-all duration-300">
                <Award size={20} />
              </div>
              <h3 className="font-serif font-bold text-white text-lg">Pure Ingredients Only</h3>
              <p className="text-xs text-bento-peach/70 mt-2 leading-relaxed">
                We use pure premium flour, raw coconut oil, unsalted butter, and farm-fresh ingredients. No synthetic food colors, no MSG, and no harmful chemical preservatives.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col items-center text-center bg-white/5 rounded-[24px] p-6 border border-white/10 hover:border-bento-orange/40 transition-all group">
              <div className="w-12 h-12 rounded-full bg-white/10 text-bento-orange flex items-center justify-center mb-4 group-hover:bg-bento-orange group-hover:text-white transition-all duration-300">
                <Utensils size={20} />
              </div>
              <h3 className="font-serif font-bold text-white text-lg">Small-Batch Preparations</h3>
              <p className="text-xs text-bento-peach/70 mt-2 leading-relaxed">
                By producing our snacks in carefully scheduled micro-batches, we guarantee maximum crunch and retain the raw, vibrant flavors of true Indian home kitchens.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col items-center text-center bg-white/5 rounded-[24px] p-6 border border-white/10 hover:border-bento-orange/40 transition-all group">
              <div className="w-12 h-12 rounded-full bg-white/10 text-bento-orange flex items-center justify-center mb-4 group-hover:bg-bento-orange group-hover:text-white transition-all duration-300">
                <Truck size={20} />
              </div>
              <h3 className="font-serif font-bold text-white text-lg">Cross-Canada Delivery</h3>
              <p className="text-xs text-bento-peach/70 mt-2 leading-relaxed">
                From Vancouver to St. John's, we ship using trusted carriers with specialized thermal-insulated boxes. Enjoy crisp snacks anywhere in Canada.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="flex flex-col items-center text-center bg-white/5 rounded-[24px] p-6 border border-white/10 hover:border-bento-orange/40 transition-all group">
              <div className="w-12 h-12 rounded-full bg-white/10 text-bento-orange flex items-center justify-center mb-4 group-hover:bg-bento-orange group-hover:text-white transition-all duration-300">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-serif font-bold text-white text-lg">Authentic Heritage</h3>
              <p className="text-xs text-bento-peach/70 mt-2 leading-relaxed">
                Handpicked recipes sourced from traditional South Indian Oomapoori and Maharashtrian Chakli artisans to keep the golden culture of Indian snacking alive.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Customer Testimonials Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest font-mono">Hearts We Crushed</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-bento-green mt-1">
            Hear From Our Snack Lovers
          </h2>
          <div className="w-16 h-[2px] bg-bento-orange mx-auto mt-3" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div className="bg-white p-8 rounded-[24px] border border-bento-border shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex text-bento-orange mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} className="fill-bento-orange text-bento-orange" />)}
              </div>
              <p className="text-xs text-bento-muted leading-relaxed italic">
                &ldquo;I ordered the Kerala Style Banana Chips and Special South Indian Mixture from Dilo Wash. Shipping to Montreal took just 4 days, and the chips were incredibly thin, fresh, and smelt of sweet coconut oil. Absolute heaven!&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 pt-3.5 border-t border-bento-border/20">
              <div className="w-9 h-9 rounded-full bg-bento-peach text-bento-red flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                SD
              </div>
              <div>
                <h4 className="font-serif font-bold text-bento-green text-xs">Siddharth Deshmukh</h4>
                <p className="text-[10px] text-bento-muted/70 font-mono">Montreal, QC (Verified Buyer)</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-8 rounded-[24px] border border-bento-border shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex text-bento-orange mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} className="fill-bento-orange text-bento-orange" />)}
              </div>
              <p className="text-xs text-bento-muted leading-relaxed italic">
                &ldquo;Authentic taste is extremely hard to find in Calgary. The Butter Murukku from Dilo Wash melts in the mouth beautifully. This brand is a blessing for Indian families across Canada who miss traditional teatime crisps.&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 pt-3.5 border-t border-bento-border/20">
              <div className="w-9 h-9 rounded-full bg-bento-peach text-bento-red flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                PK
              </div>
              <div>
                <h4 className="font-serif font-bold text-bento-green text-xs">Priya K. Patel</h4>
                <p className="text-[10px] text-bento-muted/70 font-mono">Calgary, AB (Verified Buyer)</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-8 rounded-[24px] border border-bento-border shadow-sm relative flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="flex text-bento-orange mb-3">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} className="fill-bento-orange text-bento-orange" />)}
              </div>
              <p className="text-xs text-bento-muted leading-relaxed italic">
                &ldquo;I bought the Royal Cashew Mixture for our family Diwali celebration. Let me tell you, the cow ghee aroma was outstanding, and the saffron dusting gave it a luxurious touch. Excellent shipping packaging!&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 pt-3.5 border-t border-bento-border/20">
              <div className="w-9 h-9 rounded-full bg-bento-peach text-bento-red flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                HS
              </div>
              <div>
                <h4 className="font-serif font-bold text-bento-green text-xs">Harpreet Singh</h4>
                <p className="text-[10px] text-bento-muted/70 font-mono">Mississauga, ON (Verified Buyer)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
