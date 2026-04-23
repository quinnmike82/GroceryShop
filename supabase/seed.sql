-- FreshMarket Seed Data
-- Run this AFTER the schema migration

INSERT INTO products (name, slug, description, category, price, unit_label, stock_quantity, in_stock, image_url, origin, storage_info, is_featured) VALUES
  ('Honeycrisp Apples', 'honeycrisp-apples', 'Sweet and crunchy Honeycrisp apples, perfect for snacking or baking. Grown without synthetic pesticides.', 'Fruits', 4.99, 'per kg', 50, true, 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=400&fit=crop', 'Washington, USA', 'Store in refrigerator for best freshness', true),

  ('Organic Bananas', 'organic-bananas', 'Sweet, tree-ripened organic bananas sourced from sustainable family farms. Perfect for smoothies or snacking.', 'Fruits', 1.50, 'per kg', 80, true, 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop', 'Ecuador', 'Store at room temperature', true),

  ('Whole Milk 2%', 'whole-milk-2pct', 'Fresh local whole milk from grass-fed cows. Creamy and nutritious with no added hormones.', 'Dairy', 3.45, 'per bottle', 30, true, 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop', 'Local Farm', 'Keep refrigerated at 4°C or below', true),

  ('Brown Eggs (12ct)', 'brown-eggs-12ct', 'Free-range large brown eggs from pasture-raised hens. Rich yolks and strong shells.', 'Dairy', 5.49, 'per tray', 25, true, 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop', 'Local Farm', 'Keep refrigerated', false),

  ('White Bread Loaf', 'white-bread-loaf', 'Soft and fluffy white bread, freshly baked daily. Perfect for sandwiches and toast.', 'Snacks', 2.99, 'per loaf', 40, true, 'https://images.unsplash.com/photo-1549931319-a545753467c8?w=400&h=400&fit=crop', 'Local Bakery', 'Store in cool dry place, consume within 3 days', false),

  ('Chicken Breast', 'chicken-breast', 'Premium antibiotic-free chicken breast. Lean, tender, and versatile for any recipe.', 'Dairy', 12.99, 'per kg', 20, true, 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=400&fit=crop', 'Local Farm', 'Keep frozen or refrigerated, cook within 2 days', true),

  ('Mineral Water (6 pack)', 'mineral-water-6pack', 'Premium natural mineral water sourced from mountain springs. Refreshing and pure.', 'Drinks', 4.50, 'per pack', 60, true, 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=400&fit=crop', 'Mountain Springs', 'Store in cool place away from sunlight', false),

  ('Potato Chips Original', 'potato-chips-original', 'Crispy golden potato chips with just the right amount of sea salt. A classic snack.', 'Snacks', 3.25, 'per pack', 45, true, 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=400&fit=crop', 'USA', 'Store in cool dry place', false),

  ('Fresh Tomatoes', 'fresh-tomatoes', 'Vine-ripened red tomatoes bursting with flavor. Great for salads, sauces, and cooking.', 'Vegetables', 3.99, 'per kg', 35, true, 'https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=400&fit=crop', 'Local Farm', 'Store at room temperature, refrigerate when ripe', true),

  ('Baby Spinach', 'baby-spinach', 'Tender young spinach leaves, triple-washed and ready to eat. Packed with nutrients.', 'Vegetables', 3.50, 'per pack', 28, true, 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop', 'California, USA', 'Keep refrigerated, use within 5 days', false),

  ('California Strawberries', 'california-strawberries', 'Plump, juicy strawberries at peak ripeness. Sweet flavor with a beautiful deep red color.', 'Fruits', 3.99, 'per pack', 15, true, 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop', 'California, USA', 'Keep refrigerated, consume within 3 days', true),

  ('Hass Avocados (2 pack)', 'hass-avocados-2pack', 'Perfectly ripe Hass avocados with rich, creamy flesh. Ideal for guacamole, toast, or salads.', 'Fruits', 2.50, 'per pack', 22, true, 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop', 'Mexico', 'Store at room temperature until ripe, then refrigerate', false),

  ('Organic Russet Potatoes', 'organic-russet-potatoes', 'Earthy, versatile russet potatoes perfect for baking, mashing, or frying. Organically grown.', 'Vegetables', 4.99, 'per 2.5kg bag', 40, true, 'https://images.unsplash.com/photo-1518977676601-b53f82ber30?w=400&h=400&fit=crop', 'Idaho, USA', 'Store in cool dark place', false),

  ('Fresh Orange Juice', 'fresh-orange-juice', 'Freshly squeezed orange juice with no added sugar or preservatives. Pure vitamin C goodness.', 'Drinks', 5.99, 'per bottle', 18, true, 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop', 'Florida, USA', 'Keep refrigerated, consume within 5 days', false),

  ('Sourdough Loaf', 'sourdough-loaf', 'Artisan sourdough bread with a crispy golden crust and soft, tangy interior. Freshly baked.', 'Snacks', 5.50, 'per loaf', 0, false, 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400&h=400&fit=crop', 'Local Bakery', 'Store at room temperature, consume within 3 days', false),

  ('Cleaning Spray Multi-Purpose', 'cleaning-spray', 'Eco-friendly multi-purpose cleaning spray. Safe for all surfaces and family-friendly formula.', 'Household', 4.25, 'per bottle', 35, true, 'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=400&fit=crop', 'USA', 'Store away from children', false);
