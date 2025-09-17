import { Outlet } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer";
import { Suspense } from "react";

export default function Roots() {
  return (
    <div>
      <Header></Header>
      <div>
        <Suspense></Suspense>
        <Outlet></Outlet>
      </div>

      <Footer></Footer>
    </div>
  );
}
