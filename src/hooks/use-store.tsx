"use client";

import React, { createContext, useContext, useReducer, useEffect, useMemo, type ReactNode } from 'react';
import type { Product, CartItem, WishlistItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

// === TYPES AND INTERFACES ===

type AppState = {
  cart: CartItem[];
  wishlist: WishlistItem[];
  isCartOpen: boolean;
  isProductDetailOpen: boolean;
  selectedProduct: Product | null;
};

type Action =
  | { type: 'TOGGLE_CART' }
  | { type: 'OPEN_PRODUCT_DETAIL'; payload: Product }
  | { type: 'CLOSE_PRODUCT_DETAIL' }
  | { type: 'ADD_TO_CART'; payload: { product: Product; quantity: number; size: string; color: string } }
  | { type: 'REMOVE_FROM_CART'; payload: string } // cartItemId
  | { type: 'UPDATE_CART_QUANTITY'; payload: { cartItemId: string; quantity: number } }
  | { type: 'TOGGLE_WISHLIST_ITEM'; payload: Product }
  | { type: 'SET_STATE'; payload: Partial<AppState> };

const StoreContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

// === INITIAL STATE AND REDUCER ===

const initialState: AppState = {
  cart: [],
  wishlist: [],
  isCartOpen: false,
  isProductDetailOpen: false,
  selectedProduct: null,
};

const storeReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'TOGGLE_CART':
      return { ...state, isCartOpen: !state.isCartOpen };
    case 'OPEN_PRODUCT_DETAIL':
      return { ...state, isProductDetailOpen: true, selectedProduct: action.payload };
    case 'CLOSE_PRODUCT_DETAIL':
      return { ...state, isProductDetailOpen: false, selectedProduct: null };
    case 'ADD_TO_CART': {
      const { product, quantity, size, color } = action.payload;
      const cartItemId = `${product.id}-${size}-${color}`;
      const existingItem = state.cart.find((item) => item.id === cartItemId);
      let newCart;
      if (existingItem) {
        newCart = state.cart.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        newCart = [...state.cart, { id: cartItemId, product, quantity, size, color }];
      }
      return { ...state, cart: newCart, isCartOpen: true };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter((item) => item.id !== action.payload) };
    case 'UPDATE_CART_QUANTITY': {
      const { cartItemId, quantity } = action.payload;
      return {
        ...state,
        cart: state.cart
          .map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
          .filter((item) => item.quantity > 0),
      };
    }
    case 'TOGGLE_WISHLIST_ITEM': {
      const product = action.payload;
      const isInWishlist = state.wishlist.some((item) => item.id === product.id);
      let newWishlist;
      if (isInWishlist) {
        newWishlist = state.wishlist.filter((item) => item.id !== product.id);
      } else {
        newWishlist = [...state.wishlist, product];
      }
      return { ...state, wishlist: newWishlist };
    }
    case 'SET_STATE':
        return { ...state, ...action.payload };
    default:
      return state;
  }
};

// === PROVIDER COMPONENT ===

const LOCAL_STORAGE_KEY = 'apex-emporium-store';

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  useEffect(() => {
    try {
      const storedState = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (storedState) {
        const parsedState = JSON.parse(storedState);
        dispatch({ type: 'SET_STATE', payload: { cart: parsedState.cart || [], wishlist: parsedState.wishlist || [] } });
      }
    } catch (error) {
      console.error("Failed to parse state from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      const stateToStore = {
        cart: state.cart,
        wishlist: state.wishlist,
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToStore));
    } catch (error) {
        console.error("Failed to save state to localStorage", error);
    }
  }, [state.cart, state.wishlist]);

  const contextValue = useMemo(() => ({ state, dispatch }), [state]);

  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>;
};

// === CUSTOM HOOKS ===

const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

export const useCart = () => {
  const { state, dispatch } = useStore();
  const { toast } = useToast();

  const cartCount = useMemo(() => state.cart.reduce((count, item) => count + item.quantity, 0), [state.cart]);
  const subtotal = useMemo(() => state.cart.reduce((total, item) => total + item.product.price * item.quantity, 0), [state.cart]);

  const addToCart = (product: Product, quantity: number, size: string, color: string) => {
    dispatch({ type: 'ADD_TO_CART', payload: { product, quantity, size, color } });
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  const removeFromCart = (cartItemId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: cartItemId });
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { cartItemId, quantity } });
  };
  
  const toggleCart = () => dispatch({ type: 'TOGGLE_CART' });

  return {
    cart: state.cart,
    isCartOpen: state.isCartOpen,
    cartCount,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleCart,
  };
};

export const useWishlist = () => {
  const { state, dispatch } = useStore();
  const { toast } = useToast();

  const toggleWishlistItem = (product: Product) => {
    const isInWishlist = state.wishlist.some(item => item.id === product.id);
    dispatch({ type: 'TOGGLE_WISHLIST_ITEM', payload: product });
    toast({
        title: isInWishlist ? 'Removed from Wishlist' : 'Added to Wishlist',
        description: `${product.name} has been ${isInWishlist ? 'removed from' : 'added to'} your wishlist.`,
      });
  };

  const isInWishlist = (productId: string) => {
    return state.wishlist.some(item => item.id === productId);
  }

  return {
    wishlist: state.wishlist,
    wishlistCount: state.wishlist.length,
    toggleWishlistItem,
    isInWishlist
  };
};

export const useProductDetail = () => {
    const { state, dispatch } = useStore();

    const openProductDetail = (product: Product) => {
        dispatch({ type: 'OPEN_PRODUCT_DETAIL', payload: product });
    }

    const closeProductDetail = () => {
        dispatch({ type: 'CLOSE_PRODUCT_DETAIL' });
    }

    return {
        isProductDetailOpen: state.isProductDetailOpen,
        selectedProduct: state.selectedProduct,
        openProductDetail,
        closeProductDetail
    }
}
