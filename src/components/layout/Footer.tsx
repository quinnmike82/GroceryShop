import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-50 border-t border-slate-200 py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div>
          <span className="font-bold text-slate-900 text-xl mb-4 block">FreshMarket</span>
          <p className="text-slate-500 text-sm leading-relaxed mb-4">
            Your local choice for fresh produce and quality groceries delivered to your door.
          </p>
        </div>

        <div>
          <h5 className="font-bold text-slate-900 mb-4">Contact</h5>
          <ul className="space-y-3 text-slate-500 text-sm">
            <li>📞 1-800-FRESH-01</li>
            <li>🕐 Mon - Sun: 7 AM - 10 PM</li>
            <li>📍 123 Market St, Central Valley, CA 90210</li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-slate-900 mb-4">Links</h5>
          <ul className="space-y-3">
            <li><Link href="/shop" className="text-slate-500 hover:text-green-600 text-sm transition-colors">Shop</Link></li>
            <li><Link href="/contact" className="text-slate-500 hover:text-green-600 text-sm transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="text-slate-500 hover:text-green-600 text-sm transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-slate-900 mb-4">Shop Hours</h5>
          <div className="text-slate-500 text-sm space-y-2">
            <p>Monday - Friday: 7 AM - 10 PM</p>
            <p>Saturday: 8 AM - 9 PM</p>
            <p>Sunday: 9 AM - 8 PM</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
        <span className="text-slate-500">© 2024 FreshMarket. All produce locally sourced.</span>
        <div className="flex gap-6">
          <Link href="/contact" className="text-slate-500 hover:text-slate-900 transition-colors">Privacy</Link>
          <Link href="/contact" className="text-slate-500 hover:text-slate-900 transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
