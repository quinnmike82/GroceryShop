'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '../../../../lib/supabase/client';
import type { OrderStatus } from '../../../../types';
import { ORDER_STATUSES } from '../../../../types';
import { getStatusLabel } from '../../../../lib/utils';

export default function OrderStatusUpdater({ orderId, currentStatus }: { orderId: string; currentStatus: OrderStatus }) {
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleUpdate = async () => {
    if (status === currentStatus) return;
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (error) {
      alert('Failed to update status');
    } else {
      router.refresh();
    }
    setSaving(false);
  };

  return (
    <div className="flex gap-2">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as OrderStatus)}
        className="flex-1 border border-slate-200 rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-green-500/20 focus:border-green-500 outline-none"
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>{getStatusLabel(s)}</option>
        ))}
      </select>
      <button
        onClick={handleUpdate}
        disabled={saving || status === currentStatus}
        className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-green-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors"
      >
        {saving ? 'Saving...' : 'Update'}
      </button>
    </div>
  );
}
