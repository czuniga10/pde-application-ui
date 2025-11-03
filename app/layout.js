import "./globals.css";

export const metadata = {
  title: "PDE Application UI",
  description: "PDE Application User Interface",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}