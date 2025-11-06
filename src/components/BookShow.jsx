import { useState } from 'react';
import BookEdit from "./BookEdit";

function BookShow({ book, onDelete, onEdit, onLike }) {
    const [showEdit, setShowEdit] = useState(false);

    // 24 уникальных градиента для обложек
    const coverGradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #a3bded 0%, #6991c7 100%)',
        'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)',
        'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
        'linear-gradient(135deg, #fdcbf1 0%, #e6dee9 100%)',
        'linear-gradient(135deg, #cd9cf2 0%, #f6f3ff 100%)',
        'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)',
        'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
        'linear-gradient(135deg, #a6c0fe 0%, #f68084 100%)',
        'linear-gradient(135deg, #fccb90 0%, #d57eeb 100%)',
        'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)',
        'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
        'linear-gradient(135deg, #ebc0fd 0%, #d9ded8 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
        'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
        'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
        'linear-gradient(135deg, #66a6ff 0%, #89f7fe 100%)',
        'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)',
        'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
        'linear-gradient(135deg, #ff6a00 0%, #ee0979 100%)',
        'linear-gradient(135deg, #00c6ff 0%, #0072ff 100%)',
        'linear-gradient(135deg, #ff00cc 0%, #333399 100%)',
        'linear-gradient(135deg, #f46b45 0%, #eea849 100%)',
        'linear-gradient(135deg, #799f0c 0%, #acbb78 100%)',
        'linear-gradient(135deg, #834d9b 0%, #d04ed6 100%)',
        'linear-gradient(135deg, #0052d4 0%, #4364f7 50%, #6fb1fc 100%)',
        'linear-gradient(135deg, #654ea3 0%, #eaafc8 100%)'
    ];

    // Используем хэш ID книги для выбора градиента
    const getGradientIndex = (id) => {
        let hash = 0;
        for (let i = 0; i < id.toString().length; i++) {
            hash = ((hash << 5) - hash) + id.toString().charCodeAt(i);
            hash = hash & hash; // Convert to 32bit integer
        }
        return Math.abs(hash) % coverGradients.length;
    };

    const gradient = coverGradients[getGradientIndex(book.id)];

    const handleDeleteClick = () => {
        onDelete(book.id);
    };

    const handleEditClick = () => {
        setShowEdit(!showEdit);
    };

    const handleSubmit = (id, newTitle) => {
        onEdit(id, newTitle);
        setShowEdit(false);
    };

    const handleLikeClick = () => {
        onLike(book.id);
    };

    let content = <h3>{book.title}</h3>;
    if (showEdit) {
        content = <BookEdit book={book} onSubmit={handleSubmit} />;
    }

    return (
        <div className="book-show">
            <div 
                style={{ 
                    width: '150px', 
                    height: '200px', 
                    background: gradient,
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    textAlign: 'center',
                    padding: '15px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    border: '3px solid white',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                }}
            >
                {book.title}
            </div>
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px', 
                margin: '12px 0'
            }}>
                <button 
                    onClick={handleLikeClick}
                    style={{ 
                        background: book.likes > 0 ? '#ffe6e6' : 'transparent',
                        border: book.likes > 0 ? '2px solid #ff4757' : '2px solid #ccc',
                        cursor: 'pointer',
                        padding: '8px 12px',
                        borderRadius: '20px',
                        transition: 'all 0.3s',
                        fontSize: '18px',
                        color: book.likes > 0 ? '#ff4757' : '#666',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                    }}
                    onMouseOver={(e) => {
                        e.target.style.background = '#ffe6e6';
                        e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.background = book.likes > 0 ? '#ffe6e6' : 'transparent';
                        e.target.style.transform = 'scale(1)';
                    }}
                >
                    ♥
                    <span style={{ 
                        fontWeight: 'bold', 
                        fontSize: '14px'
                    }}>
                        {book.likes}
                    </span>
                </button>
            </div>
            <div className="actions" style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button className="edit" onClick={handleEditClick}>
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