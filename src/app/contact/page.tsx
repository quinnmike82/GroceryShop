export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">About FreshMarket</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Our Story */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold mb-4">Our Story</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            FreshMarket started as a small family-run grocery store with a simple mission:
            bring the freshest, highest-quality produce to our neighbors at fair prices.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Today, we continue that mission with the convenience of online ordering.
            Every item is hand-selected by our experienced team, and we source from
            local farms whenever possible.
          </p>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold mb-4">Contact Us</h2>
          <div className="space-y-4 text-slate-600">
            <div className="flex items-start gap-3">
              <span className="text-xl">📍</span>
              <div>
                <p className="font-semibold text-slate-900">Address</p>
                <p>123 Market Street</p>
                <p>Central Valley, CA 90210</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xl">📞</span>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p>1-800-FRESH-01</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xl">✉️</span>
              <div>
                <p className="font-semibold text-slate-900">Email</p>
                <p>hello@freshmarket.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Opening Hours */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mt-8">
        <h2 className="text-xl font-bold mb-4">Opening Hours</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-600">Monday - Friday</span>
              <span className="font-semibold">7:00 AM - 10:00 PM</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100">
              <span className="text-slate-600">Saturday</span>
              <span className="font-semibold">8:00 AM - 9:00 PM</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-600">Sunday</span>
              <span className="font-semibold">9:00 AM - 8:00 PM</span>
            </div>
          </div>
          <div className="bg-green-50 rounded-xl p-6">
            <h3 className="font-bold text-green-800 mb-2">🚚 Delivery Hours</h3>
            <p className="text-sm text-green-700">
              Same-day delivery available for orders placed before 2:00 PM.
              Delivery window: 10:00 AM to 8:00 PM.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 mt-8">
        <h2 className="text-xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 mb-2">How does ordering work?</h3>
            <p className="text-slate-600 text-sm">
              Browse our products, add them to your cart, and checkout. We&apos;ll review your order and contact you to confirm. Payment is made on delivery or pickup.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">How much does delivery cost?</h3>
            <p className="text-slate-600 text-sm">
              Delivery is free for orders over $30. For smaller orders, a flat $5 delivery fee applies within our delivery zone.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Can I pick up my order?</h3>
            <p className="text-slate-600 text-sm">
              Yes! Select &quot;Pickup&quot; during checkout and we&apos;ll have your order ready at our store.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">What if a product is out of stock?</h3>
            <p className="text-slate-600 text-sm">
              We&apos;ll contact you before confirming your order to suggest alternatives for any out-of-stock items.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">What payment methods do you accept?</h3>
            <p className="text-slate-600 text-sm">
              We accept cash and card payments on delivery or pickup. Online payment will be available soon.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 mb-2">Is your shop LGBTQ+ friendly?</h3>
            <p className="text-slate-600 text-sm">
              Yes. Our shop welcomes everyone and is committed to treating all customers with respect, fairness, and kindness. We aim to provide a safe, inclusive, and comfortable shopping experience for all.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
