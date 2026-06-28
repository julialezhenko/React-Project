import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "../components/icons/Icons.jsx";

// маршрут "*" для всех остальных адресов
export default function NotFound() {
  return (
    <div style={{ padding: "4rem 25px", textAlign: "center" }}>
      <h1>404</h1>
      <p>Сторінку не знайдено.</p>
      <Link className="back-link" to="/" style={{ justifyContent: "center" }}>
        <ArrowLeftIcon /> На головну
      </Link>
    </div>
  );
}
