import Header from "@/components/Header/Header";
import "./globals.css";
import GeolocationChecker from "@/components/GeolocationChecker/GeolocationChecker";
import { Toaster } from "react-hot-toast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Toaster />
        <Header />
        <GeolocationChecker />
        {children}
      </body>
    </html>
  );
}
