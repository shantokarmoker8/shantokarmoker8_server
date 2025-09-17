import { useLoaderData } from "react-router";

export default function Post2Datils() {
  const posts = useLoaderData();
  return (
    <div>
      {posts.id}
      <h2>{posts.body}</h2>
    </div>
  );
}
