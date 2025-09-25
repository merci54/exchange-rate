import Header from "@/components/Header/Header";
import "./globals.css";
import GeolocationChecker from "@/components/GeolocationChecker/GeolocationChecker";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <GeolocationChecker />
        {children}
      </body>
    </html>
  );
}
