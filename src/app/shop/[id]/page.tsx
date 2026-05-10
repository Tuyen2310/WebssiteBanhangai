"use client";

import { useQuery } from "@tanstack/react-query";
import { catalogApi } from "@/lib/api";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => catalogApi.getProduct(+id),
  });

  if (isLoading) {
    return (
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <Skeleton className="h-[500px] w-full rounded-xl" />
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto py-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link href="/shop">
          <Button variant="outline">Back to Shop</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 px-4">
      <Link href="/shop" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 mb-8">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="rounded-2xl overflow-hidden bg-gray-50 border flex items-center justify-center p-8">
          {product.images?.[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="max-h-[500px] object-contain"
            />
          ) : (
            <div className="h-[500px] flex items-center justify-center text-gray-400 italic">No image available</div>
          )}
        </div>

        <div className="flex flex-col">
          <Badge className="w-fit mb-4" variant="outline">{product.category.name}</Badge>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-3xl font-bold text-indigo-600 mb-6">${product.price}</p>
          
          <div className="border-t border-b py-6 mb-8">
            <h3 className="text-sm font-medium text-gray-900 mb-4">Description</h3>
            <p className="text-base text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
              </span>
            </div>
            
            <Button size="lg" className="w-full md:w-fit px-12" disabled={product.stock <= 0}>
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
