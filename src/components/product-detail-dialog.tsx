"use client";

import { useState } from 'react';
import Image from 'next/image';
import { useProductDetail, useCart } from '@/hooks/use-store';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import StarRating from './star-rating';

export default function ProductDetailDialog() {
  const { isProductDetailOpen, selectedProduct, closeProductDetail } = useProductDetail();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(undefined);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(undefined);

  if (!selectedProduct) return null;
  
  const hasSizes = selectedProduct.options.sizes.length > 0;
  const hasColors = selectedProduct.options.colors.length > 0;

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeProductDetail();
      setQuantity(1);
      setSelectedSize(undefined);
      setSelectedColor(undefined);
    }
  };
  
  const handleAddToCart = () => {
    if ((hasSizes && !selectedSize) || (hasColors && !selectedColor)) {
      alert("Please select size and color.");
      return;
    }
    addToCart(selectedProduct, quantity, selectedSize || 'N/A', selectedColor || 'N/A');
    handleOpenChange(false);
  }

  return (
    <Dialog open={isProductDetailOpen} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="relative h-96 w-full md:h-full">
            <Image
              src={selectedProduct.imageUrl}
              alt={selectedProduct.name}
              fill
              className="rounded-md object-cover"
            />
          </div>
          <div className="flex flex-col">
            <DialogHeader>
              <DialogTitle className="font-headline text-3xl">{selectedProduct.name}</DialogTitle>
              <div className="flex items-center gap-4 pt-2">
                <p className="text-2xl font-bold text-primary">${selectedProduct.price.toFixed(2)}</p>
                <StarRating rating={selectedProduct.rating} />
              </div>
              <DialogDescription className="pt-4 text-base">
                {selectedProduct.longDescription}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {hasSizes && (
                 <div>
                  <Label htmlFor="size">Size</Label>
                  <Select onValueChange={setSelectedSize} defaultValue={selectedSize}>
                    <SelectTrigger id="size">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedProduct.options.sizes.map(size => (
                        <SelectItem key={size} value={size}>{size}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
               {hasColors && (
                <div>
                  <Label htmlFor="color">Color</Label>
                  <Select onValueChange={setSelectedColor} defaultValue={selectedColor}>
                    <SelectTrigger id="color">
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      {selectedProduct.options.colors.map(color => (
                        <SelectItem key={color} value={color}>{color}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>

            <div className="mt-6 flex items-end gap-4">
                <div>
                    <Label htmlFor="quantity">Quantity</Label>
                    <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                        className="h-10 w-20"
                    />
                </div>
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>Add to Cart</Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
