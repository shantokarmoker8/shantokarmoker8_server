import { Outlet } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer";

export default function Roots() {
  return (
    <div>
      <Header></Header>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
}
