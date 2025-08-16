import { Link } from "react-router-dom";
import { useState } from "react";
export function AboutPreview() {
  const [imageLoaded, setImageLoaded] = useState(false);
  return <section className="py-20" id="about-preview">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        
        <div className="bg-card/90 backdrop-blur-sm border border-border rounded-xl p-6 md:p-10 max-w-3xl mx-auto shadow-lg">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/3">
              {!imageLoaded && <div className="rounded-lg w-full h-48 md:h-auto md:aspect-square bg-secondary/20 animate-pulse flex items-center justify-center">
                  <div className="text-muted-foreground text-sm">Loading...</div>
                </div>}
              <img src="/lovable-uploads/816ab489-fd4d-4e25-a89f-0a86af15d13e.png" alt="Profile" className={`rounded-lg w-full h-auto object-cover shadow-md transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} loading="lazy" onLoad={() => setImageLoaded(true)} onError={() => setImageLoaded(true)} />
            </div>
            
            <div className="w-full md:w-2/3">
              <h3 className="text-xl font-semibold mb-3">Rohan S M</h3>
              <p className="text-muted-foreground mb-6">I'm a curious builder with a self-starter mindset, shaped by experiments, small wins, and lessons from doing. I create with intention — learning through every challenge, driven by simplicity, growth, and real-world progress.</p>
              
              <blockquote className="border-l-4 border-accent pl-4 italic mb-6">
                "Design is not just what it looks like and feels like. Design is how it works."
                <footer className="text-sm text-muted-foreground mt-2">— Steve Jobs</footer>
              </blockquote>
              
              <Link to="/about" className="text-accent hover:text-accent/80 font-medium inline-flex items-center transition-colors">
                Read More About Me
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>;
}