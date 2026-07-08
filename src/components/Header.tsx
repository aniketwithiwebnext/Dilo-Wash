import React, { useState, useEffect } from "react";
import { 
  Menu, X, ShoppingCart, Heart, User, Search, MapPin, 
  ChevronDown, Phone, Mail, Award, Flame, Star, Sparkles, LogOut
} from "lucide-react";
import { UserSession } from "../types";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string, extra?: any) => void;
  cartCount: number;
  wishlistCount: number;
  currentUser: UserSession | null;
  onLogout: () => void;
  categories: string[];
}

export default function Header({
  currentPage,
  onNavigate,
  cartCount,
  wishlistCount,
  currentUser,
  onLogout,
  categories
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate("shop", { search: searchQuery });
      setSearchQuery("");
    }
  };

  return (
    <header className="w-full z-50">
      {/* Top micro-bar for emergency contact and Canada shipping promo */}
      <div className="bg-bento-green text-bento-peach text-xs py-2 px-4 sm:px-6 flex flex-col sm:flex-row justify-between items-center gap-2 border-b border-bento-border/20">
        <div className="flex items-center gap-4 text-xs font-medium">
          <a href="tel:6475132247" className="flex items-center gap-1.5 hover:text-bento-orange transition-colors">
            <Phone size={13} />
            <span>647-513-2247</span>
          </a>
          <a href="mailto:venkicdr@gmail.com" className="flex items-center gap-1.5 hover:text-bento-orange transition-colors">
            <Mail size={13} />
            <span>venkicdr@gmail.com</span>
          </a>
        </div>
        <div className="flex items-center gap-1 text-center font-semibold text-bento-orange">
          <Sparkles size={13} className="animate-pulse" />
          <span className="uppercase tracking-wider">FREE Canadian Shipping on Orders Over $49 CAD!</span>
        </div>
        <div className="hidden md:flex items-center gap-1 text-bento-peach/80">
          <MapPin size={13} />
          <span>Sourced in India • Packed for Canada</span>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md shadow-sm border-b border-bento-border py-3.5 px-4 sm:px-6 lg:px-8 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo & Title */}
          <div 
            onClick={() => onNavigate("home")} 
            className="flex items-center gap-3 cursor-pointer group select-none"
            id="brand-logo"
          >
            <div className="w-8 h-8 bg-bento-red rounded-full flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-white font-serif font-bold text-lg">D</span>
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold tracking-tight text-bento-green flex items-center gap-1">
                Dilo Wash
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-wider text-bento-muted">
            <button 
              onClick={() => onNavigate("home")}
              className={`hover:text-bento-red transition-colors cursor-pointer py-1 ${currentPage === "home" ? "text-bento-red font-bold" : ""}`}
            >
              Home
            </button>
            
            {/* Mega Menu Trigger for Shop */}
            <div 
              className="relative py-1 cursor-pointer group"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              <button 
                onClick={() => onNavigate("shop")}
                className={`flex items-center gap-1 hover:text-bento-red transition-colors ${currentPage === "shop" ? "text-bento-red font-bold" : ""}`}
              >
                <span>Shop</span>
                <ChevronDown size={12} className={`transition-transform duration-200 ${isMegaMenuOpen ? "rotate-180 text-bento-red" : ""}`} />
              </button>

              {/* Mega Menu Dropdown */}
              {isMegaMenuOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-[480px] bg-white rounded-2xl shadow-xl border border-bento-border p-5 grid grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2 duration-200 z-50 normal-case">
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-bento-red font-bold mb-3 flex items-center gap-1">
                      <Award size={12} />
                      Collections
                    </h3>
                    <div className="flex flex-col gap-2">
                      {categories.map((cat) => (
                        <button
                          key={cat}
                          onClick={() => {
                            onNavigate("shop", { category: cat });
                            setIsMegaMenuOpen(false);
                          }}
                          className="text-left text-sm text-bento-text/80 hover:text-bento-red hover:pl-2 transition-all font-medium"
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="bg-bento-peach p-4 rounded-xl border border-bento-border flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wide bg-bento-red/10 text-bento-red px-2 py-0.5 rounded mb-2">
                        <Flame size={10} />
                        Bestseller Pick
                      </span>
                      <h4 className="font-serif font-bold text-bento-green text-sm">Butter Murukku</h4>
                      <p className="text-xs text-bento-muted mt-1 line-clamp-2 leading-relaxed">
                        Traditional rice flour swirls crafted with premium pure butter and a hint of cumin.
                      </p>
                    </div>
                    <button 
                      onClick={() => {
                        onNavigate("shop", { search: "Murukku" });
                        setIsMegaMenuOpen(false);
                      }}
                      className="mt-3 text-xs text-bento-red font-bold hover:underline text-left cursor-pointer"
                    >
                      View Product &rarr;
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={() => onNavigate("about")}
              className={`hover:text-bento-red transition-colors cursor-pointer py-1 ${currentPage === "about" ? "text-bento-red font-bold" : ""}`}
            >
              Our Story
            </button>
            <button 
              onClick={() => onNavigate("faq")}
              className={`hover:text-bento-red transition-colors cursor-pointer py-1 ${currentPage === "faq" ? "text-bento-red font-bold" : ""}`}
            >
              FAQ
            </button>
            <button 
              onClick={() => onNavigate("contact")}
              className={`hover:text-bento-red transition-colors cursor-pointer py-1 ${currentPage === "contact" ? "text-bento-red font-bold" : ""}`}
            >
              Contact
            </button>
            <button 
              onClick={() => onNavigate("admin")}
              className={`text-[10px] tracking-wider px-3 py-1 rounded bg-bento-peach border border-bento-border text-bento-muted hover:bg-bento-border/10 transition-colors ${currentPage === "admin" ? "bg-bento-peach border-bento-red text-bento-red font-bold" : ""}`}
            >
              Admin Board
            </button>
          </nav>

          {/* Search Bar (Desktop) */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative w-60 xl:w-72">
            <input
              type="text"
              placeholder="Search for snacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-bento-peach/40 border border-bento-border focus:border-bento-orange focus:bg-white rounded-full py-2 pl-4 pr-10 outline-none text-bento-text transition-all placeholder:text-bento-muted/60"
            />
            <button type="submit" className="absolute right-3 text-bento-muted hover:text-bento-red transition-colors cursor-pointer">
              <Search size={14} />
            </button>
          </form>

          {/* Icon Controls */}
          <div className="flex items-center gap-3.5 sm:gap-4.5">
            {/* User Profile Trigger */}
            <div className="relative">
              {currentUser ? (
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-1.5 rounded-full hover:bg-bento-peach text-bento-muted hover:text-bento-red transition-all cursor-pointer flex items-center gap-1"
                  title="My Account"
                >
                  <User size={18} />
                  <span className="hidden sm:inline text-xs font-bold text-bento-green max-w-16 truncate">
                    {currentUser.firstName}
                  </span>
                </button>
              ) : (
                <button
                  onClick={() => onNavigate("auth", { mode: "login" })}
                  className="hidden sm:inline-block px-4 py-2 border border-bento-red text-bento-red hover:bg-bento-red hover:text-white rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Login
                </button>
              )}

              {/* User Dropdown */}
              {isUserMenuOpen && currentUser && (
                <div className="absolute right-0 mt-2.5 w-48 bg-white rounded-2xl shadow-xl border border-bento-border p-2 z-50">
                  <div className="px-3 py-2 border-b border-bento-border mb-1">
                    <p className="text-[10px] text-bento-orange font-bold uppercase tracking-wider">Logged in as</p>
                    <p className="text-xs font-bold text-bento-green truncate font-serif">{currentUser.firstName} {currentUser.lastName}</p>
                  </div>
                  <button
                    onClick={() => {
                      onNavigate("account");
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left text-xs text-bento-text hover:bg-bento-peach px-3 py-2 rounded-xl transition-colors font-medium cursor-pointer"
                  >
                    My Orders & Wishlist
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left text-xs text-bento-red hover:bg-bento-red/10 px-3 py-2 rounded-xl transition-colors font-semibold flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut size={12} />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button 
              onClick={() => onNavigate("account", { tab: "wishlist" })}
              className="p-1.5 rounded-full hover:bg-bento-peach text-bento-muted hover:text-bento-red transition-all relative cursor-pointer"
              title="My Wishlist"
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-bento-red text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Icon */}
            <button 
              onClick={() => onNavigate("cart")}
              className="p-1.5 rounded-full bg-bento-peach/60 hover:bg-bento-peach text-bento-green hover:text-bento-red transition-all relative cursor-pointer flex items-center gap-1 border border-bento-border"
              title="View Shopping Cart"
              id="cart-header-btn"
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-bento-orange text-white rounded-full flex items-center justify-center text-[9px] font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-lg text-bento-green hover:bg-bento-peach lg:hidden transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white/95 border-b border-orange-100 py-4 px-6 shadow-md transition-all">
          <form onSubmit={handleSearchSubmit} className="flex items-center relative w-full mb-4">
            <input
              type="text"
              placeholder="Search Indian snacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-amber-50 border border-amber-100 rounded-full py-2.5 pl-4 pr-10 outline-none text-amber-950"
            />
            <button type="submit" className="absolute right-3 text-amber-700">
              <Search size={16} />
            </button>
          </form>

          <nav className="flex flex-col gap-3 font-semibold text-amber-950 text-sm">
            <button 
              onClick={() => { onNavigate("home"); setIsMobileMenuOpen(false); }}
              className={`text-left py-1 hover:text-red-700 transition-colors ${currentPage === "home" ? "text-red-700 font-bold" : ""}`}
            >
              Home
            </button>
            <button 
              onClick={() => { onNavigate("shop"); setIsMobileMenuOpen(false); }}
              className={`text-left py-1 hover:text-red-700 transition-colors ${currentPage === "shop" ? "text-red-700 font-bold" : ""}`}
            >
              Shop All Snacks
            </button>
            
            {/* Quick Categories list for mobile */}
            <div className="pl-3 border-l border-orange-100 flex flex-col gap-2 mt-1">
              {categories.slice(1).map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    onNavigate("shop", { category: cat });
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-left text-xs text-amber-900/75 hover:text-red-600"
                >
                  {cat}
                </button>
              ))}
            </div>

            <button 
              onClick={() => { onNavigate("about"); setIsMobileMenuOpen(false); }}
              className={`text-left py-1 hover:text-red-700 transition-colors ${currentPage === "about" ? "text-red-700 font-bold" : ""}`}
            >
              About Us
            </button>
            <button 
              onClick={() => { onNavigate("faq"); setIsMobileMenuOpen(false); }}
              className={`text-left py-1 hover:text-red-700 transition-colors ${currentPage === "faq" ? "text-red-700 font-bold" : ""}`}
            >
              FAQ
            </button>
            <button 
              onClick={() => { onNavigate("contact"); setIsMobileMenuOpen(false); }}
              className={`text-left py-1 hover:text-red-700 transition-colors ${currentPage === "contact" ? "text-red-700 font-bold" : ""}`}
            >
              Contact Us
            </button>
            <button 
              onClick={() => { onNavigate("admin"); setIsMobileMenuOpen(false); }}
              className={`text-left py-1 hover:text-amber-700 transition-colors ${currentPage === "admin" ? "text-amber-700 font-bold" : ""}`}
            >
              Admin Board
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
