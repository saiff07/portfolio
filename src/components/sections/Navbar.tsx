import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Terminal } from 'lucide-react';
import { navItems, personalInfo } from '../../data/portfolioData';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sectionIds = navItems.map((item) => item.id);
  const activeSection = useScrollSpy(sectionIds, 120);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle ESC key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isMobileMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 py-3 shadow-lg shadow-black/30'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#"
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-lg p-1"
            aria-label="Home"
          >
            <div className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-700 group-hover:border-cyan-500 flex items-center justify-center text-cyan-400 font-mono font-bold transition-colors">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                {personalInfo.name.split(' ')[0] || 'DEV'}
                <span className="text-emerald-400">.sys</span>
              </span>
              <span className="text-[10px] font-mono text-slate-400 leading-tight">
                Backend Developer
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'px-4 py-1.5 text-xs font-mono rounded-full transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-cyan-400',
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 font-semibold border border-cyan-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" icon={<FileText className="w-3.5 h-3.5" />}>
                Resume
              </Button>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[60px] z-40 bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 flex flex-col p-6 space-y-6 animate-in fade-in duration-200">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 text-sm font-mono rounded-lg transition-colors flex items-center justify-between border',
                    isActive
                      ? 'bg-cyan-950/40 text-cyan-300 border-cyan-500/40 font-semibold'
                      : 'text-slate-200 hover:bg-slate-900 border-slate-800/60'
                  )}
                >
                  <span>{item.label}</span>
                  <span className="text-slate-500 text-xs">#</span>
                </a>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Button
                variant="primary"
                size="md"
                className="w-full"
                icon={<FileText className="w-4 h-4" />}
              >
                View Full Resume
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
