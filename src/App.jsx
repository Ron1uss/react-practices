import "./App.css";
import MoviePlaylist from "./components/MoviePlaylist";
import SongPlaylist from "./components/SongPlaylist";
import TasksPage from "./TasksPage";
import { useDispatch } from "react-redux";
import { reset } from "./store";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

export default function App() {
  const dispatch = useDispatch();

  return (
    <Router>
      <div className="container is-fluid">
        <button onClick={() => dispatch(reset())} className="button is-danger mb-3">
          Сбросить оба плейлиста
        </button>

        <div className="mb-3">
          <Link to="/" className="button is-link mr-2">Главная</Link>
          <Link to="/tasks" className="button is-primary">Задачи</Link>
        </div>

        <hr />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <MoviePlaylist />
                <hr />
                <SongPlaylist />
              </>
            }
          />
          <Route path="/tasks" element={<TasksPage />} />
        </Routes>
      </div>
    </Router>
  );
}
