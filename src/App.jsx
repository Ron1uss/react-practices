import { useState } from "react"
import BookCreate from "./components/BookCreate"
import BookList from "./components/BookList"
import BookSearch from "./components/BookSearch"

function App() {
  const [books, setBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const createBook = (title) => {
    const updatedBooks = [
      ...books, 
      { 
        id: Math.round(Math.random() * 9999), 
        title,
        likes: 0
      }
    ];
    setBooks(updatedBooks);
  };

  const editBookById = (id, newTitle) => {
    const updatedBooks = books.map((book) => {
      if (book.id === id) {
        return { ...book, title: newTitle };
      }
      return book;
    });
    setBooks(updatedBooks);
  };

  const deleteBookById = (id) => {
    const updatedBooks = books.filter((book) => {
      return book.id !== id;
    });
    setBooks(updatedBooks);
  };

  const handleLike = (id) => {
    const updatedBooks = books.map((book) => {
      if (book.id === id) {
        return { ...book, likes: book.likes + 1 };
      }
      return book;
    });
    setBooks(updatedBooks);
  };

  const clearLibrary = () => {
    setBooks([]);
  };

  // Функция для обработки поиска
  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  // Фильтрация книг по поисковому запросу (не меняем оригинальный массив)
  const filteredBooks = books.filter((book) => 
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Список книг</h1>
      
      <BookSearch onSearch={handleSearch} />
      
      <button className="button clear-button" onClick={clearLibrary}>
        Очистить библиотеку
      </button>
      
      <BookList 
        books={filteredBooks}  // Используем отфильтрованные книги
        onEdit={editBookById} 
        onDelete={deleteBookById}
        onLike={handleLike}
      />
      
      <BookCreate onCreate={createBook} />
    </div>
  );
}

export default App