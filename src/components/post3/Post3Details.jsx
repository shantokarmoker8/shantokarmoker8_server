import React from "react";
import { useLoaderData } from "react-router";

export default function Post3Details() {
  const post = useLoaderData();
  return <div>{post.body}</div>;
}
