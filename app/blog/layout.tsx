import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
