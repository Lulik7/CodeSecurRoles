import express from "express";
import {bookController} from "../controllers/BookController.js";
import {bodyValidator} from "../middleware/bodyValidator.js";
import {bookJoiSchema, ReaderDtoJoiSchema} from "../utils/joiSchemas.js";

export const bookRouter = express.Router();

// Get all books - READER, ADMIN, LIBRARIAN, SUPERVISOR
bookRouter.get('/', bookController.getAllBooks);

// Add book - ADMIN, LIBRARIAN only
bookRouter.post('/', bodyValidator(bookJoiSchema), bookController.addBook);

// Delete book - ADMIN, LIBRARIAN only
bookRouter.delete('/', bookController.removeBook);

// Pick up a book - READER only
bookRouter.patch('/pick', bodyValidator(ReaderDtoJoiSchema), bookController.pickBook);

// Return a book - READER only
bookRouter.patch('/return', bookController.returnBook);

// Get books by author - READER, ADMIN, LIBRARIAN, SUPERVISOR
bookRouter.get('/author', bookController.getBookByAuthor);
