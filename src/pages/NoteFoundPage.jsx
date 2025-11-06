import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">404 — Страница не найдена</h1>
      <p className="text-lg mb-6">Похоже, вы перешли по неверному адресу.</p>
      <Link to="/" className="text-blue-600 hover:underline">
        Вернуться на главную
      </Link>
    </div>
  );
}
