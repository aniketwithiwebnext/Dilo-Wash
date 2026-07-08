import React, { useState } from "react";
import { 
  Award, Heart, Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, 
  ShieldCheck, FileText, Globe, CheckCircle2, Star, Sparkles
} from "lucide-react";
import { FAQItem } from "../types";

/* ---------------- ABOUT VIEW ---------------- */
export function AboutView() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 animate-in fade-in duration-200">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-red-700 uppercase tracking-widest font-mono">Our Golden Roots</span>
        <h1 className="text-3xl sm:text-5xl font-black text-amber-950 mt-1 font-sans">
          The Heritage of Dilo Wash
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Story details */}
        <div className="lg:col-span-7 flex flex-col gap-5 text-sm text-amber-900/85 leading-relaxed font-light">
          <p>
            Dilo Wash was born out of a simple, nostalgic yearning shared by Indian expats living in Canada—the craving for genuine, home-cooked savouries. From the fragrant kitchens of Southern India, where crisp butter murukkus are spun, to the bustling snack stalls of Bombay, traditional Indian snacking is an art form rooted in community, care, and golden recipes.
          </p>
          <p>
            Established in Toronto, Ontario, Dilo Wash represents small-batch excellence. Unlike mass-manufactured, chemically enhanced snacks that line corporate supermarket shelves, our entire catalog is hand-stirred, freshly packed, and delivered immediately.
          </p>
          <p>
            Our commitment to purity means we prioritize cold-pressed coconut oils, organic carom caraway, premium gram flours, and unadulterated cow ghee. Each crunch carries with it the warmth of a family tea gathering, bridged with absolute fidelity across all of Canada.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-4 text-xs font-semibold text-amber-950">
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 p-3 rounded-xl">
              <Award className="text-red-700 shrink-0" size={16} />
              <span>100% Preservative-Free</span>
            </div>
            <div className="flex items-center gap-2 bg-orange-50 border border-orange-100 p-3 rounded-xl">
              <Sparkles className="text-red-700 shrink-0" size={16} />
              <span>Small-Batch Purity</span>
            </div>
          </div>
        </div>

        {/* Visual card */}
        <div className="lg:col-span-5">
          <div className="relative bg-gradient-to-tr from-amber-500/20 to-red-600/10 rounded-3xl p-5 border border-orange-100 flex items-center justify-center shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=800&q=80"
              alt="Artisanal spice mixture"
              className="w-full h-full object-cover rounded-2xl shadow-md border border-orange-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-4 -right-4 bg-white shadow-xl rounded-2xl p-4 border border-orange-100 flex items-center gap-3 max-w-xs">
              <div className="w-8 h-8 rounded-full bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                <Heart size={16} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-amber-600">With Love From</p>
                <p className="text-xs font-bold text-amber-950">Toronto, Ontario, Canada</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ---------------- CONTACT VIEW ---------------- */
