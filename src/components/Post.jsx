import React from "react";
import { Link, useNavigate } from "react-router";

export default function Post({ post }) {
  const { id, title, body } = post;
  const navigate = useNavigate();
  const hanldeNavigate = () => {
    navigate(-1);
  };
  return (
    <div>
      <h6>id: {id}</h6>
      <h3>{title}</h3>
      <p>{body}</p>
      <Link className="btn" to={`/posts/${id}`}>
        details
      </Link>
      <button className="btn" onClick={hanldeNavigate}>
        post
      </button>
    </div>
  );
}
