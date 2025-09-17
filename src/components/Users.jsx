import { useLoaderData } from "react-router";
import User from "./user";

export default function Users() {
  const users = useLoaderData();

  return (
    <div className="flex gap-4  flex-wrap">
      {users.map((user) => (
        <User key={user.id} user={user}></User>
      ))}
    </div>
  );
}
