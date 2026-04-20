import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, LogOut, User, History as HistoryIcon, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Features', path: '/#features' },
  ];

  const authLinks = [
    { name: 'Dashboard', path: '/home', icon: LayoutDashboard },
    { name: 'History', path: '/history', icon: HistoryIcon },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsOpen(false)}>
          <Leaf className="text-emerald-600 w-8 h-8 group-hover:rotate-12 transition-transform" />
          <span className="text-2xl font-extrabold text-slate-900 tracking-tight">RemedyAI</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-slate-600 font-medium hover:text-emerald-600 transition-colors"
            >
              {link.name}
            </Link>
          ))}
          
          {user ? (
            <>
              {authLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="text-slate-600 font-medium hover:text-emerald-600 transition-colors flex items-center gap-1.5"
                >
                  <link.icon className="w-4 h-4" />
                  {link.name}
                </Link>
              ))}
              <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center text-xs">
                    {user.name.charAt(0)}
                  </div>
                  <span className="max-w-[100px] truncate">{user.name}</span>
                </div>
                <button 
                  onClick={signOut}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/signin" className="text-slate-600 font-medium hover:text-emerald-600 transition-colors">
                Sign In
              </Link>
              <Link to="/signup" className="btn-primary py-2 px-6">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-slate-900 p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 p-6 flex flex-col gap-4 shadow-xl">
          {user && (
            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-2xl mb-2">
               <div className="w-10 h-10 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                </div>
                <div>
                    <p className="font-bold text-slate-900">{user.name}</p>
                    <p className="text-xs text-emerald-600">Authenticated Member</p>
                </div>
            </div>
          )}
          
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-slate-600 font-semibold p-2"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {user ? (
            <>
              {authLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className="text-slate-600 font-semibold p-2 flex items-center gap-3"
                  onClick={() => setIsOpen(false)}
                >
                  <link.icon className="w-5 h-5 text-emerald-600" />
                  {link.name}
                </Link>
              ))}
              <hr className="border-slate-100" />
              <button 
                onClick={() => { signOut(); setIsOpen(false); }}
                className="text-red-500 font-semibold p-2 flex items-center gap-3"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="text-slate-600 font-semibold p-2" onClick={() => setIsOpen(false)}>
                Sign In
              </Link>
              <Link to="/signup" className="btn-primary text-center py-4" onClick={() => setIsOpen(false)}>
                Get Started
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
