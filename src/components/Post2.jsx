import { Link, useLoaderData } from "react-router";

export default function Post2() {
  const posts = useLoaderData();

  return (
    <div className="flex gap-4 flex-col">
      {posts.map((post) => (
        <div key={post.id} className="text-center">
          <h3>{post.id}</h3>
          <h3>{post.title}</h3>
          <Link to={`/post2/${post.id}`} className="btn">
            post2 Details
          </Link>
        </div>
      ))}
    </div>
  );
}
