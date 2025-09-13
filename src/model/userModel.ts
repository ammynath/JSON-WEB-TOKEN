import mongoose, { Document } from "mongoose"

export interface IUser extends Document {
    name: string,
    email: string,
    password: string,
    phoneNo: string,
    books: mongoose.Types.ObjectId[],
    isLogin: boolean,
    role: string;
}

const userSchema = new mongoose.Schema<IUser>({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phoneNo: { type: String, required: true, unique: true },
    books: [{ type: mongoose.Types.ObjectId, ref: "Book" }],
    isLogin: { type: Boolean, default: false },
    role: { type: String, default: 'User' }
},
    { timestamps: true }
)

export const userModel = mongoose.model("User", userSchema)