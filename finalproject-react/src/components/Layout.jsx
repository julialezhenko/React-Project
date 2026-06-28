import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import CartSidebar from "./CartSidebar.jsx";

// общий каркас вокруг каждой страницы
export default function Layout() {
  return (
    <>
      <Header />
      <CartSidebar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
