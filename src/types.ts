export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface NutritionFact {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number; // in CAD
  weight: string; // e.g., "250g" or "400g"
  spiceLevel: "None" | "Mild" | "Medium" | "Spicy" | "Extra Spicy";
  ingredients: string[];
  nutritionalHighlights: string[];
  nutritionFacts: NutritionFact[];
  description: string;
  images: string[]; // array of image URLs
  rating: number;
  reviewCount: number;
  stock: number;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  reviews: Review[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  phone: string;
  email: string;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
  trackingNumber?: string;
  userId?: string;
}

export interface Coupon {
  code: string;
  discountType: "percentage" | "fixed";
  value: number;
  minPurchase?: number;
  description: string;
}

export interface SavedAddress extends ShippingAddress {
  id: string;
  isDefault: boolean;
  label: string; // e.g. "Home", "Office"
}

export interface UserSession {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  savedAddresses: SavedAddress[];
  wishlist: string[]; // product IDs
  orders: string[]; // order IDs
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}
