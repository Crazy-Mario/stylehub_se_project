'use client'

import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Package, Settings } from 'lucide-react'

export default function QuickAccessButtons() {
  const { user } = useAuth()

  // Only show buttons if user is logged in
  if (!user) {
    return null
  }

  return (
    <section className="py-12 bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/dashboard?tab=orders"
            className="flex items-center gap-3 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium w-full sm:w-auto justify-center"
          >
            <Package size={20} />
            My Orders
          </Link>
          <Link
            href="/dashboard?tab=account"
            className="flex items-center gap-3 px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary/10 transition font-medium w-full sm:w-auto justify-center"
          >
            <Settings size={20} />
            Account Settings
          </Link>
        </div>
      </div>
    </section>
  )
}

