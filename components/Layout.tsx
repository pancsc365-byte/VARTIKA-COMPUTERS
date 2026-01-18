import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Facebook, ShieldCheck } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isAdmin = location.pathname.startsWith('/admin');
  const isStudent = location.pathname.startsWith('/student-portal');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Certificate', path: '/verification' },
    { name: 'Contact', path: '/contact' },
    { name: 'Student Login', path: '/student-login' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      {/* Background Animation Container */}
      <div className="bg-animation">
        <div className="cube"></div>
        <div className="cube"></div>
        <div className="cube"></div>
        <div className="cube"></div>
        <div className="cube"></div>
        <div className="cube"></div>
      </div>

      {/* Top Bar */}
      <div className="bg-indigo-900 text-white py-2 px-4 no-print z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm space-y-2 md:space-y-0">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><Phone size={14} className="mr-1" /> 9709280515</span>
            <span className="flex items-center"><Mail size={14} className="mr-1" /> vartikacomputereducation@gmail.com</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="https://www.facebook.com/profile.php?id=61570930778788" target="_blank" rel="noreferrer" className="hover:text-indigo-300 flex items-center">
              <Facebook size={14} className="mr-1" /> Facebook
            </a>
            {!isAdmin && !isStudent && (
              <Link to="/admin?admin=true" className="bg-indigo-700 px-3 py-1 rounded hover:bg-indigo-600 flex items-center transition-colors">
                <ShieldCheck size={14} className="mr-1" /> Admin Login
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white/90 backdrop-blur-sm shadow-md sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex flex-col">
                <span className="text-2xl md:text-3xl font-extrabold text-indigo-800 tracking-tight">
                  VARTIKA
                </span>
                <span className="text-sm md:text-base font-semibold text-orange-600 tracking-wider">
                  COMPUTER EDUCATION
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    location.pathname === link.path ? 'text-indigo-700 font-bold' : 'text-slate-600 hover:text-indigo-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-indigo-700 focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-700 hover:bg-slate-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-grow z-0">
        {children}
      </main>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919709280515?text=Hello%20Vartika%20Computer%20Education,%20I%20want%20to%20know%20more%20about%20your%20courses."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:bg-[#128C7E] transition transform hover:scale-110 flex items-center justify-center border-2 border-white no-print"
        title="Chat on WhatsApp"
      >
         <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="currentColor" className="text-white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
         </svg>
      </a>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-10 no-print z-10 relative">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Vartika Computer Education</h3>
            <p className="mb-4 text-sm leading-relaxed">
              Empowering students with cutting-edge computer skills. We provide industry-standard education to shape the future of technology leaders in Bihar.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition">Director Message</Link></li>
              <li><Link to="/courses" className="hover:text-white transition">All Courses</Link></li>
              <li><Link to="/verification" className="hover:text-white transition">Verify Certificate</Link></li>
              <li><Link to="/admin?admin=true" className="hover:text-white transition">Admin Panel</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 text-orange-500 flex-shrink-0" />
                <span>Suiya Bazar, Near UCO Bank, BANKA-813106 (BIHAR)</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-orange-500 flex-shrink-0" />
                <a href="tel:9709280515" className="hover:text-white">9709280515</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-orange-500 flex-shrink-0" />
                <a href="mailto:vartikacomputereducation@gmail.com" className="hover:text-white">vartikacomputereducation@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Vartika Computer Education. All rights reserved.
        </div>
      </footer>
    </div>
  );
};