import { Outlet, useNavigation } from "react-router";
import Header from "../Header/Header";
import Footer from "../Footer";

export default function Roots() {
  const navgation = useNavigation();
  const isNavigating = Boolean(navgation.location);
  return (
    <div>
      <Header></Header>
      <div>
        {isNavigating && (
          <span className="loading loading-bars loading-xl"></span>
        )}
        <Outlet></Outlet>
      </div>

      <Footer></Footer>
    </div>
  );
}
