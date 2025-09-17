import React from "react";
import { Link } from "react-router";

export default function Post({ post }) {
  const { id, title, body } = post;
  return (
    <div>
      <h6>id: {id}</h6>
      <h3>{title}</h3>
      <p>{body}</p>
      <Link className="btn" to={`/posts/${id}`}>
        details
      </Link>
    </div>
  );
}
