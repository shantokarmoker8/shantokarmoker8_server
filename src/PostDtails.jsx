import { useLoaderData } from "react-router";

export default function PostDtails() {
  const post = useLoaderData();

  return <div>{post.body}</div>;
}
