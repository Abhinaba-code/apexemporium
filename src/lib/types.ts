export type Product = {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  rating: number;
  category: 'Electronics' | 'Clothing' | 'Home' | 'Sports';
  imageUrl: string;
  imageHint: string;
  createdAt: string; // ISO date string
  options: {
    sizes: string[];
    colors: string[];
  };
};

export type CartItem = {
  id: string; // A unique ID for the cart item, e.g., `${productId}-${size}-${color}`
  product: Product;
  quantity: number;
  size: string;
  color: string;
};

export type WishlistItem = Product;
