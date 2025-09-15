"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAllBooks = exports.deleteOneBook = exports.updateBook = exports.getOneBook = exports.getAllBooks = exports.createBook = void 0;
const userModel_1 = require("../model/userModel");
const bookModel_1 = require("../model/bookModel");
const createBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { author, yearPublished, title, category } = req.body;
        const user = await userModel_1.userModel.findById(id);
        if (!user) {
            res.status(404).json({ error: "user not found" });
            return;
        }
        if (!user.isLogin) {
            res.status(401).json({ error: "User not loggedin" });
            return;
        }
        const book = new bookModel_1.bookModel({
            title, yearPublished,
            seller: user._id,
            author, category
        });
        await book.save();
        await userModel_1.userModel.findByIdAndUpdate(user._id, { $push: { books: book._id } });
        res.status(201).json({ message: "Book created successfully", data: book });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to create book", err });
    }
};
exports.createBook = createBook;
const getAllBooks = async (req, res) => {
    try {
        const books = await bookModel_1.bookModel.find().populate("seller");
        res.status(200).json({ message: "All books gotten successfully", data: books });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to get books", err });
    }
};
exports.getAllBooks = getAllBooks;
const getOneBook = async (req, res) => {
    try {
        const aBook = await bookModel_1.bookModel.findById(req.params.bookId);
        if (!aBook) {
            res.status(404).json({ message: "Book not found" });
            return;
        }
        res.status(200).json({ message: "Book retrieved successfully", data: aBook });
        return;
    }
    catch (err) {
        res.status(500).json({ message: "An error occurred trying to get book", error: err.message });
        return;
    }
};
exports.getOneBook = getOneBook;
const updateBook = async (req, res) => {
    try {
        const { title, yearPublished, author, category } = req.body;
        const { bookId } = req.params;
        const book = await bookModel_1.bookModel.findByIdAndUpdate(bookId, { title, yearPublished, category, author }, { new: true });
        if (!book) {
            res.status(404).json({ message: "Book not found" });
            return;
        }
        res.status(200).json({ message: "Book updated successfully", data: exports.updateBook });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to get books", err });
    }
};
exports.updateBook = updateBook;
const deleteOneBook = async (req, res) => {
    try {
        const { bookId } = req.params;
        const deleteOne = await bookModel_1.bookModel.findByIdAndDelete(bookId);
        if (!deleteOne) {
            res.status(404).json({ message: "Book not found" });
            return;
        }
        res.status(200).json({ message: "Book deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to get books", err });
    }
};
exports.deleteOneBook = deleteOneBook;
const deleteAllBooks = async (req, res) => {
    try {
        await userModel_1.userModel.deleteMany();
        res.status(200).json({ message: "All books deleted successfully" });
    }
    catch (err) {
        res.status(500).json({ message: "Failed to get books", err });
    }
};
exports.deleteAllBooks = deleteAllBooks;
//# sourceMappingURL=bookcontroller.js.map