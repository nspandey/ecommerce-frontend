import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow mt-16">{children}</main> {/* Push footer to bottom */}
      <Footer />
    </div>
  );
};

export default Layout;
