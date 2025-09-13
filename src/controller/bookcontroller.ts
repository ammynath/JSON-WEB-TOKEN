import { Request, Response } from "express";
import { userModel } from "../model/userModel";
import { bookModel } from "../model/bookModel";


export const createBook = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { author, yearPublished, title, category } = req.body;

        const user = await userModel.findById(id);

        if (!user) {
            res.status(404).json({ error: "user not found" })
            return;
        }

        if (!user.isLogin) {
            res.status(401).json({ error: "User not loggedin" })
            return;
        }

        const book = new bookModel({
            title, yearPublished,
            seller: user._id,
            author, category
        });

        await book.save()

        await userModel.findByIdAndUpdate(user._id, { $push: { books: book._id } })

        res.status(201).json({ message: "Book created successfully", data: book })
    }
    catch (err: any) {
        res.status(500).json({ message: "Failed to create book", err })
    }
}


export const getAllBooks = 
  async (req: Request, res: Response): Promise<void> => {
    try {
      const books = await bookModel.find().populate("seller");
      res.status(200).json({message: "All books gotten successfully", data: books})
    } catch (err:any) {
      res.status(500).json({ message: "Failed to get books", err })
    }
}


export const getOneBook = 
  async (req: Request, res: Response): Promise<void> => {
    try {
        const aBook = await bookModel.findById(req.params.bookId);
        if (!aBook) {
            res.status(404).json({ message: "Book not found" });
            return;
        }
        res.status(200).json({ message: "Book retrieved successfully", data: aBook });
        return;
    } catch (err: any) {
        res.status(500).json({ message: "An error occurred trying to get book", error: err.message });
        return;
    }
}

export const updateBook = 
  async (req: Request, res: Response): Promise<void> => {
    try {
      const {title, yearPublished, author, category} = req.body
      const { bookId } = req.params;
      const book = await bookModel.findByIdAndUpdate(bookId,
        {title, yearPublished, category, author},
        {new: true},
      )

      if (!book) {
        res.status(404).json({message: "Book not found"})
        return;
      }
      res.status(200).json({message: "Book updated successfully", data: updateBook})
    } catch (err: any) {
      res.status(500).json({ message: "Failed to get books", err })
    }
}


export const deleteOneBook = 
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { bookId } = req.params;

      const deleteOne = await bookModel.findByIdAndDelete(bookId);
      if (!deleteOne) {
          res.status(404).json({message: "Book not found"})
          return;
      }
      res.status(200).json({message: "Book deleted successfully"})
    } catch (err: any) {
      res.status(500).json({ message: "Failed to get books", err })
    }
}

export const deleteAllBooks = 
  async (req: Request, res: Response): Promise<void> => {
    try {
      await userModel.deleteMany();
       res.status(200).json({message: "All books deleted successfully"})
    } catch (err: any) {
      res.status(500).json({ message: "Failed to get books", err })
    }
  }