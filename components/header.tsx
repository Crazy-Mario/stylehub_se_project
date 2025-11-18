'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ShoppingCart, Search, Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useCart } from '@/lib/cart-context'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const { totalItems } = useCart()

  return (
    <header className="sticky top-0 z-40 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Weblogo.png"
              alt="StyleHub Logo"
              width={200}
              height={50}
              priority
            />
          </Link>

          <div className="flex items-center gap-4">
            {/* User Menu */}

            {/* User Menu */}
            {user ? (
              <div className="hidden md:flex items-center gap-4">
                <Link href="/dashboard?tab=orders" className="text-sm font-medium text-foreground hover:bg-secondary px-3 py-2 rounded-lg transition">
                  My Orders
                </Link>
                <Link href="/dashboard?tab=account" className="text-sm font-medium text-foreground hover:bg-secondary px-3 py-2 rounded-lg transition">
                  Account Settings 
                </Link>

                {/* User Dropdown/Logout */}
                <span className="text-sm text-foreground">{user.name}</span>
                <button
                  onClick={logout}
                  className="p-2 hover:bg-secondary rounded-lg transition"
                  title="Logout"
                >
                  <LogOut size={20} className="text-foreground" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-sm font-medium"
              >
                Log In
              </Link>
            )}

            <Link href="/cart" className="p-2 hover:bg-secondary rounded-lg transition relative">
              <ShoppingCart size={20} className="text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X size={20} className="text-foreground" />
              ) : (
                <Menu size={20} className="text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
