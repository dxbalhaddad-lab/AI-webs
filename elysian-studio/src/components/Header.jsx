import { Link } from 'react-router-dom';
import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full bg-background-dark/80 backdrop-blur-lg px-4 sm:px-8 lg:px-16 py-4 border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-6 text-white">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z" fill="currentColor"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white">Elysian Studio</h2>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <Link className="text-sm font-medium text-white" to="/portfolio">Portfolio</Link>
          <Link className="text-sm font-medium text-neutral-300 hover:text-white" to="/about">About</Link>
          <Link className="text-sm font-medium text-neutral-300 hover:text-white" to="/services">Services</Link>
          <Link className="text-sm font-medium text-neutral-300 hover:text-white" to="/contact">Contact</Link>
        </nav>
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span className="material-symbols-outlined text-white">menu</span>
        </button>
      </div>
      {isMenuOpen && (
        <nav className="md:hidden mt-4">
          <Link className="block py-2 text-sm font-medium text-white" to="/portfolio">Portfolio</Link>
          <Link className="block py-2 text-sm font-medium text-neutral-300 hover:text-white" to="/about">About</Link>
          <Link className="block py-2 text-sm font-medium text-neutral-300 hover:text-white" to="/services">Services</Link>
          <Link className="block py-2 text-sm font-medium text-neutral-300 hover:text-white" to="/contact">Contact</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
