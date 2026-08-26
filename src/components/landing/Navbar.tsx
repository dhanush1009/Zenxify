import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  Wand2, 
  LayoutTemplate, 
  CreditCard, 
  ArrowRight, 
  Menu, 
  X,
  PlayCircle
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';

interface NavbarProps {
  onOpenStudio: () => void;
  onOpenTemplates: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenStudio, onOpenTemplates }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features', icon: Sparkles },
    { name: 'Creation Modes', href: '#creation-modes', icon: Layers },
    { name: 'Editor Showcase', href: '#editor-showcase', icon: Wand2 },
    { name: 'Templates', href: '#templates', icon: LayoutTemplate, onClick: onOpenTemplates },
    { name: 'Pricing', href: '#pricing', icon: CreditCard },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-md border-b border-surface-border shadow-sm py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-purple-500 flex items-center justify-center text-white shadow-md shadow-violet-500/25 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-surface-text">
                  Zenxify<span className="text-violet-600">.ai</span>
                </span>
                <Badge variant="violet" size="sm">v4.0</Badge>
              </div>
              <span className="text-[10px] tracking-wider uppercase font-medium text-surface-muted">
                Next-Gen Video Studio
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-surface-soft/80 border border-surface-border rounded-full px-4 py-1.5 shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={link.onClick ? (e) => { e.preventDefault(); link.onClick?.(); } : undefined}
                className="px-3.5 py-1.5 text-xs font-medium text-surface-muted hover:text-violet-700 hover:bg-violet-50 rounded-full transition-all flex items-center gap-1.5"
              >
                <link.icon className="w-3.5 h-3.5 text-violet-500/80" />
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenStudio}
              icon={<PlayCircle className="w-4 h-4 text-violet-600" />}
            >
              Live Studio Demo
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onOpenStudio}
              glow
              iconRight={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Start Creating Free
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-surface-muted hover:text-surface-text hover:bg-violet-50"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-surface-border px-4 py-6 shadow-xl"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    link.onClick?.();
                  }}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm font-medium text-surface-text hover:bg-violet-50 rounded-lg"
                >
                  <link.icon className="w-4 h-4 text-violet-600" />
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-surface-border flex flex-col gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenStudio();
                  }}
                  iconRight={<ArrowRight className="w-4 h-4" />}
                >
                  Launch AI Studio
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
