import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NepaliBlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar isReaderMode={true} />
      {children}
      <Footer />
    </>
  );
}
