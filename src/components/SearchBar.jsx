import './SearchBar.css';
import { useState } from 'react';

function SearchBar({ onSubmit, onClear }) {
    // Состояние для хранения введённого пользователем текста
    const [term, setTerm] = useState("");

    // Отслеживание изменений в поле ввода
    const handleChange = (evt) => {
        setTerm(evt.target.value);
    }

    // Обработка отправки формы (нажатие Enter)
    const handleFormSubmit = (evt) => {
        evt.preventDefault();
        handleSearch();
    }

    // Запуск поиска — вызывается как при Enter, так и при нажатии на кнопку
    const handleSearch = () => {
        if (term.trim()) {
            onSubmit(term); // Передаём поисковую фразу в родительский компонент App
            setTerm(""); // После поиска очищаем поле ввода
        }
    }

    // Очистка поля и списка результатов
    const handleClearClick = () => {
        setTerm(""); // Сбрасываем содержимое поля
        onClear();   // Очищаем найденные изображения (через App)
    }

    return (
        <div className="search-bar">
            <form onSubmit={handleFormSubmit}>
                <label>Поиск изображений:</label>
                <div className="search-controls">
                    <input 
                        type="text" 
                        value={term} 
                        onChange={handleChange}
                        placeholder="Введите запрос..."
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                    />
                    {/* Кнопка для запуска поиска */}
                    <button type="submit" onClick={handleSearch}>
                        Искать
                    </button>
                    {/* Кнопка для очистки поля и результатов */}
                    <button type="button" onClick={handleClearClick} className="clear-btn">
                        Очистить
                    </button>
                </div>
            </form>
        </div>
    )
}

export default SearchBar;
