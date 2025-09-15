import mongoose, { Document } from "mongoose";
export interface IBook extends Document {
    author: string;
    title: string;
    category: string;
    yearPublished: number;
    seller: mongoose.Schema.Types.ObjectId;
}
export declare const bookModel: mongoose.Model<IBook, {}, {}, {}, mongoose.Document<unknown, {}, IBook, {}, mongoose.DefaultSchemaOptions> & IBook & Required<{
    _id: unknown;
}> & {
    __v: number;
}, mongoose.Schema<IBook, mongoose.Model<IBook, any, any, any, mongoose.Document<unknown, any, IBook, any, {}> & IBook & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IBook, mongoose.Document<unknown, {}, mongoose.FlatRecord<IBook>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<IBook> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>>;
//# sourceMappingURL=bookModel.d.ts.map