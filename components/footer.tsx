import Link from 'next/link'
import { Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">StyleHub</h3>
            <p className="text-background/80">
              Your destination for trendy and quality clothing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-background/80">
              <li><Link href="/shop/mens" className="hover:text-background transition">Mens</Link></li>
              <li><Link href="/shop/womens" className="hover:text-background transition">Womens</Link></li>
              <li><Link href="/shop/accessories" className="hover:text-background transition">Accessories</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-background/80">
              <li><Link href="/about" className="hover:text-background transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-background transition">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-background transition">Blog</Link></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-background/80 transition">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="hover:text-background/80 transition">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="hover:text-background/80 transition">
                <Twitter size={20} />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center text-background/60 text-sm">
          <p>&copy; 2025 StyleHub. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-background transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-background transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
