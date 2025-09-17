import { useLoaderData } from "react-router";
import Post3 from "./Post3";

export default function Posts3() {
  const posts = useLoaderData();

  return (
    <div>
      {posts.map((post) => (
        <Post3 key={post.id} post={post}></Post3>
      ))}
    </div>
  );
}
