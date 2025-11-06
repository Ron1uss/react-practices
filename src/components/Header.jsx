import { Link } from "react-router-dom";
import SearchInput from "./SearchInput";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 border-b border-gray-300 h-16">
      {/* Левая часть — логотип и навигация */}
      <div className="flex items-center space-x-6 text-sm">
        <Link className="text-lg font-bold hover:text-blue-600" to="/">
          NPM Registry
        </Link>

        {/* Навигационные ссылки */}
        <nav className="flex space-x-4">
          <Link to="/" className="hover:text-blue-600">
            Главная
          </Link>
          <Link to="/search" className="hover:text-blue-600">
            Поиск
          </Link>
          <Link to="/about" className="hover:text-blue-600">
            О проекте
          </Link>
        </nav>
      </div>

      {/* Правая часть — поле поиска */}
      <div className="w-full max-w-xl ml-6">
        <SearchInput />
      </div>
    </header>
  );
}
