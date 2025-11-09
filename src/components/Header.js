import Link from 'next/link';
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-primary-600 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo/Title */}
        <Link href="/" className="text-2xl font-bold">
          ArTol.AI
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="hover:text-secondary-300">
            Home
          </Link>
          <Link href="/about" className="hover:text-secondary-300">
            About Us
          </Link>
          <Link href="/pricing" className="hover:text-secondary-300">
            Pricing
          </Link>
          <Link
            href="/login"
            className="bg-white text-primary-600 font-semibold px-5 py-2 rounded-lg shadow hover:bg-gray-100 transition-colors"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <div className="md:hidden bg-primary-600">
          <div className="flex flex-col items-center px-6 pt-2 pb-6 space-y-4">
            <Link href="/" className="block w-full text-center py-2 hover:text-secondary-300" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="block w-full text-center py-2 hover:text-secondary-300" onClick={() => setIsOpen(false)}>
              About Us
            </Link>
            <Link href="/pricing" className="block w-full text-center py-2 hover:text-secondary-300" onClick={() => setIsOpen(false)}>
              Pricing
            </Link>
            <Link
              href="/login"
              className="w-full text-center bg-white text-primary-600 font-semibold px-5 py-2 rounded-lg shadow hover:bg-gray-100 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}