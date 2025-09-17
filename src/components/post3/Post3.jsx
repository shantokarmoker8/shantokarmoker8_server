import { Link } from "react-router";

export default function Post3({ post }) {
  return (
    <div>
      <h3>{post.id}</h3>
      <h3>{post.title}</h3>
      <Link to={`/posts3/${post.id}`} className="btn">
        details
      </Link>
    </div>
  );
}
