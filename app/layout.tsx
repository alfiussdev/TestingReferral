import "./globals.css";
import { initDB } from "@/lib/db";

// Initialize database on app start
initDB();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
