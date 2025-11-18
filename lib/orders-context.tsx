'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { CartItem } from './cart-context'
import { useAuth } from './auth-context'

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalPrice: number
  shippingCost: number
  tax: number
  subtotal: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered'
  shippingAddress: {
    firstName: string
    lastName: string
    email: string
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  createdAt: string
  estimatedDelivery: string
}

interface OrdersContextType {
  orders: Order[]
  addOrder: (order: Order) => void
  getOrderById: (id: string) => Order | undefined
  updateOrderStatus: (id: string, status: Order['status']) => void
}

const OrdersContext = createContext<OrdersContextType | undefined>(undefined)

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [isHydrated, setIsHydrated] = useState(false)
  const { user } = useAuth()

  // Load orders from MongoDB or localStorage on mount
  useEffect(() => {
    const loadOrders = async () => {
      if (user?.id) {
        try {
          const response = await fetch(`/api/orders?userId=${user.id}`)
          if (response.ok) {
            const ordersData = await response.json()
            // Transform MongoDB orders to match Order interface
            const transformedOrders = ordersData.map((order: any) => ({
              id: order._id || order.id,
              userId: order.userId,
              items: order.items,
              totalPrice: order.totalPrice,
              shippingCost: order.shippingCost,
              tax: order.tax,
              subtotal: order.subtotal,
              status: order.status,
              shippingAddress: order.shippingAddress,
              createdAt: order.createdAt || new Date().toISOString(),
              estimatedDelivery: order.estimatedDelivery,
            }))
            setOrders(transformedOrders)
          }
        } catch (error) {
          console.error('Failed to load orders from database:', error)
          // Fallback to localStorage
          const storedOrders = localStorage.getItem('orders')
          if (storedOrders) {
            setOrders(JSON.parse(storedOrders))
          }
        }
      } else {
        // Fallback to localStorage if no user
        const storedOrders = localStorage.getItem('orders')
        if (storedOrders) {
          setOrders(JSON.parse(storedOrders))
        }
      }
      setIsHydrated(true)
    }

    loadOrders()
  }, [user?.id])

  const addOrder = async (newOrder: Order) => {
    // Save to MongoDB first
    if (user?.id) {
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newOrder),
        })

        if (response.ok) {
          const savedOrder = await response.json()
          // Use the saved order with MongoDB _id
          const orderWithId = {
            ...newOrder,
            id: savedOrder._id || savedOrder.id || newOrder.id,
          }
          setOrders((prevOrders) => [orderWithId, ...prevOrders])
          return
        }
      } catch (error) {
        console.error('Failed to save order to database:', error)
      }
    }

    // Fallback: add to local state and localStorage
    setOrders((prevOrders) => [newOrder, ...prevOrders])
    const updatedOrders = [newOrder, ...orders]
    localStorage.setItem('orders', JSON.stringify(updatedOrders))
  }

  const getOrderById = async (id: string) => {
    // First check local state
    let order = orders.find((order) => order.id === id)

    // If not found, check localStorage
    if (!order) {
      try {
        const storedOrders = localStorage.getItem('orders')
        if (storedOrders) {
          const parsedOrders = JSON.parse(storedOrders)
          order = parsedOrders.find((o: Order) => o.id === id)
        }
      } catch (error) {
        console.error('Failed to read orders from localStorage:', error)
      }
    }

    // If still not found and user is logged in, try fetching from database
    if (!order && user?.id) {
      try {
        const response = await fetch(`/api/orders?id=${id}`)
        if (response.ok) {
          const orderData = await response.json()
          order = {
            id: orderData._id || orderData.id,
            userId: orderData.userId,
            items: orderData.items,
            totalPrice: orderData.totalPrice,
            shippingCost: orderData.shippingCost,
            tax: orderData.tax,
            subtotal: orderData.subtotal,
            status: orderData.status,
            shippingAddress: orderData.shippingAddress,
            createdAt: orderData.createdAt || new Date().toISOString(),
            estimatedDelivery: orderData.estimatedDelivery,
          }
        }
      } catch (error) {
        console.error('Failed to fetch order from database:', error)
      }
    }

    return order
  }

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    )

    // Update in MongoDB
    if (user?.id) {
      try {
        await fetch('/api/orders', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ id, status }),
        })
      } catch (error) {
        console.error('Failed to update order status in database:', error)
      }
    }
  }

  return (
    <OrdersContext.Provider value={{ orders, addOrder, getOrderById, updateOrderStatus }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (context === undefined) {
    throw new Error('useOrders must be used within an OrdersProvider')
  }
  return context
}
