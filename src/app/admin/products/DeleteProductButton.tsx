'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '../../../lib/supabase/client';

export default function DeleteProductButton({ productId, productName }: { productId: string; productName: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${productName}"?`)) return;

    const supabase = createClient();
    const { error } = await supabase.from('products').delete().eq('id', productId);

    if (error) {
      alert('Failed to delete product');
      return;
    }

    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      className="text-red-500 hover:underline text-xs font-medium"
    >
      Delete
    </button>
  );
}
