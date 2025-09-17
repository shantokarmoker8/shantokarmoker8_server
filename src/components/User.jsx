import { Suspense, useState } from "react";
import { Link } from "react-router";
import UserDtails2 from "./userDtails2";

export default function User({ user }) {
  const [showInfo, setShowInfo] = useState(false);

  const { id, title, body } = user;
  const userPromise = fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  ).then((res) => res.json());
  return (
    <div>
      <div className="p-4 border rounded shadow-md w-80">
        <h2>id: {id}</h2>
        <h3>title: {title}</h3>
        <p>body: {body}</p>
        <Link to={`/users/${id}`} className="btn">
          details
        </Link>
        <button onClick={() => setShowInfo(!showInfo)} className="btn">
          {showInfo ? "hide info" : "show info"}
        </button>
        {showInfo && (
          <Suspense
            fallback={<span className="loading loading-bars loading-xl"></span>}
          >
            <UserDtails2 userPromise={userPromise}></UserDtails2>
          </Suspense>
        )}
      </div>
    </div>
  );
}
