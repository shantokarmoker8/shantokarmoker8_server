import { useLoaderData } from "react-router";

export default function Users() {
  const users = useLoaderData();
  const { title, id, body } = users;
  return <div></div>;
}
