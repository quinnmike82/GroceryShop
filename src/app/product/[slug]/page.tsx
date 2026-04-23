import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createServerSupabaseClient } from '../../../lib/supabase/server';
import type { Product } from '../../../types';
import ProductGrid from '../../../components/product/ProductGrid';
import ProductDetailClient from './ProductDetailClient';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string): Promise<Product | null> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();
  return data as Product | null;
}

async function getRelatedProducts(category: string, excludeId: string): Promise<Product[]> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .neq('id', excludeId)
    .eq('in_stock', true)
    .limit(4);
  return (data as Product[]) || [];
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = await getRelatedProducts(product.category, product.id);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6 text-sm text-slate-500">
        <Link href="/" className="hover:text-green-600">Home</Link>
        <span>›</span>
        <Link href="/shop" className="hover:text-green-600">Shop</Link>
        <span>›</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-green-600">
          {product.category}
        </Link>
        <span>›</span>
        <span className="text-slate-900 font-medium">{product.name}</span>
      </nav>

      <ProductDetailClient product={product} />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h3 className="text-xl font-bold mb-8">Related Products</h3>
          <ProductGrid products={relatedProducts} />
        </section>
      )}
    </div>
  );
}
