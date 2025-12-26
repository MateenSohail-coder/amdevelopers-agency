import { Inter } from "next/font/google"; // Using Inter as standard safe default
import "./globals.css";
import KNavbar from "@/components/layout/k-navbar";
import KCursor from "@/components/layout/k-cursor";
import StarField from "@/components/ui/star-field";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Agency | Future of Intelligence",
  description: "Ultra-futuristic AI solutions for the next generation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="bg-black text-white">
      <body className={inter.className}>
        <StarField />
        <KCursor />

        <div className="flex min-h-screen">
          <KNavbar />
          <main className="flex-1 md:ml-24 ml-0 relative z-10 w-full transition-all duration-300">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
