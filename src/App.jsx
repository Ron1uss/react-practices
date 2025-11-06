import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ImageList from './components/ImageList';
import unsplash from "./api";
import './App.css';

function App() {
    const [images, setImages] = useState([]);
    const [favorites, setFavorites] = useState([]); // Массив избранного
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (term) => {
        if (!term.trim()) return;
        
        setLoading(true);
        setError('');
        setImages([]);
        
        try {
            const response = await unsplash.get('/search/photos', {
                params: { 
                    query: term,
                    per_page: 20
                }
            });
            setImages(response.data.results);
        } catch (err) {
            console.error('Search error:', err);
            setError('Ошибка при поиске изображений');
        } finally {
            setLoading(false);
        }
    };

    const clearResults = () => {
        setImages([]);
        setError('');
    };

    // Функция добавления в избранное
    const addToFavorites = (image) => {
        // Проверяем, нет ли уже этой картинки в избранном
        if (!favorites.find(fav => fav.id === image.id)) {
            setFavorites([...favorites, image]);
        }
    };

    // Функция удаления из избранного
    const removeFromFavorites = (imageId) => {
        setFavorites(favorites.filter(fav => fav.id !== imageId));
    };

    return (
        <div className="app">
            <h1>Поиск изображений Unsplash</h1>
            <SearchBar onSubmit={handleSubmit} onClear={clearResults} />
            
            {loading && <div className="loading">🔍 Поиск изображений...</div>}
            {error && <div className="error">❌ {error}</div>}
            
            {!loading && images.length > 0 && (
                <>
                    <h2>Найдено изображений: {images.length}</h2>
                    <ImageList 
                        images={images} 
                        onAddToFavorites={addToFavorites}
                        showFavoriteButton={true}
                    />
                </>
            )}
            
            {/* Блок с избранными изображениями */}
            {favorites.length > 0 && (
                <div className="favorites-section">
                    <h2>⭐ Избранное ({favorites.length})</h2>
                    <ImageList 
                        images={favorites} 
                        onRemoveFromFavorites={removeFromFavorites}
                        showFavoriteButton={false}
                        isFavoritesList={true}
                    />
                </div>
            )}
        </div>
    );
}

export default App;