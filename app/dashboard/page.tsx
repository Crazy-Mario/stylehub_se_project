"use client";
export const dynamic = "force-dynamic";

import { useAuth } from '@/lib/auth-context'
import { useOrders } from '@/lib/orders-context'
import { useRouter, useSearchParams } from 'next/navigation'
import Header from '@/components/header'
import Footer from '@/components/footer'
import Link from 'next/link'
import { LogOut, Package, Heart, Settings } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function DashboardPage() {
  const { user, logout } = useAuth()
  const { orders } = useOrders()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState('orders')

  // Set active tab from URL parameter on mount
  useEffect(() => {
    const tab = searchParams.get('tab')
    if (tab === 'orders' || tab === 'account') {
      setActiveTab(tab)
    }
  }, [searchParams])

  if (!user) {
    router.push('/login')
    return null
  }

  const userOrders = orders.filter((order) => order.userId === user.id)

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Dashboard Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">
              Welcome, {user.name}!
            </h1>
            <p className="text-muted-foreground">
              Manage your account and view your orders
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Navigation */}
            <div className="hidden lg:block lg:col-span-1"></div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* My Orders Tab */}
              {activeTab === 'orders' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">My Orders</h2>
                    {userOrders.length > 0 && (
                      <span className="text-sm text-muted-foreground">
                        {userOrders.length} order{userOrders.length !== 1 ? 's' : ''}
                      </span>
                    )}
                  </div>

                  {userOrders.length === 0 ? (
                    <div className="bg-card border border-border rounded-xl p-12 text-center">
                      <Package size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        No orders yet
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        Start shopping to place your first order
                      </p>
                      <Link
                        href="/shop"
                        className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
                      >
                        Start Shopping
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {userOrders.map((order) => {
                        const statusColors = {
                          pending: 'bg-yellow-100 text-yellow-800',
                          processing: 'bg-blue-100 text-blue-800',
                          shipped: 'bg-purple-100 text-purple-800',
                          delivered: 'bg-green-100 text-green-800',
                        }

                        return (
                          <Link
                            key={order.id}
                            href={`/order/${order.id}`}
                            className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition block"
                          >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <h3 className="font-semibold text-foreground">
                                    Order {order.id}
                                  </h3>
                                  <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[order.status]}`}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                  </span>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                  })}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-lg font-semibold text-foreground">
                                  ${order.totalPrice.toFixed(2)}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  Est. {new Date(order.estimatedDelivery).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Account Settings Tab */}
              {activeTab === 'account' && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Account Settings</h2>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">Profile Information</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-muted-foreground mb-1">
                          Name
                        </label>
                        <input
                          type="text"
                          value={user.name}
                          disabled
                          className="w-full px-4 py-2 border border-border rounded-lg bg-secondary text-foreground"
                        />
                      </div>
                      <div>
                        <label className="block text-sm text-muted-foreground mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={user.email}
                          disabled
                          className="w-full px-4 py-2 border border-border rounded-lg bg-secondary text-foreground"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground pt-2">
                        Contact support to update your profile information
                      </p>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <h3 className="font-semibold text-foreground mb-4">Account Preferences</h3>
                    <div className="space-y-4">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 rounded"
                        />
                        <span className="text-foreground">
                          Receive email notifications about orders
                        </span>
                      </label>
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="w-4 h-4 rounded"
                        />
                        <span className="text-foreground">
                          Receive promotional offers and updates
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="bg-card border border-destructive/20 rounded-xl p-6">
                    <h3 className="font-semibold text-destructive mb-4">Danger Zone</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <button className="px-4 py-2 border border-destructive text-destructive rounded-lg hover:bg-destructive/10 transition font-medium">
                      Delete Account
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
