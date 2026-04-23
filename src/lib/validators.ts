import { z } from 'zod';

export const checkoutSchema = z.object({
  customer_name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  phone: z
    .string()
    .min(7, 'Phone number is too short')
    .max(20, 'Phone number is too long')
    .regex(/^[+]?[\d\s()-]+$/, 'Invalid phone number format'),
  address: z
    .string()
    .max(500, 'Address is too long')
    .optional()
    .default(''),
  fulfillment_type: z.enum(['delivery', 'pickup']),
  preferred_time: z
    .string()
    .max(100)
    .optional()
    .default(''),
  note: z
    .string()
    .max(500, 'Note is too long')
    .optional()
    .default(''),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const checkoutWithAddressSchema = checkoutSchema.refine(
  (data) => {
    if (data.fulfillment_type === 'delivery') {
      return data.address && data.address.trim().length >= 5;
    }
    return true;
  },
  {
    message: 'Delivery address is required (at least 5 characters)',
    path: ['address'],
  }
);

export const productSchema = z.object({
  name: z.string().min(2, 'Name is required').max(200),
  slug: z.string().min(2, 'Slug is required').max(200).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase with hyphens only'),
  description: z.string().max(2000).optional().default(''),
  category: z.string().min(1, 'Category is required'),
  price: z.coerce.number().min(0, 'Price must be positive'),
  unit_label: z.string().min(1, 'Unit label is required').max(50),
  stock_quantity: z.coerce.number().int().min(0, 'Stock must be non-negative'),
  in_stock: z.coerce.boolean(),
  image_url: z.string().url('Must be a valid URL').or(z.literal('')).optional().default(''),
  origin: z.string().max(200).optional().default(''),
  storage_info: z.string().max(500).optional().default(''),
  is_featured: z.coerce.boolean().optional().default(false),
});

export type ProductInput = z.infer<typeof productSchema>;

export const orderStatusSchema = z.object({
  status: z.enum(['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled']),
});
