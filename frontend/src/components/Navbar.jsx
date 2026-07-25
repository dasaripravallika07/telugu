import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Languages, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Translate', path: '/translation' },
    { name: 'Transliterate', path: '/transliteration' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#e6e6e6] px-4 md:px-6 h-[60px] flex items-center justify-between">
      {/* Left - Wordmark */}
      <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="bg-[#0075de] text-white p-1 rounded-md flex items-center justify-center">
          <Languages size={18} />
        </div>
        <div className="flex flex-col">
          <span className="notion-title text-[#000000]">TeluguBridge</span>
        </div>
      </Link>

      {/* Center - Links (Desktop) */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            to={link.path}
            className={`notion-body-sm transition-colors ${location.pathname === link.path ? 'text-[#000000] font-semibold' : 'text-[#615d59] hover:text-[#000000]'}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      {/* Right - Actions */}
      <div className="hidden md:flex items-center gap-4">
        <button className="notion-body-sm text-[#615d59] hover:text-[#000000] font-medium">
          Log in
        </button>
        <Link to="/dashboard" className="button-utility">
          Launch App
        </Link>
      </div>

      {/* Mobile Hamburger */}
      <button 
        className="md:hidden p-2 text-[#000000]"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-[60px] left-0 right-0 bg-white border-b border-[#e6e6e6] p-4 flex flex-col gap-4 md:hidden notion-shadow-elevated">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`notion-body-sm py-2 ${location.pathname === link.path ? 'text-[#000000] font-semibold' : 'text-[#615d59]'}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-[#e6e6e6] my-2" />
          <button className="text-left notion-body-sm font-medium py-2">Log in</button>
          <Link to="/dashboard" className="button-primary w-full text-center mt-2">
            Launch App
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
