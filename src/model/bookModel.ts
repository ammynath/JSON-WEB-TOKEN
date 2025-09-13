import mongoose, { Document } from "mongoose"

export interface IBook extends Document {
    author: string,
    title: string
    category: string,
    yearPublished: number,
    seller: mongoose.Schema.Types.ObjectId
}

const bookSchema = new mongoose.Schema<IBook>({
    author: { type: String, required: true },
    title: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    yearPublished: { type: Number, required: true, unique: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" }

})

export const bookModel = mongoose.model("Book", bookSchema)