import { createRandomSong } from "../data";
import { useDispatch, useSelector } from "react-redux";
import { addSong, removeSong } from "../store";


function SongPlaylist() {
    const dispatch = useDispatch();
    // To Do: Получить список песен
    const songPlaylist = useSelector((state) => state.songs);

    const handleSongAdd = (song) => {
        // To Do: Добавить песню в список
        dispatch(addSong(song));
    };
    const handleSongRemove = (song) => {
        // To Do: Удалить песню из списка
        dispatch(removeSong(song));
    };

    const renderedSongs = songPlaylist.map((song) => {
        return (
            <li key={song}>
                {song}
                <button
                    onClick={() => handleSongRemove(song)}
                    className="button is-danger"
                >
                    X
                </button>
            </li>
        );
    });

    return (
        <div className="content">
            <div className="table-header">
                <h3 className="subtitle is-3">Плейлист песен</h3>
                <div className="buttons">
                    <button
                        onClick={() => handleSongAdd(createRandomSong())}
                        className="button is-link"
                    >
                        + Добавить песню в плейлист
                    </button>
                </div>
            </div>
            <ul>{renderedSongs}</ul>
        </div>
    );
}

export default SongPlaylist;
