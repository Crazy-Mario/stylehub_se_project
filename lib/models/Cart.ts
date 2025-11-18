import mongoose, { Schema, Document } from 'mongoose'

export interface ICartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
  size?: string
  color?: string
}

export interface ICart extends Document {
  userId: string
  items: ICartItem[]
  updatedAt: Date
}

const CartItemSchema = new Schema<ICartItem>(
  {
    id: { type: Number, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String, required: true },
    size: { type: String },
    color: { type: String },
  },
  { _id: false }
)

const CartSchema = new Schema<ICart>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    items: {
      type: [CartItemSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

export default mongoose.models.Cart || mongoose.model<ICart>('Cart', CartSchema)

