import React, { useState } from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Send, CheckCircle2 } from "lucide-react";

interface FooterProps {
  onNavigate: (page: string, extra?: any) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="bg-bento-green text-bento-peach border-t-4 border-bento-red font-sans">
      
      {/* Top Newsletter & Promotion section */}
      <div className="border-b border-bento-border/20 bg-black/10 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-tight">
              Join the Dilo Wash Club!
            </h3>
            <p className="text-bento-peach/85 text-sm mt-1 max-w-xl">
              Subscribe to unlock 10% off your first order with coupon <code className="bg-bento-red text-white font-mono px-1.5 py-0.5 rounded font-bold">WELCOME10</code> and receive mouthwatering alerts, product launches, and exclusive Canadian shipping deals!
            </p>
          </div>
          
          <div className="w-full lg:w-auto max-w-md">
            {subscribed ? (
              <div className="flex items-center gap-2.5 bg-bento-green border border-bento-border text-bento-peach px-5 py-3 rounded-2xl animate-in fade-in duration-250">
                <CheckCircle2 className="text-bento-orange shrink-0" size={20} />
                <div className="text-xs">
                  <p className="font-bold">Welcome to the Club!</p>
                  <p className="text-bento-peach/85">Check your inbox for a special 10% coupon!</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex overflow-hidden rounded-xl bg-white/10 border border-white/20 focus-within:border-bento-orange transition-all">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder-bento-peach/40 outline-none"
                />
                <button
                  type="submit"
                  className="bg-bento-red hover:bg-bento-red/90 text-white font-bold text-sm px-5 py-3 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Join</span>
                  <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info Grid */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand Information Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="/logo.svg" 
              alt="Dilo Wash Logo" 
              className="h-10 w-auto" 
              referrerPolicy="no-referrer"
            />
            <span className="text-xl font-serif font-bold tracking-tight text-white">Dilo Wash</span>
          </div>
          <p className="text-bento-peach/75 text-xs leading-relaxed">
            Delivering the authentic crunch, spicy aroma, and nostalgic taste of premium Indian snacks to snack lovers, homes, and families across all of Canada. Freshly packed, small-batch purity.
          </p>
          <div className="flex flex-col gap-2 mt-2 text-xs font-medium text-bento-peach/85">
            <a href="tel:6475132247" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone size={14} className="text-bento-orange" />
              <span>647-513-2247</span>
            </a>
            <a href="mailto:venkicdr@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail size={14} className="text-bento-orange" />
              <span>venkicdr@gmail.com</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-bento-orange" />
              <span>Toronto, Ontario, Canada</span>
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4 border-b border-amber-900 pb-2">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-amber-200/75 font-medium">
            <li>
              <button onClick={() => onNavigate("home")} className="hover:text-white hover:underline transition-all cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("shop")} className="hover:text-white hover:underline transition-all cursor-pointer">
                Shop All Snacks
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("about")} className="hover:text-white hover:underline transition-all cursor-pointer">
                About Our Heritage
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("faq")} className="hover:text-white hover:underline transition-all cursor-pointer">
                FAQ & Help
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("contact")} className="hover:text-white hover:underline transition-all cursor-pointer">
                Contact Us
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("admin")} className="hover:text-white hover:underline transition-all cursor-pointer">
                Admin Dashboard (UI)
              </button>
            </li>
          </ul>
        </div>

        {/* Customer Service Column */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4 border-b border-amber-900 pb-2">
            Customer Service
          </h4>
          <ul className="flex flex-col gap-2.5 text-xs text-amber-200/75 font-medium">
            <li>
              <button onClick={() => onNavigate("faq", { section: "Shipping" })} className="hover:text-white hover:underline transition-all cursor-pointer">
                Shipping & Handling
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("faq", { section: "Returns" })} className="hover:text-white hover:underline transition-all cursor-pointer">
                Easy Replacement Policy
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("privacy")} className="hover:text-white hover:underline transition-all cursor-pointer">
                Privacy Policy
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate("terms")} className="hover:text-white hover:underline transition-all cursor-pointer">
                Terms & Conditions
              </button>
            </li>
          </ul>
        </div>

        {/* Connect With Us Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-serif font-bold text-sm tracking-wide uppercase border-b border-bento-border/20 pb-2">
            Connect With Us
          </h4>
          <p className="text-bento-peach/70 text-xs">
            Follow our culinary journey on social media! Share your unboxing moments using <strong className="text-bento-orange">#DiloWashCrunch</strong>.
          </p>
          <div className="flex items-center gap-4 text-bento-peach">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-full bg-white/10 hover:bg-bento-red hover:text-white transition-all transform hover:scale-110 cursor-pointer"
              title="Like us on Facebook"
            >
              <Facebook size={16} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-full bg-white/10 hover:bg-bento-red hover:text-white transition-all transform hover:scale-110 cursor-pointer"
              title="Follow us on Instagram"
            >
              <Instagram size={16} />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-full bg-white/10 hover:bg-bento-red hover:text-white transition-all transform hover:scale-110 cursor-pointer"
              title="Subscribe to us on YouTube"
            >
              <Youtube size={16} />
            </a>
          </div>
          <div className="bg-black/10 rounded-xl p-3 border border-bento-border/20 flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-bento-orange font-bold block">Secure checkout</span>
            <span className="text-[10px] text-bento-peach/55 block">| SSL Encrypted</span>
          </div>
        </div>

      </div>

      {/* Under footer credit section */}
      <div className="border-t border-bento-border/20 bg-black/20 py-6 px-4 text-center text-xs text-bento-peach/70 font-semibold uppercase tracking-wider">
        <p className="mb-1">
          &copy; {new Date().getFullYear()} Dilo Wash Snacks. Made with love for Canada.
        </p>
        <p className="mt-2 text-[11px] normal-case">
          Developed by <a href="https://iwebnext.com" target="_blank" rel="noreferrer" className="text-bento-orange hover:text-white underline transition-colors">iWebNext</a>
        </p>
      </div>

    </footer>
  );
}
