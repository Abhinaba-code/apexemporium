"use client";

import Image from 'next/image';
import { Heart, Eye } from 'lucide-react';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useWishlist, useProductDetail } from '@/hooks/use-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import StarRating from './star-rating';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlistItem, isInWishlist } = useWishlist();
  const { openProductDetail } = useProductDetail();

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlistItem(product);
  };
  
  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    openProductDetail(product);
  };

  return (
    <Card className="group relative w-full overflow-hidden rounded-lg shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <CardHeader className="p-0">
        <div className="relative h-60 w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            data-ai-hint={product.imageHint}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="mb-2 line-clamp-1 h-6 font-headline text-lg">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{product.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
          <StarRating rating={product.rating} />
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
         <Button onClick={handleQuickView} className="w-full" variant="outline">
          <Eye className="mr-2 h-4 w-4" /> Quick View
        </Button>
      </CardFooter>

      {/* Hover elements */}
      <div className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <Button
          size="icon"
          variant="secondary"
          className="rounded-full"
          onClick={handleWishlistToggle}
          aria-label={isInWishlist(product.id) ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={cn('h-5 w-5', isInWishlist(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-500')} />
        </Button>
      </div>
    </Card>
  );
}
