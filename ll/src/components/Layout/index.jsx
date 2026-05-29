import Header from "../Header";
import Sidebar from "../Sidebar";

import "./index.css";

const Layout = ({ children }) => {
  return (
    <div className="layout-container">
      <Header />

      <div className="layout-content">
        <Sidebar />

        <main className="page-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;