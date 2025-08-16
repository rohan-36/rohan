
import { useState, useEffect, useCallback, memo } from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

export const Hero = memo(function Hero() {
  const [glowActive, setGlowActive] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Optimized image load handler
  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
  }, []);

  // Glow effect interval - increased to 15 seconds with 5 second glow duration
  useEffect(() => {
    const interval = setInterval(() => {
      setGlowActive(true);
      setTimeout(() => setGlowActive(false), 5000); // 5 second glow duration
    }, 15000); // 15 second total cycle (5s glow + 10s rest)

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-[85vh] flex flex-col justify-center pt-20 md:pt-24 relative">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-wider uppercase lg:text-7xl">
              INIT:<br />
              <span className="text-accent">ROHAN.S.M</span>
            </h1>
            <h2 className="text-xl sm:text-2xl font-medium text-muted-foreground mb-6 tracking-wide md:text-3xl">Explorer : : Builder : : Self-Starter</h2>
            <p className="text-base mb-8 max-w-lg font-normal sm:text-lg">
              &lt;executing_code&gt;<br />
              Building fast, minimal web systems using FastAPI.Exploring DevOps, cybersecurity, and real-world AI use cases.<br />
              On a mission to design intuitive, accessible tools that actually work.<br />
              Learning by building — one small build at a time<br />
              &lt;/executing_code&gt;
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link to="/projects" className="bg-accent hover:bg-accent/90 text-white font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center justify-center uppercase tracking-wider">
                View_Projects
              </Link>
              <Link to="/resume" className="border border-border dark:border-dark-border hover:bg-secondary dark:hover:bg-secondary/10 font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center justify-center uppercase tracking-wider">
                Resume
              </Link>
              <a href="mailto:mait.to.rohan36@gmail.com" className="border border-border dark:border-dark-border hover:bg-secondary dark:hover:bg-secondary/10 font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center justify-center uppercase tracking-wider">
                <Mail className="w-4 h-4 mr-2" />
                Contact
              </a>
            </div>
            
            {/* Social Media Links */}
            <div className="flex gap-4 mt-2">
              <a href="https://github.com/rohan-sm/" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/30 hover:bg-accent/20 transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/rohan-s-m" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/30 hover:bg-accent/20 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/__rohan_sm__" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-secondary/30 hover:bg-accent/20 transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
           <div className="order-1 lg:order-2 flex justify-start lg:justify-center items-center relative lg:ml-8 min-h-[400px] lg:min-h-[500px]">
             <div className={`profile-frame ${glowActive ? 'profile-frame-glow' : ''} bg-gradient-to-br from-accent to-accent/30 rounded-full p-1.5 shadow-[0_0_20px_rgba(255,165,0,0.5)] hover:shadow-[0_0_30px_rgba(255,165,0,0.7)] transition-all duration-300`}>
               {!imageLoaded && (
                 <div className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-secondary/20 animate-pulse flex items-center justify-center">
                   <div className="text-muted-foreground">Loading...</div>
                 </div>
               )}
               <img 
                 alt="Profile" 
                 src="/lovable-uploads/334be1ed-0894-4f50-aec8-70d2a8d064b6.jpg" 
                 className={`w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} 
                 loading="eager" 
                 onLoad={handleImageLoad} 
                 onError={handleImageLoad}
                 fetchPriority="high"
               />
             </div>
           </div>
         </div>
       </div>
     </section>
   );
 });