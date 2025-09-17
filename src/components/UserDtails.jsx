import { useLoaderData, useParams } from "react-router";

export default function UserDtails() {
  const user = useLoaderData();
  const params = useParams();
  const { id, title, body } = user;
  return (
    <div>
      <h4>id: {id}</h4>
      <h3>title: {title}</h3>
      <p>body: {body}</p>
    </div>
  );
}
