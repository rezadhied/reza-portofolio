import "./globals.css";
import Navbar from "./components/Navbar";
import DisableRightClick from "./components/DisableRightClick";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reza's Portfolio",
  description: "Software Engineer Portfolio",
  icons: {
    icon: "/RP_logo.png",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DisableRightClick />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
