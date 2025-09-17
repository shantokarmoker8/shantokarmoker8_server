import { useLoaderData } from "react-router";
import Post from "./Post";

export default function Posts() {
  const posts = useLoaderData();
  console.log(posts);
  return (
    <div>
      {posts.map((post) => (
        <Post key={post.id} post={post}></Post>
      ))}
    </div>
  );
}
