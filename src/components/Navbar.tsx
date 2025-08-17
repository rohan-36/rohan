
import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";
import { Link } from "react-router-dom";
import { Moon, Sun, Menu, X } from "lucide-react";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "py-2 bg-white/80 dark:bg-dark-background/80 backdrop-blur-md shadow-sm" 
          : "py-4 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-accent dark:text-accent hover:text-accent/80 dark:hover:text-accent/80 transition-colors">
            <img 
              src={theme === "dark" ? "/darkfavicon.png" : "/favicon.png"} 
              alt="Portfolio" 
              className="h-12 w-12" 
            />
          </Link>
          
          {/* Desktop Navigation - Updated order with About next to Home */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="font-medium hover:text-accent dark:hover:text-accent transition-colors">
              Home
            </Link>
            <Link to="/about" className="font-medium hover:text-accent dark:hover:text-accent transition-colors">
              About
            </Link>
            <Link to="/projects" className="font-medium hover:text-accent dark:hover:text-accent transition-colors">
              Projects
            </Link>
            <Link to="/resume" className="font-medium hover:text-accent dark:hover:text-accent transition-colors">
              Resume
            </Link>
            {/* <Link to="/blogs" className="font-medium hover:text-accent dark:hover:text-accent transition-colors">
              Blogs
            </Link> */}
            <Link 
              to="/contact" 
              className="font-medium bg-accent dark:bg-accent text-white px-4 py-1.5 rounded-md hover:bg-accent/90 dark:hover:bg-accent/90 transition-colors"
            >
              Contact
            </Link>
            
            {/* Theme Toggle Button */}
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary dark:hover:bg-secondary/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </nav>
          
          {/* Mobile Navigation Trigger */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-secondary dark:hover:bg-secondary/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full hover:bg-secondary dark:hover:bg-secondary/10 transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation Menu - Updated order with About next to Home */}
      {isMenuOpen && (
        <nav className="md:hidden py-4 px-4 bg-white dark:bg-dark-card shadow-lg animate-slide-in">
          <div className="flex flex-col gap-4">
            <Link 
              to="/" 
              className="py-2 hover:text-accent dark:hover:text-accent transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="py-2 hover:text-accent dark:hover:text-accent transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              to="/projects" 
              className="py-2 hover:text-accent dark:hover:text-accent transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </Link>
            <Link 
              to="/resume" 
              className="py-2 hover:text-accent dark:hover:text-accent transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Resume
            </Link>
            {/* <Link 
              to="/blogs" 
              className="py-2 hover:text-accent dark:hover:text-accent transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Blogs
            </Link> */}
            <Link 
              to="/contact" 
              className="py-2 bg-accent dark:bg-accent text-white px-4 rounded-md hover:bg-accent/90 dark:hover:bg-accent/90 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
