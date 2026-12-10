import React, { createContext, useContext, useEffect, useState } from 'react';
import { CategoryId } from '../data/catalog';
import { I18N, Language, TranslationDict } from '../data/i18n';

export type PageView = 'inicio' | 'productos' | 'catalogo';

export interface CartItem {
  id: string;
  name: string;
  nameEn: string;
  unit: string;
  unitEn: string;
  price: number;
  qty: number;
}

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDict;
  view: PageView;
  navigate: (view: PageView, category?: CategoryId) => void;
  activeCategory: CategoryId;
  setActiveCategory: (cat: CategoryId) => void;
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  updateCartQty: (id: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isMobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readInitialLang(): Language {
  try {
    const saved = localStorage.getItem('alonso_lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    // ignore storage errors
  }
  return 'es';
}

function readInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('alonso_cart');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLang);
  const [view, setView] = useState<PageView>('inicio');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos');
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('alonso_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('alonso_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const setLang = (nextLang: Language) => {
    setLangState(nextLang);
  };

  const navigate = (nextView: PageView, category?: CategoryId) => {
    if (category) {
      setActiveCategory(category);
    } else if (nextView === 'catalogo' && view !== 'catalogo') {
      setActiveCategory('todos');
    }
    setView(nextView);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (item: Omit<CartItem, 'qty'>, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + qty } : entry
        );
      }
      return [...prev, { ...item, qty }];
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) => (entry.id === id ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0)
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        t: I18N[lang],
        view,
        navigate,
        activeCategory,
        setActiveCategory,
        cart,
        cartCount,
        cartTotal,
        addToCart,
        updateCartQty,
        clearCart,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        isMobileMenuOpen,
        openMobileMenu: () => setIsMobileMenuOpen(true),
        closeMobileMenu: () => setIsMobileMenuOpen(false),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
