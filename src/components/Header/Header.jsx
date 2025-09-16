import { Link } from "react-router";

export default function Header() {
  return (
    <div>
      <h2>header</h2>
      <nav>
        <ul className="flex gap-10">
          <li>
            <Link to="/">home</Link>
          </li>
          <li>
            <Link to="/mobiles">mobiles</Link>
          </li>
          <li>
            <Link to="/laptops">laptops</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}
