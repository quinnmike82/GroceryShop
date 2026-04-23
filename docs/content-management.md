# Content Management Guide

This guide explains how to manage your shop's products and orders.

## Managing Products

### Adding a New Product

1. Go to `/admin/login` and sign in
2. Click **Manage Products** or go to `/admin/products`
3. Click **+ Add Product**
4. Fill in the form:
   - **Product Name**: The display name (e.g., "Organic Bananas")
   - **Slug**: Auto-generated URL-friendly name (e.g., "organic-bananas")
   - **Description**: A short description for the product page
   - **Category**: Choose from Vegetables, Fruits, Dairy, Snacks, Drinks, Household
   - **Price**: The selling price in dollars
   - **Unit Label**: How the product is sold (e.g., "per kg", "per pack", "per bottle")
   - **Stock Quantity**: How many you have in stock
   - **In Stock**: Check this if the product is available
   - **Featured**: Check this to show on the home page
   - **Image URL**: A link to a product photo
   - **Origin**: Where the product comes from
   - **Storage Info**: How to store the product
5. Click **Create Product**

### Editing a Product

1. Go to the products list at `/admin/products`
2. Click **Edit** next to the product
3. Update the fields you want to change
4. Click **Update Product**

### Deleting a Product

1. Go to the products list
2. Click **Delete** next to the product
3. Confirm the deletion

**Note**: Deleting a product does not affect past orders — order items keep a snapshot of the product name and price.

### Product Images

For v1, product images are stored as URLs. You can:

1. **Use free stock photos** from [Unsplash](https://unsplash.com) — search for the product, right-click the image, and copy the image URL
2. **Upload to a free image host** like [Imgur](https://imgur.com) or [imgBB](https://imgbb.com)
3. **Use Supabase Storage** (advanced) — upload images to your Supabase project's storage bucket

Recommended image size: at least 400×400 pixels, square format works best.

## Managing Orders

### Viewing Orders

1. Go to `/admin/orders`
2. You'll see all orders sorted by newest first
3. Each order shows: customer name, type (delivery/pickup), total, status, date

### Viewing Order Details

1. Click **View** on any order
2. You'll see:
   - Customer information (name, phone, address)
   - Order items with quantities and prices
   - Delivery/pickup preferences
   - Any notes from the customer

### Updating Order Status

1. Open an order's detail page
2. Use the **Update Status** dropdown
3. Choose the new status:
   - **Pending**: Order just placed, waiting for review
   - **Confirmed**: You've reviewed and accepted the order
   - **Preparing**: Order is being packed
   - **Ready**: Ready for delivery or pickup
   - **Delivered**: Order has been delivered/picked up
   - **Cancelled**: Order was cancelled
4. Click **Update**

### Recommended Workflow

1. Customer places order → status is **Pending**
2. You review the order and call/message the customer → set to **Confirmed**
3. You start preparing the order → set to **Preparing**
4. Order is packed and ready → set to **Ready**
5. Order is delivered or customer picks up → set to **Delivered**

## Tips

- **Check orders regularly** — especially pending ones
- **Keep stock updated** — mark products as out of stock when needed
- **Use featured products** to highlight seasonal or popular items on the home page
- **Add descriptions** to help customers understand what they're buying
