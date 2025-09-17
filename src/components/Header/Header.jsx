import { Link, NavLink } from "react-router";

export default function Header() {
  return (
    <div>
      <h2>header</h2>
      <nav className="flex gap-10">
        <NavLink to="/">home</NavLink>

        <NavLink to="/mobiles">mobiles</NavLink>

        <NavLink to="/laptops">laptops</NavLink>

        <NavLink to="/users">us</NavLink>
        <NavLink to="/users2">usr</NavLink>
      </nav>
    </div>
  );
}
