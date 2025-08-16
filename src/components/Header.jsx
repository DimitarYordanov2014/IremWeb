import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      style={{ backgroundColor: "#234465" }}
      className="text-white shadow-sm border-b border-gray-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            style={{ textDecoration: "none" }}
            className="flex items-center"
          >
            <div className="text-3xl font-bold text-white hover:text-primary-600 px-3 py-2 text-sm font-medium ">
              ИРЕМ ООД
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="md:flex space-x-8">
            <Link
              to="/"
              className="text-white hover:text-primary-600 px-3 py-2 text-sm font-medium"
            >
              Начало
            </Link>
            <Link
              to="/products"
              className="text-white hover:text-primary-600 px-3 py-2 text-sm font-medium"
            >
              Продукти
            </Link>
            <Link
              to="/about"
              className="text-white hover:text-primary-600 px-3 py-2 text-sm font-medium"
            >
              За нас
            </Link>
            <Link
              to="/contact"
              className="text-white hover:text-primary-600 px-3 py-2 text-sm font-medium"
            >
              Контакти
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <Link
                to="/"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Начало
              </Link>
              <Link
                to="/products"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Продукти
              </Link>
              <Link
                to="/about"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600"
                onClick={() => setIsMenuOpen(false)}
              >
                За нас
              </Link>
              <Link
                to="/contact"
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary-600"
                onClick={() => setIsMenuOpen(false)}
              >
                Контакти
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
