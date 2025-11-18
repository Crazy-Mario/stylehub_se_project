import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Cart from '@/lib/models/Cart'

export async function GET(request: NextRequest) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'UserId is required' }, { status: 400 })
    }

    let cart = await Cart.findOne({ userId })
    if (!cart) {
      cart = await Cart.create({ userId, items: [] })
    }

    return NextResponse.json(cart)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch cart' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    const body = await request.json()
    const { userId, items } = body

    if (!userId) {
      return NextResponse.json({ error: 'UserId is required' }, { status: 400 })
    }

    let cart = await Cart.findOne({ userId })
    if (cart) {
      cart.items = items
      await cart.save()
    } else {
      cart = await Cart.create({ userId, items })
    }

    return NextResponse.json(cart)
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to update cart' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json({ error: 'UserId is required' }, { status: 400 })
    }

    await Cart.findOneAndDelete({ userId })
    return NextResponse.json({ message: 'Cart cleared successfully' })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to clear cart' },
      { status: 500 }
    )
  }
}

