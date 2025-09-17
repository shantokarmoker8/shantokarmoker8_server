import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from "./components/Roots/Roots";
import Home from "./components/Home/Home";
import Mobiles from "./components/Mobiles/Mobiles";
import Laptops from "./components/Laptops";
import Users from "./components/Users";
import Users2 from "./components/Users2";
import UserDtails from "./components/UserDtails";
import Posts from "./components/Posts";
import PostDtails from "./PostDtails";
import Post2 from "./components/Post2";
import Post2Datils from "./components/Post2Datils";
import Posts3 from "./components/post3/Posts3";
import Post3Details from "./components/post3/Post3Details";
import Blank404 from "./components/Blank404";
const usersPromise = fetch("https://jsonplaceholder.typicode.com/posts").then(
  (res) => res.json()
);
const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: Laptops },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Users,
      },
      {
        path: "users2",
        element: (
          <Suspense fallback={<span>loading....</span>}>
            <Users2 usersPromise={usersPromise} />
          </Suspense>
        ),
      },

      {
        path: "users/:userId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.userId}`),
        Component: UserDtails,
      },
      {
        path: "posts",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts,
      },
      {
        path: "posts/:postId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: PostDtails,
      },
      {
        path: "post2",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Post2,
      },
      {
        path: "post2/:postId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: Post2Datils,
      },
      {
        path: "posts3",
        loader: () => fetch("https://jsonplaceholder.typicode.com/posts"),
        Component: Posts3,
      },
      {
        path: "posts3/:postId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        Component: Post3Details,
      },
      {
        path: "*",
        Component: Blank404,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
