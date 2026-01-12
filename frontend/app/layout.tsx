// app/layout.tsx
"use client";

import './globals.css';
import { useState, useEffect } from "react";

import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved);
    document.documentElement.dataset.theme = saved || "light";
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem("theme", newTheme);
  };

  return (
    <html lang="en">
      <head>
        <title>Dotix</title>
      </head>
      <body className="min-h-screen flex flex-col">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 shadow-md">
          <Link href="/" className="font-bold text-lg">Dotix</Link>
          <div className="flex items-center space-x-4">
            <Link href="/login" className="hover:underline">Login</Link>
            <Link href="/register" className="hover:underline">Register</Link>
            <button
              onClick={toggleTheme}
              className="px-3 py-1 border rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>
          </div>
        </nav>

        {/* Main content */}
        <main className="flex-1 p-4">{children}</main>
      </body>
    </html>
  );
}