export function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && msg.trim()) {
      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setMsg("");
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 sm:px-6 animate-in fade-in duration-200">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-red-700 uppercase tracking-widest font-mono">Get in touch</span>
        <h1 className="text-3xl sm:text-5xl font-black text-amber-950 mt-1 font-sans">
          Contact Dilo Wash
        </h1>
        <p className="text-xs text-amber-600 font-medium mt-1">Have wholesale requests, feedback, or custom gifting queries? We answer within 24 hours.</p>
        <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto mt-3 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Contact numbers info (5 cols) */}
        <div className="lg:col-span-5 bg-amber-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-md border-b-4 border-red-700">
          <h2 className="text-xl font-bold tracking-tight">Our Direct Channels</h2>
          
          <div className="flex flex-col gap-4 text-xs font-medium text-amber-200/90">
            <a href="tel:6475132247" className="flex items-center gap-3 hover:text-white transition-colors bg-amber-900/30 p-3 rounded-xl border border-amber-900/50">
              <Phone size={18} className="text-red-500" />
              <div>
                <span className="text-[10px] text-amber-400 block font-bold uppercase">Customer Support Line</span>
                <span className="text-sm font-bold">647-513-2247</span>
              </div>
            </a>
            
            <a href="mailto:venkicdr@gmail.com" className="flex items-center gap-3 hover:text-white transition-colors bg-amber-900/30 p-3 rounded-xl border border-amber-900/50">
              <Mail size={18} className="text-red-500" />
              <div>
                <span className="text-[10px] text-amber-400 block font-bold uppercase">Email Inquiries</span>
                <span className="text-sm font-bold">venkicdr@gmail.com</span>
              </div>
            </a>

            <div className="flex items-center gap-3 bg-amber-900/30 p-3 rounded-xl border border-amber-900/50">
              <MapPin size={18} className="text-red-500" />
              <div>
                <span className="text-[10px] text-amber-400 block font-bold uppercase">Headquarters</span>
                <span className="text-sm font-bold">Toronto, Ontario, Canada</span>
              </div>
            </div>
          </div>

          <div className="border-t border-amber-900 pt-5 mt-2 bg-red-950/20 p-4 rounded-xl">
            <p className="text-xs text-amber-300 font-bold mb-1">⏰ Operating Hours:</p>
            <p className="text-[11px] text-amber-200/75">Monday &ndash; Friday: 9:00 AM to 6:00 PM EST</p>
            <p className="text-[11px] text-amber-200/75">Saturday &ndash; Sunday: 10:00 AM to 4:00 PM EST</p>
          </div>
        </div>

        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-orange-100 rounded-3xl p-6 sm:p-8 shadow-sm">
          {success ? (
            <div className="bg-green-50 border border-green-200 text-green-800 rounded-2xl p-8 text-center animate-in fade-in duration-250">
              <CheckCircle2 className="mx-auto text-green-600 mb-2" size={40} />
              <h3 className="font-bold text-lg">Message Routed Successfully!</h3>
              <p className="text-xs text-green-700/80 mt-1 max-w-sm mx-auto">Thank you for contacting Dilo Wash. A support representative will email or call you shortly.</p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-5 text-xs font-bold text-green-800 hover:underline"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Your Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Meera Nair"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    placeholder="e.g. meera@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    placeholder="e.g. 647-513-2247"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2.5 text-xs text-amber-950 outline-none w-full focus:border-amber-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-amber-900 uppercase tracking-wider mb-1.5">Message / Inquiry *</label>
                <textarea
                  placeholder="Ask us anything about our spices, shipping speed, allergens or dietary plans..."
                  rows={5}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  required
                  className="bg-amber-50/50 border border-amber-100 rounded-lg px-3.5 py-2 text-xs text-amber-950 outline-none w-full focus:border-amber-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="bg-amber-950 hover:bg-amber-900 text-white font-extrabold text-xs py-3.5 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow"
              >
                <span>Dispatch Support Message</span>
                <Send size={12} />
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

/* ---------------- FAQ VIEW ---------------- */
interface FAQProps {
  faqs: FAQItem[];
  initialSection?: string;
}

export function FAQView({ faqs, initialSection }: FAQProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 animate-in fade-in duration-200">
      <div className="text-center mb-10">
        <span className="text-xs font-bold text-red-700 uppercase tracking-widest font-mono flex items-center justify-center gap-1">
          <HelpCircle size={12} />
          <span>Help & Answers</span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-amber-950 mt-1 font-sans">
          Frequently Asked Questions
        </h1>
        <div className="w-16 h-1 bg-gradient-to-r from-red-600 to-amber-500 mx-auto mt-3 rounded-full" />
      </div>

      <div className="flex flex-col gap-3.5">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div 
              key={faq.id}
              className="bg-white border border-orange-100 rounded-xl overflow-hidden transition-all shadow-sm hover:border-amber-300"
            >
              <button
                onClick={() => handleToggle(faq.id)}
                className="w-full text-left p-4 flex justify-between items-center gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wide bg-orange-50 text-amber-700 px-2 py-0.5 rounded-full shrink-0">
                    {faq.category}
                  </span>
                  <span className="font-bold text-amber-950 text-xs sm:text-sm">{faq.question}</span>
                </div>
                <ChevronDown size={16} className={`text-amber-800 transition-transform duration-200 ${isOpen ? "rotate-180 text-red-700" : ""}`} />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-amber-900/80 leading-relaxed font-light border-t border-orange-50 bg-orange-50/10 animate-in slide-in-from-top-2 duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- PRIVACY POLICY VIEW ---------------- */
export function PrivacyView() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 animate-in fade-in duration-200">
      <div className="bg-white border border-orange-100 rounded-3xl p-6 sm:p-10 shadow-sm">
        
        <div className="flex items-center gap-2 mb-4 border-b border-orange-50 pb-3">
          <ShieldCheck className="text-red-700" size={24} />
          <h1 className="text-xl sm:text-2xl font-black text-amber-950 font-sans">Dilo Wash Privacy Policy</h1>
        </div>

        <p className="text-[10px] text-amber-600 font-medium mb-6">Last Revised: July 08, 2026</p>

        <div className="flex flex-col gap-5 text-xs text-amber-900/85 leading-relaxed font-light">
          <p>
            At Dilo Wash, we hold the privacy of our Canadian snack shoppers in the highest regard. This document details the types of personal configuration and identifiers we record and how we process them securely.
          </p>

          <h3 className="font-bold text-amber-950 text-sm mt-2">1. Data Collection Categories</h3>
          <p>
            When you register an account, checkout, or subscribe to our newsletter, we secure:
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1.5">
            <li>Contact details (Name, shipping address, billing address, phone, email).</li>
            <li>Purchase details and secure cookie states.</li>
            <li>We do NOT cache physical credit card records. All gateways are encapsulated directly via SSL endpoints.</li>
          </ul>

          <h3 className="font-bold text-amber-950 text-sm mt-2">2. Processing Legitimacy</h3>
          <p>
            We process your information strictly to ship your snack products, verify applicable promotional discounts, and answer email requests. We never sell, lease, or lease your credentials to third-party marketing entities across Canada.
          </p>
        </div>

      </div>
    </div>
  );
}

/* ---------------- TERMS & CONDITIONS VIEW ---------------- */
export function TermsView() {
  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 animate-in fade-in duration-200">
      <div className="bg-white border border-orange-100 rounded-3xl p-6 sm:p-10 shadow-sm">
        
        <div className="flex items-center gap-2 mb-4 border-b border-orange-50 pb-3">
          <FileText className="text-red-700" size={24} />
          <h1 className="text-xl sm:text-2xl font-black text-amber-950 font-sans">Terms & Conditions of Service</h1>
        </div>

        <p className="text-[10px] text-amber-600 font-medium mb-6">Last Revised: July 08, 2026</p>

        <div className="flex flex-col gap-5 text-xs text-amber-900/85 leading-relaxed font-light">
          <p>
            Welcome to the Dilo Wash web store. By browsing and securing checkout orders on this application, you declare your alignment with these terms and conditions.
          </p>

          <h3 className="font-bold text-amber-950 text-sm mt-2">1. Delivery Scope & Gaurantee</h3>
          <p>
            We prepare and distribute Indian snacks across Canada. All orders are packed inside heat-sealed foil bags. Due to the perishable nature of food items, all sales are final. If damage occurs during transit, please phone us at 647-513-2247 within 7 days.
          </p>

          <h3 className="font-bold text-amber-950 text-sm mt-2">2. Accuracy of Ingredients</h3>
          <p>
            We supply precise lists of ingredients, weights, and allergen notices for every snack. It is the shopper's responsibility to review these files to prevent allergic reactions.
          </p>
        </div>

      </div>
    </div>
  );
}
