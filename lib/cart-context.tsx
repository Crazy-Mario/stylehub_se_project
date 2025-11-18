'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './auth-context'

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
  size?: string
  color?: string
}

interface CartContextType {
  items: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number, size?: string, color?: string) => void
  updateQuantity: (id: number, quantity: number, size?: string, color?: string) => void
  clearCart: () => void
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [isHydrated, setIsHydrated] = useState(false)
  const { user } = useAuth()

  // Load cart from MongoDB or localStorage on mount
  useEffect(() => {
    const loadCart = async () => {
      if (user?.id) {
        try {
          const response = await fetch(`/api/cart?userId=${user.id}`)
          if (response.ok) {
            const cartData = await response.json()
            setItems(cartData.items || [])
          }
        } catch (error) {
          console.error('Failed to load cart from database:', error)
          // Fallback to localStorage
          const storedCart = localStorage.getItem('cart')
          if (storedCart) {
            setItems(JSON.parse(storedCart))
          }
        }
      } else {
        // Fallback to localStorage if no user
        const storedCart = localStorage.getItem('cart')
        if (storedCart) {
          setItems(JSON.parse(storedCart))
        }
      }
      setIsHydrated(true)
    }

    loadCart()
  }, [user?.id])

  // Save cart to MongoDB or localStorage whenever it changes
  useEffect(() => {
    if (!isHydrated) return

    const saveCart = async () => {
      if (user?.id) {
        try {
          await fetch('/api/cart', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              userId: user.id,
              items,
            }),
          })
        } catch (error) {
          console.error('Failed to save cart to database:', error)
          // Fallback to localStorage
          localStorage.setItem('cart', JSON.stringify(items))
        }
      } else {
        // Fallback to localStorage if no user
        localStorage.setItem('cart', JSON.stringify(items))
      }
    }

    saveCart()
  }, [items, isHydrated, user?.id])

  const addToCart = (newItem: CartItem) => {
    setItems((prevItems) => {
      // Check if item with same id, size, and color already exists
      const existingItem = prevItems.find(
        (item) =>
          item.id === newItem.id &&
          item.size === newItem.size &&
          item.color === newItem.color
      )

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === newItem.id &&
          item.size === newItem.size &&
          item.color === newItem.color
            ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        )
      }

      return [...prevItems, newItem]
    })
  }

  const removeFromCart = (id: number, size?: string, color?: string) => {
    setItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(item.id === id && item.size === size && item.color === color)
      )
    )
  }

  const updateQuantity = (
    id: number,
    quantity: number,
    size?: string,
    color?: string
  ) => {
    if (quantity <= 0) {
      removeFromCart(id, size, color)
      return
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.size === size && item.color === color
          ? { ...item, quantity }
          : item
      )
    )
  }

  const clearCart = async () => {
    setItems([])
    if (user?.id) {
      try {
        await fetch(`/api/cart?userId=${user.id}`, {
          method: 'DELETE',
        })
      } catch (error) {
        console.error('Failed to clear cart in database:', error)
      }
    }
    localStorage.removeItem('cart')
  }

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
