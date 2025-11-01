import React from "react";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import MainRoutes from "../../routes/MainRoutes";

const Layout = () => {
  return (
    <div className="layout">
      <Header />
      <main>
        <MainRoutes />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;
