import Link from 'next/link';
import ProductForm from '../ProductForm';

export default function NewProductPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
      <Link href="/admin/products" className="text-sm text-green-600 hover:underline mb-2 inline-block">
        ← Back to Products
      </Link>
      <h1 className="text-3xl font-bold mb-8">Add New Product</h1>
      <ProductForm />
    </div>
  );
}
