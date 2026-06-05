import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import type { NavItem } from '@/types/index';

const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50" style={{ backgroundColor: 'rgba(26,26,46,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(192,132,252,0.15)' }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold gradient-text font-playfair">
          Shayan<span className="text-purple-400">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={clsx(
                'nav-link text-sm font-medium transition-colors',
                location.pathname === item.href
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-300'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-gray-300 hover:text-purple-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-6 pb-4" style={{ backgroundColor: 'rgba(26,26,46,0.98)' }}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={clsx(
                'block py-2 text-sm font-medium transition-colors',
                location.pathname === item.href
                  ? 'text-purple-400'
                  : 'text-gray-300 hover:text-purple-300'
              )}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
