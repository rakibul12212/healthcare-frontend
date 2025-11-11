import Footer from "@/src/components/shared/Footer/Footer";
import Navbar from "@/src/components/shared/Navbar/Navbar";

const CommonLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />

      <div className="min-h-screen">{children}</div>

      <Footer />
    </>
  );
};

export default CommonLayout;
