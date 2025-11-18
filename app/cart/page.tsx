'use client'

import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { useCart } from '@/lib/cart-context'
import { Trash2, ArrowLeft } from 'lucide-react'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="mb-8">
            <Link href="/shop" className="flex items-center gap-2 text-primary hover:text-primary/80 transition mb-4">
              <ArrowLeft size={20} />
              Continue Shopping
            </Link>
            <h1 className="text-4xl font-bold text-foreground">
              Shopping Cart
            </h1>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Your cart is empty
              </h2>
              <p className="text-muted-foreground mb-8">
                Start shopping to add items to your cart
              </p>
              <Link
                href="/shop"
                className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                  <div className="divide-y divide-border">
                    {items.map((item) => (
                      <div key={`${item.id}-${item.size}-${item.color}`} className="p-6">
                        <div className="flex gap-4">
                          {/* Product Image */}
                          <Link href={`/product/${item.id}`} className="shrink-0">
                            <Image
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              width={100}
                              height={100}
                              className="rounded-lg object-cover"
                            />
                          </Link>

                          {/* Product Details */}
                          <div className="flex-1">
                            <Link href={`/product/${item.id}`}>
                              <h3 className="font-semibold text-foreground hover:text-primary transition mb-2">
                                {item.name}
                              </h3>
                            </Link>

                            <div className="text-sm text-muted-foreground mb-3">
                              {item.color && <p>Color: {item.color}</p>}
                              {item.size && <p>Size: {item.size}</p>}
                            </div>

                            <p className="text-lg font-semibold text-foreground mb-3">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-3 mb-3">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1, item.size, item.color)}
                                className="px-3 py-1 border border-border rounded hover:bg-secondary transition"
                              >
                                −
                              </button>
                              <span className="text-foreground font-medium w-8 text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1, item.size, item.color)}
                                className="px-3 py-1 border border-border rounded hover:bg-secondary transition"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => removeFromCart(item.id, item.size, item.color)}
                            className="text-destructive hover:bg-destructive/10 p-2 rounded transition"
                            title="Remove from cart"
                          >
                            <Trash2 size={20} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border border-border rounded-xl p-6 sticky top-24">
                  <h2 className="text-xl font-semibold text-foreground mb-6">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-foreground">
                      <span>Subtotal</span>
                      <span>${totalPrice.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Shipping</span>
                      <span>${(totalPrice > 100 ? 0 : 10).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-foreground">
                      <span>Tax</span>
                      <span>${(totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="border-t border-border pt-4 flex justify-between text-lg font-semibold text-foreground">
                      <span>Total</span>
                      <span>${(totalPrice + (totalPrice > 100 ? 0 : 10) + totalPrice * 0.1).toFixed(2)}</span>
                    </div>
                  </div>

                  {totalPrice > 100 && (
                    <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg mb-6 text-sm text-primary">
                      Free shipping on this order!
                    </div>
                  )}

                  <Link
                    href="/checkout"
                    className="block w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-center mb-3"
                  >
                    Proceed to Checkout
                  </Link>

                  <button
                    onClick={clearCart}
                    className="w-full px-4 py-3 border border-border text-foreground rounded-lg hover:bg-secondary transition font-medium"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
