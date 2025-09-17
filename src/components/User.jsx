import { Link } from "react-router";

export default function User({ user }) {
  const { id, title, body } = user;
  return (
    <div>
      <div className="p-4 border rounded shadow-md w-80">
        <h2>id: {id}</h2>
        <h3>title: {title}</h3>
        <p>body: {body}</p>
        <Link to={`/users/${id}`} className="btn">
          details
        </Link>
      </div>
    </div>
  );
}
