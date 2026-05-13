import mongoose, { Schema, type Document } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    price: number;
    category: string;
    description: string;
}

const ProductSchema = new Schema<IProduct>(
    {
        name: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

export const Product = mongoose.model<IProduct>('Product', ProductSchema);