import { useEffect } from "react";
import useBooksContext from "./hooks/useBooksContext";
import { useTheme } from "./context/theme";
import BookCreate from "./components/BookCreate";
import BookList from "./components/BookList";

function App() {
  const { fetchBooks } = useBooksContext();
  const { toggleTheme, colors, isDarkMode } = useTheme();
  
  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);
  
  return (
    <div className="app" style={{ 
        background: colors.background, 
        color: colors.text,
        minHeight: '100vh',
        padding: '20px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Список книг</h1>
        <button 
          className="button" 
          onClick={toggleTheme}
          style={{
            background: isDarkMode ? '#555' : '#007bff',
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {isDarkMode ? '☀️ Светлая тема' : '🌙 Тёмная тема'}
        </button>
      </div>
      
      <BookList />
      <BookCreate />
    </div>
  );
}

export default App;