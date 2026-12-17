import {ReactNode} from "react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default async function RootLayout({
                                           children,
                                         }: {
  children: ReactNode;
}) {
  return (
      <main className="flex min-h-[calc(100vh-4rem)] flex-col lg:min-h-screen">
        <Navbar/>
          <div className="mx-auto w-full flex-1">
          {children}
        </div>
        <Footer/>
      </main>
  );
}
