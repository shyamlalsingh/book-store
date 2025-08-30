import Book from "../models/bookModel.js";

export const getBook = async (req, res) => {
  try {
    const book = await Book.find();

    res.status(200).json({
      message: "Book fetched successfully",
      book,
    });
  } catch (error) {
    console.log(error);
    res.stauts(500).json(error);
  }
};
