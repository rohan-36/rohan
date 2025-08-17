import { Link } from "react-router-dom";
import { useTheme } from "./ThemeProvider";

export function Footer() {
  const { theme } = useTheme();
  
  return <footer className="bg-secondary/20 dark:bg-secondary/10 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <img 
                src={theme === "dark" ? "/darkfavicon.png" : "/favicon.png"} 
                alt="Portfolio" 
                className="h-10 w-10" 
              />
              Rohan
            </h3>
            <p className="text-muted-foreground mb-4">Creating digital experiences with focus on design and functionality.</p>
            <div className="flex space-x-4">
              <a href="https://github.com/rohan-sm/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a href="https://www.linkedin.com/in/rohan-s-m" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="https://www.instagram.com/__rohan_sm__" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-accent transition-colors">Projects</Link>
              </li>
              <li>
                <Link to="/blogs" className="hover:text-accent transition-colors">Blogs</Link>
              </li>
              {/* <li>
                <Link to="/about" className="hover:text-accent transition-colors">About</Link>
              </li> */}
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors">Contact</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <address className="not-italic">
              <p className="mb-2">Email: <a href="mailto:mait.to.rohan36@gmail.com" className="hover:text-accent transition-colors">mait.to.rohan36@gmail.com</a></p>
              <p className="mb-2">Location: Mysuru, Karnataka, India</p>
            </address>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border dark:border-dark-border">
          <p className="text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} Rohan S M. All rights reserved.
          </p>
        </div>
      </div>
    </footer>;
}