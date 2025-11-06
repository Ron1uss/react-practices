import { useState } from "react";
import useBooksContext from "../hooks/useBooksContext";
import { useTheme } from "../context/theme";

function BookCreate() {
    const [title, setTitle] = useState("");
    const { createBook } = useBooksContext();
    const { colors } = useTheme();
    
    const handleChange = (event) => {
        setTitle(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        createBook(title);
        setTitle("");
    };

    return (
        <div className="book-create" style={{ 
            background: colors.cardBackground,
            color: colors.cardText,
            padding: '15px',
            borderRadius: '8px',
            marginTop: '20px'
        }}>
            <h3>Добавить книгу</h3>
            <form onSubmit={handleSubmit}>
                <label>Название:</label>
                <input 
                    className="input" 
                    type="text" 
                    value={title} 
                    onChange={handleChange}
                    style={{
                        background: colors.background,
                        color: colors.text,
                        border: `1px solid ${colors.isDarkMode ? '#555' : '#ccc'}`
                    }}
                />
                <button className="button">Создать!</button>
            </form>
        </div>
    );
}

export default BookCreate;