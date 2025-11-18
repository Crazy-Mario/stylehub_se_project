import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import User from '@/lib/models/User'

export async function POST(request: NextRequest) {
  try {
    // Check if MongoDB URI is configured
    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        { error: 'MongoDB connection string is not configured. Please set MONGODB_URI in .env.local' },
        { status: 500 }
      )
    }

    await dbConnect()
    
    let body
    try {
      body = await request.json()
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      )
    }
    
    const { email, name, password } = body

    if (!email || !name || !password) {
      return NextResponse.json(
        { error: 'Email, name, and password are required' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      )
    }

    const user = await User.create({
      email: email.toLowerCase(),
      name,
      password, // In production, hash this password
    })

    return NextResponse.json(
      {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error in POST /api/users:', error)
    
    // Handle MongoDB connection errors
    if (
      error.name === 'MongoServerError' || 
      error.name === 'MongooseError' ||
      error.name === 'MongoNetworkError' ||
      error.message?.includes('Mongo') ||
      error.message?.includes('connect')
    ) {
      return NextResponse.json(
        { error: 'Database connection failed. Please check your MongoDB connection string and ensure MongoDB is running.' },
        { status: 500 }
      )
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { error: error.message || 'Validation failed' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Failed to create user' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check if MongoDB URI is configured
    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        { error: 'MongoDB connection string is not configured. Please set MONGODB_URI in .env.local' },
        { status: 500 }
      )
    }

    await dbConnect()
    const { searchParams } = new URL(request.url)
    const email = searchParams.get('email')

    if (email) {
      const user = await User.findOne({ email: email.toLowerCase() })
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
      }
      return NextResponse.json({
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      })
    }

    const users = await User.find({}).select('-password')
    return NextResponse.json(users)
  } catch (error: any) {
    console.error('Error in GET /api/users:', error)
    
    // Handle MongoDB connection errors
    if (error.name === 'MongoServerError' || error.message?.includes('Mongo')) {
      return NextResponse.json(
        { error: 'Database connection failed. Please check your MongoDB connection string.' },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

