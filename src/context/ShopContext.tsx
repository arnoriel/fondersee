import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Tipe Data ---
export interface Variant {
  name: string;
  image: string;
  colorCode: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  variants: Variant[];
  stock: number;
  images: string[];
}

export interface CartItem extends Product {
  selectedVariant: Variant;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  name: string;
  email: string;
  items: {
    product_name: string;
    product_variant: string;
    quantity: number;
    price: number;
  }[];
  delivery_option: string;
  payment_method: string;
  total_payment: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
}

export interface User {
  name: string;
  email: string;
}

// --- Mock Data Produk (Expanded Premium Collection) ---
export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Obsidian Trench Coat',
    brand: 'Fondersee Studio',
    category: 'Outerwear',
    price: 2500000,
    description: 'A masterpiece of tailoring using heavy Italian wool. Designed for a structured yet fluid silhouette.',
    stock: 12,
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { name: 'Midnight Black', colorCode: '#000', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800' },
      { name: 'Slate Grey', colorCode: '#4A4A4A', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '2',
    name: 'Silk Flow Blouse',
    brand: 'Fondersee Studio',
    category: 'Tops',
    price: 1200000,
    description: '100% Organic Silk. A delicate, breathable piece that transitions perfectly from day to night.',
    stock: 25,
    images: ['https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/904c65cbc9b647e0bf9a2e110df19313~tplv-aphluv4xwc-resize-webp:800:800.webp?dr=15584&t=555f072d&ps=933b5bde&shp=6ce186a1&shcp=e1be8f53&idc=my&from=1826719393'],
    variants: [
      { name: 'Pearl White', colorCode: '#F5F5F5', image: 'https://images.unsplash.com/photo-1605763240004-7e93b172d754?auto=format&fit=crop&q=80&w=800' },
      { name: 'Champagne', colorCode: '#F7E7CE', image: 'https://images.unsplash.com/photo-1585487000160-a77d0513387d?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '3',
    name: 'Noir Leather Boots',
    brand: 'Fondersee Footwear',
    category: 'Shoes',
    price: 3500000,
    description: 'Handcrafted in Tuscany from full-grain calf leather. Features a reinforced sole for eternal durability.',
    stock: 5,
    images: ['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { name: 'Matte Black', colorCode: '#1A1A1A', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&q=80&w=800' },
      { name: 'Deep Espresso', colorCode: '#2B1E16', image: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '4',
    name: 'Minimalist Cashmere Knit',
    brand: 'Fondersee Studio',
    category: 'Tops',
    price: 1850000,
    description: 'Pure Grade-A Mongolian Cashmere. The ultimate essential for a refined winter wardrobe.',
    stock: 18,
    images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { name: 'Cream Silk', colorCode: '#FFFDD0', image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800' },
      { name: 'Shadow Black', colorCode: '#000', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a4bb4?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '5',
    name: 'Architectural Blazer',
    brand: 'Fondersee Atelier',
    category: 'Outerwear',
    price: 2900000,
    description: 'Sharp shoulders and a nipped waist. This blazer redefined power dressing for the modern individual.',
    stock: 10,
    images: ['https://assets.aritzia.com/image/upload/c_crop,ar_1920:2623,g_south/q_auto,f_auto,dpr_auto/f23_01_a04_114489_6162_off_a'],
    variants: [
      { name: 'Pitch Black', colorCode: '#000', image: 'https://assets.aritzia.com/image/upload/c_crop,ar_1920:2623,g_south/q_auto,f_auto,dpr_auto/f23_01_a04_114489_6162_off_a' },
      { name: 'Sandstone', colorCode: '#D2B48C', image: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '6',
    name: 'Monolith Derby Shoes',
    brand: 'Fondersee Footwear',
    category: 'Shoes',
    price: 2750000,
    description: 'Chunky lug soles meet classic Derby styling. A bold statement piece with unparalleled comfort.',
    stock: 7,
    images: ['https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { name: 'Polished Onyx', colorCode: '#000', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '7',
    name: 'Essence Linen Trousers',
    brand: 'Fondersee Studio',
    category: 'Tops',
    price: 950000,
    description: 'High-waisted, wide-leg cut made from premium French linen. Effortless elegance for warmer climates.',
    stock: 30,
    images: ['https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { name: 'Natural Flax', colorCode: '#E3D9C6', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800' },
      { name: 'Ink', colorCode: '#0A0B14', image: 'https://images.unsplash.com/photo-1506152983158-b4a74a01c721?auto=format&fit=crop&q=80&w=800' }
    ]
  },
  {
    id: '8',
    name: 'Modular Weekender Bag',
    brand: 'Fondersee Objects',
    category: 'Accessories',
    price: 4200000,
    description: 'Crafted from water-resistant ballistic nylon and premium leather trim. Your perfect travel companion.',
    stock: 4,
    images: ['https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800'],
    variants: [
      { name: 'Stealth Black', colorCode: '#111', image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&q=80&w=800' },
      { name: 'Navy Graphite', colorCode: '#202A44', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800' }
    ]
  }
];

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, variant: Variant, qty: number) => void;
  removeFromCart: (index: number) => void;
  user: User | null;
  login: (name: string, email: string) => void;
  logout: () => void;
  orders: Order[];
  placeOrder: (order: Order) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('fondersee_user');
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedOrders = localStorage.getItem('fondersee_orders');
    if (storedOrders) setOrders(JSON.parse(storedOrders));
  }, []);

  const addToCart = (product: Product, variant: Variant, qty: number) => {
    setCart([...cart, { ...product, selectedVariant: variant, quantity: qty }]);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const login = (name: string, email: string) => {
    const userData = { name, email };
    setUser(userData);
    localStorage.setItem('fondersee_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fondersee_user');
  };

  const placeOrder = (order: Order) => {
    const newOrders = [...orders, order];
    setOrders(newOrders);
    localStorage.setItem('fondersee_orders', JSON.stringify(newOrders));
    setCart([]);
  };

  return (
    <ShopContext.Provider value={{ products: MOCK_PRODUCTS, cart, addToCart, removeFromCart, user, login, logout, orders, placeOrder }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within a ShopProvider');
  return context;
};