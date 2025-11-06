import { createContext, useState, useCallback } from "react";
import axios from "axios";

const BooksContext = createContext();

function Provider({ children }) {
    const [books, setBooks] = useState([]);

    const fetchBooks = useCallback(async () => {
        const response = await axios.get("http://localhost:3007/books");
        setBooks(response.data);
    }, []);

    const createBook = async (title) => {
    const response = await axios.post('http://localhost:3007/books', {title});
    const updatedBooks = [...books, response.data];
    setBooks(updatedBooks);
}

    const editBookById = async (id, newTitle) => {
    const response = await axios.put(`http://localhost:3007/books/${id}`, {title: newTitle});
    const updatedBooks = books.map((book) => {
        if (book.id === id) {
            return { ...book, ...response.data };
        }
        return book;
    });

    setBooks(updatedBooks);
  };

    const deleteBookById = async (id) => {
    await axios.delete(`http://localhost:3007/books/${id}`);
    const updatedBooks = books.filter((book) => {return book.id !== id;});
    setBooks(updatedBooks);
  };

  const booksData = {
    books, fetchBooks, editBookById, deleteBookById, createBook,
  };
  return (
    <BooksContext value={booksData}>
        {children}
    </BooksContext>
  )
}

export { Provider };
export default BooksContext;