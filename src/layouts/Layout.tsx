import { Outlet } from "react-router-dom";
import { Header } from "../components";
import Modal from "../components/Modal";

const Layout = () => {
  return (
    <>
      <Header />
      <main className="container mx-auto py-16">
      <Outlet />
      </main>
      <Modal />
    </>
  );
};

export default Layout;
