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
    
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    // In production, verify password hash here
    // For now, we'll just return the user if they exist

    return NextResponse.json({
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    })
  } catch (error: any) {
    console.error('Error in POST /api/users/login:', error)
    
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
      { error: error.message || 'Failed to login' },
      { status: 500 }
    )
  }
}

