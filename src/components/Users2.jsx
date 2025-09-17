import { use } from "react";

export default function Users2({ usersPromise }) {
  const users = use(usersPromise);
  console.log(users);
  return <div>us2</div>;
}
