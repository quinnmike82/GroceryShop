import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createServerSupabaseClient } from '../../../../../lib/supabase/server';
import type { Product } from '../../../../../types';
import ProductForm from '../../ProductForm';

interface Props {
  params: Promise<{ id: string }>;
}

async function getProduct(id: string): Promise<Product | null> {
  const supabase = await createServerSupabaseClient();
  const { data } = await supabase.from('products').select('*').eq('id', id).single();
  return data as Product | null;
}

export default async function EditProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <Link href="/admin/products" className="text-sm text-green-600 hover:underline mb-2 inline-block">
        ← Back to Products
      </Link>
      <h1 className="text-3xl font-bold mb-8">Edit: {product.name}</h1>
      <ProductForm product={product} />
    </div>
  );
}
