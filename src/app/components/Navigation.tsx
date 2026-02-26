import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onRequestDemo: () => void;
}

export function Navigation({ currentPage, onNavigate, onRequestDemo }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Product', value: 'product', scrollTo: 'how-it-works' },
    { label: 'Architecture', value: 'architecture', scrollTo: 'how-it-works' },
    { label: 'Capabilities', value: 'capabilities', scrollTo: 'how-it-works' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.scrollTo && currentPage === 'home') {
      document.getElementById(item.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    } else if (item.value === 'contact') {
      onNavigate('contact');
      setMobileMenuOpen(false);
    } else {
      onNavigate('home');
      setTimeout(() => {
        document.getElementById(item.scrollTo || 'how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="text-xl font-medium tracking-tight hover:text-primary transition-colors"
          >
            ELARA
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item)}
                className={`text-sm transition-colors ${
                  currentPage === item.value ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onRequestDemo}
              className="px-6 py-2 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
            >
              Request Demo
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-6 space-y-6 border-t border-border">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => handleNavClick(item)}
                className={`block w-full text-left transition-colors ${
                  currentPage === item.value
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onRequestDemo();
                setMobileMenuOpen(false);
              }}
              className="w-full px-6 py-2 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background transition-all"
            >
              Request Demo
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}