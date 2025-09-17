import React, { use } from "react";

export default function UserDtails2({ userPromise }) {
  const { title, body } = use(userPromise);

  return (
    <div>
      <h2>{title}</h2>
      <h2>{body}</h2>
    </div>
  );
}
