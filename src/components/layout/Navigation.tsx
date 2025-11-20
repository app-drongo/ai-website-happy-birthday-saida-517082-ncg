'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Menu, X, Heart } from 'lucide-react';

export default function Navigation() {
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const navigationItems = [
    { label: 'Home', route: '/' },
    { label: 'Gallery', route: '/' },
    { label: 'About', route: '/' },
  ];

  const handleNavClick = (route: string) => {
    navigate(route);
    setIsOpen(false);
  };

  return (
    <section
      id="navigation"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo/Brand */}
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Heart className="h-6 w-6 sm:h-8 sm:w-8 text-primary fill-primary animate-pulse" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-ping opacity-75" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                <span data-editable="brandName">For Saida</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="relative px-4 py-2 text-foreground hover:text-primary hover:bg-accent/10 transition-all duration-200 group"
                >
                  <span data-editable={`navItem${index + 1}`}>{item.label}</span>
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full group-hover:left-0" />
                </Button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-foreground hover:text-primary hover:bg-accent/10"
                aria-label="Toggle menu"
              >
                {isOpen ? (
                  <X className="h-6 w-6 transition-transform duration-200 rotate-90" />
                ) : (
                  <Menu className="h-6 w-6 transition-transform duration-200" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div
            className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
              isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="py-4 space-y-2 border-t border-border/50">
              {navigationItems.map((item, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  onClick={() => handleNavClick(item.route)}
                  className="w-full justify-start px-4 py-3 text-left text-foreground hover:text-primary hover:bg-accent/10 transition-all duration-200"
                >
                  <span data-editable={`mobileNavItem${index + 1}`}>{item.label}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Decorative gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </nav>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-background/80 backdrop-blur-sm -z-10"
          onClick={() => setIsOpen(false)}
        />
      )}
    </section>
  );
}
