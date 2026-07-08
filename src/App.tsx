import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import ShopView from "./components/ShopView";
import ProductDetailsView from "./components/ProductDetailsView";
import CartView from "./components/CartView";
import CheckoutView from "./components/CheckoutView";
import AuthView from "./components/AuthView";
import AccountView from "./components/AccountView";
import AdminView from "./components/AdminView";
import Chatbot from "./components/Chatbot";
import { 
  AboutView, ContactView, FAQView, PrivacyView, TermsView 
} from "./components/StaticPages";
import { 
  SAMPLE_PRODUCTS, COUPONS, CATEGORIES, FAQS
} from "./data";
import { 
  Product, CartItem, Coupon, Order, UserSession, SavedAddress 
} from "./types";
import { ArrowUp } from "lucide-react";

export default function App() {
  // Navigation Routing States
  const [page, setPage] = useState<string>("home");
  const [pageExtra, setPageExtra] = useState<any>(null);

  // Core Data Registries (synced with localStorage for realistic state persistence)
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("dw_products");
    return saved ? JSON.parse(saved) : SAMPLE_PRODUCTS;
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem("dw_coupons");
    return saved ? JSON.parse(saved) : COUPONS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem("dw_orders");
    return saved ? JSON.parse(saved) : [];
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("dw_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // User auth state
  const [currentUser, setCurrentUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem("dw_session");
    return saved ? JSON.parse(saved) : null;
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    const saved = localStorage.getItem("dw_applied_coupon");
    return saved ? JSON.parse(saved) : null;
  });

  // Scroll to top visibility toggle
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Recently viewed products tracking
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("dw_recently_viewed");
    return saved ? JSON.parse(saved) : [];
  });

  const handleAddToRecentlyViewed = (id: string) => {
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((item) => item !== id);
      const next = [id, ...filtered].slice(0, 4);
      localStorage.setItem("dw_recently_viewed", JSON.stringify(next));
      return next;
    });
  };

  // Sync state mutations to localStorage
  useEffect(() => {
    localStorage.setItem("dw_products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("dw_coupons", JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem("dw_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("dw_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("dw_session", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("dw_session");
    }
  }, [currentUser]);

  useEffect(() => {
    if (appliedCoupon) {
      localStorage.setItem("dw_applied_coupon", JSON.stringify(appliedCoupon));
    } else {
      localStorage.removeItem("dw_applied_coupon");
    }
  }, [appliedCoupon]);

  // Monitor scroll for Scroll-to-Top Button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = (targetPage: string, extra?: any) => {
    setPage(targetPage);
    setPageExtra(extra || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // State handlers - CART
  const handleAddToCart = (product: Product, quantity: number) => {
    setCartItems((prev) => {
      const matchIdx = prev.findIndex((item) => item.product.id === product.id);
      if (matchIdx > -1) {
        const next = [...prev];
        next[matchIdx].quantity = Math.min(product.stock, next[matchIdx].quantity + quantity);
        return next;
      }
      return [...prev, { product, quantity }];
    });
    handleNavigate("cart");
  };

  const handleUpdateCartQuantity = (productId: string, quantity: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleApplyCoupon = (coupon: Coupon | null) => {
    setAppliedCoupon(coupon);
  };

  // State handlers - WISHLIST
  const handleAddToWishlist = (productId: string) => {
    if (!currentUser) {
      handleNavigate("auth", { mode: "login" });
      return;
    }

    const hasItem = currentUser.wishlist.includes(productId);
    const updatedWishlist = hasItem
      ? currentUser.wishlist.filter((id) => id !== productId)
      : [...currentUser.wishlist, productId];

    const updatedUser = {
      ...currentUser,
      wishlist: updatedWishlist,
    };
    setCurrentUser(updatedUser);

    // Sync database user profiles in localStorage
    const dbUsers = JSON.parse(localStorage.getItem("dw_users") || "[]");
    const nextUsers = dbUsers.map((u: any) =>
      u.id === currentUser.id ? { ...u, wishlist: updatedWishlist } : u
    );
    localStorage.setItem("dw_users", JSON.stringify(nextUsers));
  };

  // State handlers - ADDRESSES
  const handleUpdateAddresses = (addresses: SavedAddress[]) => {
    if (!currentUser) return;
    const updatedUser = {
      ...currentUser,
      savedAddresses: addresses,
    };
    setCurrentUser(updatedUser);

    const dbUsers = JSON.parse(localStorage.getItem("dw_users") || "[]");
    const nextUsers = dbUsers.map((u: any) =>
      u.id === currentUser.id ? { ...u, savedAddresses: addresses } : u
    );
    localStorage.setItem("dw_users", JSON.stringify(nextUsers));
  };

  // State handlers - AUTHENTICATION
  const handleLoginSuccess = (session: UserSession) => {
    setCurrentUser(session);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAppliedCoupon(null);
    handleNavigate("home");
  };

  // State handlers - ADMIN CONTROL
  const handleUpdateStock = (productId: string, stock: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, stock } : p))
    );
  };

  const handleUpdatePrice = (productId: string, price: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, price } : p))
    );
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    status: "Processing" | "Shipped" | "Delivered" | "Cancelled"
  ) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleAddCoupon = (coupon: Coupon) => {
    setCoupons((prev) => {
      if (prev.some((c) => c.code === coupon.code)) return prev;
      return [...prev, coupon];
    });
  };

  const handleAddOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);

    // Update product stock counts dynamically
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        const boughtItem = order.items.find((i) => i.productId === p.id);
        if (boughtItem) {
          return { ...p, stock: Math.max(0, p.stock - boughtItem.quantity) };
        }
        return p;
      })
    );
  };

  // Smooth scroll back to top handler
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] flex flex-col justify-between selection:bg-red-200 selection:text-red-900">
      
      {/* 1. Sticky Navigation Header */}
      <Header
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        wishlistCount={currentUser?.wishlist.length || 0}
        currentPage={page}
        onNavigate={handleNavigate}
        currentUser={currentUser}
        onLogout={handleLogout}
        categories={CATEGORIES}
      />

      {/* 2. Main Body Route Content */}
      <main className="grow pt-24 pb-16">
        
        {page === "home" && (
          <HomeView
            onNavigate={handleNavigate}
            products={products}
            categories={CATEGORIES}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            wishlist={currentUser ? currentUser.wishlist : []}
          />
        )}

        {page === "shop" && (
          <ShopView
            onNavigate={handleNavigate}
            products={products}
            categories={CATEGORIES}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            wishlist={currentUser ? currentUser.wishlist : []}
            initialFilters={pageExtra}
          />
        )}

        {page === "product-details" && (
          <ProductDetailsView
            product={products.find(p => p.id === pageExtra?.productId || p.id === pageExtra) || products[0]}
            products={products}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            wishlist={currentUser ? currentUser.wishlist : []}
            recentlyViewedIds={recentlyViewedIds}
            onAddToRecentlyViewed={handleAddToRecentlyViewed}
          />
        )}

        {page === "cart" && (
          <CartView
            cartItems={cartItems}
            coupons={coupons}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onApplyCoupon={handleApplyCoupon}
            appliedCoupon={appliedCoupon}
            onNavigate={handleNavigate}
          />
        )}

        {page === "checkout" && (
          <CheckoutView
            cartItems={cartItems}
            appliedCoupon={appliedCoupon}
            onApplyCoupon={handleApplyCoupon}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
            onAddOrder={handleAddOrder}
            currentUser={currentUser}
          />
        )}

        {page === "auth" && (
          <AuthView
            onLoginSuccess={handleLoginSuccess}
            onNavigate={handleNavigate}
            initialMode={pageExtra?.mode || "login"}
          />
        )}

        {page === "account" && currentUser && (
          <AccountView
            currentUser={currentUser}
            orders={orders}
            products={products}
            initialTab={pageExtra?.tab || "orders"}
            onNavigate={handleNavigate}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            onUpdateAddresses={handleUpdateAddresses}
          />
        )}

        {page === "admin" && (
          <AdminView
            products={products}
            orders={orders}
            coupons={coupons}
            onUpdateStock={handleUpdateStock}
            onUpdatePrice={handleUpdatePrice}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onAddCoupon={handleAddCoupon}
            onNavigate={handleNavigate}
          />
        )}

        {page === "about" && <AboutView />}
        {page === "contact" && <ContactView />}
        {page === "faq" && <FAQView faqs={FAQS} />}
        {page === "privacy" && <PrivacyView />}
        {page === "terms" && <TermsView />}

      </main>

      {/* 3. Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. Floating AI Chatbot widget */}
      <Chatbot />

      {/* 5. Scroll-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollToTop}
          className="fixed bottom-6 left-6 z-50 w-11 h-11 bg-white border border-orange-200 text-amber-950 hover:text-red-700 hover:border-red-700 rounded-xl flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer"
          title="Scroll Back to Top"
        >
          <ArrowUp size={16} className="animate-pulse" />
        </button>
      )}

    </div>
  );
}
