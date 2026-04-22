import { Inter } from "next/font/google";
import "./globals.css"; // Ensure this file exists with @tailwind directives

const inter = Inter({ subsets: ["latin"] });
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} bg-slate-50 text-slate-200 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
