import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Header from "../components/Header/inbox";

export default function MainLayout() {
  return (
    <>
      <Header />
      <NavBar />
      <Outlet />
      <footer>Футер</footer>
    </>
  );
}
