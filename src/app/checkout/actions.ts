'use server';

import { createServerSupabaseClient } from '../../lib/supabase/server';
import { checkoutWithAddressSchema } from '../../lib/validators';
import type { CartItem } from '../../types';
import { calculateSubtotal, calculateCartTotal } from '../../lib/utils';

interface PlaceOrderInput {
  formData: {
    customer_name: string;
    phone: string;
    address: string;
    fulfillment_type: 'delivery' | 'pickup';
    preferred_time: string;
    note: string;
  };
  items: CartItem[];
}

export async function placeOrder(input: PlaceOrderInput): Promise<{ success: boolean; orderId?: string; error?: string }> {
  // Validate form data
  const parsed = checkoutWithAddressSchema.safeParse(input.formData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || 'Invalid form data' };
  }

  // Validate items
  if (!input.items || input.items.length === 0) {
    return { success: false, error: 'Cart is empty' };
  }

  const totalAmount = calculateCartTotal(input.items);
  if (totalAmount <= 0) {
    return { success: false, error: 'Invalid cart total' };
  }

  const supabase = await createServerSupabaseClient();

  // Create order
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .insert({
      customer_name: parsed.data.customer_name,
      phone: parsed.data.phone,
      address: parsed.data.address || '',
      fulfillment_type: parsed.data.fulfillment_type,
      preferred_time: parsed.data.preferred_time || '',
      note: parsed.data.note || '',
      total_amount: totalAmount,
      status: 'pending',
    })
    .select('id')
    .single();

  if (orderError || !order) {
    console.error('Order creation failed:', orderError);
    return { success: false, error: 'Failed to place order. Please try again.' };
  }

  // Create order items
  const orderItems = input.items.map((item) => ({
    order_id: order.id,
    product_id: item.product_id,
    product_name_snapshot: item.name,
    unit_price: item.price,
    quantity: item.quantity,
    subtotal: calculateSubtotal(item.price, item.quantity),
  }));

  const { error: itemsError } = await supabase.from('order_items').insert(orderItems);

  if (itemsError) {
    console.error('Order items creation failed:', itemsError);
    return { success: false, error: 'Order was created but items failed to save. Please contact us.' };
  }

  return { success: true, orderId: order.id };
}
