import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Gradient Background */}
      <div className="gradient-cool text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* About */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="glass backdrop-blur-xl bg-white/20 p-3 rounded-2xl border border-white/30">
                  <span className="text-2xl">🔨</span>
                </div>
                <h3 className="text-xl">Hardware Store</h3>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Your trusted partner for quality tools and equipment. Professional-grade hardware for DIY enthusiasts and pros.
              </p>
              <div className="flex gap-3">
                <a href="#" className="glass backdrop-blur-xl bg-white/10 p-2.5 rounded-xl hover:bg-white/20 transition-all btn-hover-scale border border-white/20">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="glass backdrop-blur-xl bg-white/10 p-2.5 rounded-xl hover:bg-white/20 transition-all btn-hover-scale border border-white/20">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="glass backdrop-blur-xl bg-white/10 p-2.5 rounded-xl hover:bg-white/20 transition-all btn-hover-scale border border-white/20">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="glass backdrop-blur-xl bg-white/10 p-2.5 rounded-xl hover:bg-white/20 transition-all btn-hover-scale border border-white/20">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-lg mb-6">Customer Service</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Returns & Exchanges
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Shipping Information
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Warranty & Support
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    FAQs
                  </a>
                </li>
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    All Products
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Sale & Deals
                  </a>
                </li>
                <li>
                  <a href="#" className="text-white/80 hover:text-white transition-all hover:translate-x-1 inline-block">
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-lg mb-6">Stay Updated</h3>
              <p className="text-sm text-white/80 mb-4">
                Subscribe for exclusive offers and updates.
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-xl glass backdrop-blur-xl bg-white/10 border border-white/20 focus:outline-none focus:border-white/40 text-sm placeholder:text-white/50 text-white"
                />
                <button className="glass backdrop-blur-xl bg-white/90 text-gray-900 p-3 rounded-xl hover:bg-white transition-all btn-hover-scale border border-white/30">
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-6 space-y-2 text-sm text-white/80">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>support@hardwarestore.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
              <p>&copy; 2025 Hardware Store. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
