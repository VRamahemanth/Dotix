import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-900 shadow-md transition-colors">
      <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Dotix</h1>
      <ThemeToggle />
    </nav>
  );
}
