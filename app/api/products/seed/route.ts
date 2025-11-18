import { NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import Product from '@/lib/models/Product'
import { ALL_PRODUCTS } from '@/lib/products'

export async function POST() {
  try {
    await dbConnect()

    // Clear existing products
    await Product.deleteMany({})

    // Insert products
    const products = await Product.insertMany(ALL_PRODUCTS)

    return NextResponse.json({
      message: `Seeded ${products.length} products successfully`,
      count: products.length,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to seed products' },
      { status: 500 }
    )
  }
}

