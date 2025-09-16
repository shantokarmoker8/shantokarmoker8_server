import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Roots from "./components/Roots/Roots";
import Home from "./components/Home/Home";
import Mobiles from "./components/Mobiles/Mobiles";
import Laptops from "./components/Laptops";
const router = createBrowserRouter([
  {
    path: "/",
    Component: Roots,
    children: [
      { index: true, Component: Home },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: Laptops },
    ],
  },
  {
    path: "about",
    element: <div>about</div>,
  },
  {
    path: "contact",
    element: <div>contact</div>,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
