'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { useOrders, Order } from '@/lib/orders-context'
import { Package, Truck, Home, CheckCircle2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function OrderPage() {
  const params = useParams()
  const orderId = params.id as string
  const { orders, getOrderById } = useOrders()
  const [order, setOrder] = useState<Order | undefined>(undefined)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      // First check if order is in the loaded orders array
      const foundOrder = orders.find((o) => o.id === orderId)
      if (foundOrder) {
        setOrder(foundOrder)
        setIsLoading(false)
        return
      }

      // If not found, try to fetch it
      try {
        const fetchedOrder = await getOrderById(orderId)
        if (fetchedOrder) {
          setOrder(fetchedOrder)
        }
      } catch (error) {
        console.error('Failed to fetch order:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchOrder()
  }, [orderId, orders, getOrderById])

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Loading order...</h1>
            <p className="text-muted-foreground">Please wait</p>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Order not found</h1>
            <p className="text-muted-foreground mb-6">We couldn't find this order</p>
            <Link
              href="/dashboard"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
            >
              View Your Orders
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const statusSteps = [
    { status: 'pending', label: 'Order Placed', icon: CheckCircle2 },
    { status: 'processing', label: 'Processing', icon: Package },
    { status: 'shipped', label: 'Shipped', icon: Truck },
    { status: 'delivered', label: 'Delivered', icon: Home },
  ]

  const currentStepIndex = statusSteps.findIndex((s) => s.status === order.status)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Success Banner */}
          <div className="mb-8 p-6 bg-primary/10 border border-primary/20 rounded-xl">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Order ID: <span className="font-semibold text-foreground">{order.id}</span>
            </p>
          </div>

          {/* Order Status Timeline */}
          <div className="mb-12 bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-8">Order Status</h2>

            <div className="flex items-center justify-between">
              {statusSteps.map((step, index) => {
                const Icon = step.icon
                const isCompleted = index <= currentStepIndex
                const isCurrent = index === currentStepIndex

                return (
                  <div key={step.status} className="flex flex-col items-center flex-1">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 transition ${
                        isCompleted
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary text-muted-foreground'
                      }`}
                    >
                      <Icon size={24} />
                    </div>
                    <p
                      className={`text-sm font-medium text-center ${
                        isCurrent ? 'text-primary' : isCompleted ? 'text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {step.label}
                    </p>

                    {index < statusSteps.length - 1 && (
                      <div
                        className={`flex-1 h-1 mx-2 mt-4 ${
                          isCompleted ? 'bg-primary' : 'bg-secondary'
                        }`}
                      />
                    )}
                  </div>
                )
              })}
            </div>

            {order.estimatedDelivery && (
              <p className="text-center text-sm text-muted-foreground mt-6">
                Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
              </p>
            )}
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Shipping Address */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Shipping Address</h3>
              {order.shippingAddress ? (
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                  <p>{order.shippingAddress.country}</p>
                  <p className="pt-2 text-foreground">{order.shippingAddress.email}</p>
                </div>
              ) : (
                <div className="text-sm text-muted-foreground">
                  <p>Shipping address not available</p>
                </div>
              )}
            </div>

            {/* Order Total */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Order Total</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${(order.subtotal ?? 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">${(order.shippingCost ?? 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">${(order.tax ?? 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border font-semibold">
                  <span>Total</span>
                  <span>${(order.totalPrice ?? 0).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-6">Order Items</h3>
            {order.items && order.items.length > 0 ? (
              <div className="divide-y divide-border">
                {order.items.map((item) => (
                  <div key={`${item.id}-${item.size}-${item.color}`} className="py-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.color && `${item.color} - `}
                        {item.size && `Size ${item.size}`}
                      </p>
                      <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium text-foreground">
                      ${((item.price ?? 0) * (item.quantity ?? 0)).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                <p>No items found in this order</p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Link
              href="/dashboard"
              className="flex-1 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-center"
            >
              View All Orders
            </Link>
            <Link
              href="/shop"
              className="flex-1 px-6 py-3 border border-border text-foreground rounded-lg hover:bg-secondary transition font-medium text-center"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
