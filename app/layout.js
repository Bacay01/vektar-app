import { Cormorant_Garamond, Jost } from "next/font/google";
import AppShell from "@/components/AppShell";
import CartProvider from "@/components/CartProvider";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-cormorant" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });

export const metadata = {
  title: "Ambrelle — App concept",
  description: "A mobile shopping app concept for Ambrelle, a fictional perfume store in Ibadan.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="font-sans antialiased">
        <AppShell>
          <CartProvider>{children}</CartProvider>
        </AppShell>
      </body>
    </html>
  );
}
