import { useState } from "react";
import BookEdit from "./BookEdit";
import useBooksContext from "../hooks/useBooksContext";
import { useTheme } from "../context/theme";

function BookShow({ book }) {
    const [showEdit, setShowEdit] = useState(false);
    const { deleteBookById } = useBooksContext();
    const { colors } = useTheme();

    const handleDeleteClick = () => {
        deleteBookById(book.id);
    };

    const toggleEditMode = () => {
        setShowEdit(!showEdit);
    };

    let content = <h3 style={{ color: colors.cardText }}>{book.title}</h3>;
    if (showEdit) {
        content = <BookEdit book={book} onSubmit={toggleEditMode} />;
    }

    return (
        <div className="book-show" style={{ 
            background: colors.cardBackground,
            color: colors.cardText,
            padding: '15px',
            borderRadius: '8px',
            margin: '10px 0',
            border: `1px solid ${colors.isDarkMode ? '#444' : '#ddd'}`
        }}>
            <img src="https://placehold.co/300x200" alt="books"/>
            <div>{content}</div>
            <div className="actions" style={{ marginTop: '10px' }}>
                <button className="edit" onClick={toggleEditMode}>
                    Редактировать
                </button>
                <button className="delete" onClick={handleDeleteClick}>
                    Удалить
                </button>
            </div>
        </div>
    );
}

export default BookShow;