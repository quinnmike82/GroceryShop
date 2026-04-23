'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createClient } from '../../../lib/supabase/client';
import { productSchema, type ProductInput } from '../../../lib/validators';
import { slugify } from '../../../lib/utils';
import { CATEGORIES } from '../../../types';
import type { Product } from '../../../types';

interface ProductFormProps {
  product?: Product;
}

export default function ProductForm({ product }: ProductFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const isEditing = !!product;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: product
      ? {
          name: product.name,
          slug: product.slug,
          description: product.description,
          category: product.category,
          price: product.price,
          unit_label: product.unit_label,
          stock_quantity: product.stock_quantity,
          in_stock: product.in_stock,
          image_url: product.image_url,
          origin: product.origin,
          storage_info: product.storage_info,
          is_featured: product.is_featured,
        }
      : {
          in_stock: true,
          is_featured: false,
          stock_quantity: 0,
          price: 0,
          unit_label: 'each',
        },
  });

  const nameValue = watch('name');

  const onSubmit = async (data: ProductInput) => {
    setSubmitting(true);
    setError('');

    const supabase = createClient();

    if (isEditing) {
      const { error: updateError } = await supabase
        .from('products')
        .update(data)
        .eq('id', product.id);

      if (updateError) {
        setError(updateError.message);
        setSubmitting(false);
        return;
      }
    } else {
      const { error: insertError } = await supabase
        .from('products')
        .insert(data);

      if (insertError) {
        setError(insertError.message);
        setSubmitting(false);
        return;
      }
    }

    router.push('/admin/products');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
        <h3 className="text-lg font-bold">Basic Information</h3>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Product Name *</label>
          <input
            {...register('name')}
            onChange={(e) => {
              register('name').onChange(e);
              if (!isEditing) {
                setValue('slug', slugify(e.target.value));
              }
            }}
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Slug *</label>
          <input
            {...register('slug')}
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          />
          {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Category *</label>
          <select
            {...register('category')}
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          >
            <option value="">Select category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
        <h3 className="text-lg font-bold">Pricing & Stock</h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Price ($) *</label>
            <input
              {...register('price')}
              type="number"
              step="0.01"
              className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
            />
            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Unit Label *</label>
            <input
              {...register('unit_label')}
              placeholder="e.g., per kg, per pack"
              className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Stock Quantity</label>
            <input
              {...register('stock_quantity')}
              type="number"
              className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
            />
          </div>
          <div className="flex items-end gap-6 pb-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('in_stock')} type="checkbox" className="rounded text-green-600 focus:ring-green-500" />
              <span className="text-sm font-medium">In Stock</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input {...register('is_featured')} type="checkbox" className="rounded text-green-600 focus:ring-green-500" />
              <span className="text-sm font-medium">Featured</span>
            </label>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-4">
        <h3 className="text-lg font-bold">Details</h3>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Image URL</label>
          <input
            {...register('image_url')}
            placeholder="https://..."
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          />
          {errors.image_url && <p className="text-red-500 text-xs mt-1">{errors.image_url.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Origin</label>
          <input
            {...register('origin')}
            placeholder="e.g., Local Farm, Ecuador"
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Storage Info</label>
          <input
            {...register('storage_info')}
            placeholder="e.g., Keep refrigerated"
            className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
          />
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors disabled:bg-slate-300"
        >
          {submitting ? 'Saving...' : isEditing ? 'Update Product' : 'Create Product'}
        </button>
        <button
          type="button"
          onClick={() => router.push('/admin/products')}
          className="text-slate-500 px-8 py-3 rounded-xl font-medium hover:bg-slate-100 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
