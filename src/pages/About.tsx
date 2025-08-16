import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Facebook, Github, Instagram, Linkedin, Twitter, X } from "lucide-react";
export default function About() {
  const navigate = useNavigate();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Handle escape key and body overflow for modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedInterest(null);
      }
    };

    if (selectedInterest) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedInterest]);

  // Function to open interest modal
  const openInterestModal = (interest: string) => {
    setSelectedInterest(interest);
  };

  // Interest details data
  const interestDetails = {
    reading: {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>,
      name: "Reading"
    },
    photography: {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
          <circle cx="12" cy="13" r="3"></circle>
        </svg>,
      name: "Photography"
    },
    hiking: {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
          <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
        </svg>,
      name: "Hiking"
    },
    music: {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M9 18V5l12-2v13"></path>
          <circle cx="6" cy="18" r="3"></circle>
          <circle cx="18" cy="16" r="3"></circle>
        </svg>,
      name: "Music"
    },
    gaming: {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
          <line x1="6" y1="6" x2="6.01" y2="6"></line>
          <line x1="6" y1="18" x2="6.01" y2="18"></line>
        </svg>,
      name: "Gaming"
    },
    talkingToAnimals: {
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3"></path>
          <path d="M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3"></path>
          <circle cx="12" cy="9" r="1"></circle>
          <path d="M14.5 9.5c-.5.5-1.5.5-2 0"></path>
          <path d="M10 14l-.5.5c-.5.5-1.5.5-2 0s-.5-1.5 0-2l.5-.5"></path>
          <path d="M16 14l.5.5c.5.5 1.5.5 2 0s.5-1.5 0-2l-.5-.5"></path>
        </svg>,
      name: "Talking to Animals"
    }
  };

  // Interest details data for modal
  const interestData: Record<string, {
    title: string;
    description: string;
    details: string[];
    image: string;
    gallery: { image: string; caption: string; }[];
  }> = {
    talkingToAnimals: {
      title: "Talking to Animals",
      description: "I have this weird but fascinating hobby of talking to animals. Whether it's street dogs, cats, birds, or any creature I encounter, I find myself having conversations with them.",
      details: [
        "Street Dog Conversations",
        "Cat Whispering Sessions", 
        "Bird Chat Expert",
        "Animal Communication Enthusiast"
      ],
      image: "https://images.unsplash.com/photo-1548681528-6a5c45b66b42?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Deep conversations with street dogs who always seem to understand my daily struggles and offer silent wisdom."
        },
        {
          image: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80", 
          caption: "Cats are excellent listeners and provide the best therapy sessions with their purrs and judgmental stares."
        },
        {
          image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Birds are surprisingly good at giving life advice, especially when you're feeling overwhelmed with code debugging."
        }
      ]
    },
    reading: {
      title: "Avid Reader",
      description: "Books have been my companions since childhood. I enjoy diving into different worlds, gaining new perspectives, and expanding my knowledge through reading.",
      details: [
        "Science Fiction Novels",
        "Technical Documentation",
        "Philosophy Books",
        "Biographies of Tech Pioneers"
      ],
      image: "https://images.unsplash.com/photo-1513001900722-370f803f498d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "My collection of science fiction novels that transport me to different worlds and future possibilities."
        },
        {
          image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Technical books and documentation that keep me updated with the latest developments in technology."
        }
      ]
    },
    photography: {
      title: "Photography",
      description: "Capturing moments through my lens allows me to see the world differently. Photography has taught me to appreciate details and find beauty in ordinary scenes.",
      details: [
        "Street Photography",
        "Urban Architecture",
        "Night Scenes",
        "Tech Conference Documentation"
      ],
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1164&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Street photography captures the essence of urban life and the stories of people in their natural environment."
        },
        {
          image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Urban architecture photography showcasing the geometric beauty and design of modern buildings."
        }
      ]
    },
    hiking: {
      title: "Hiking Adventures",
      description: "Exploring trails and reaching summits gives me a sense of accomplishment and connection with nature. Hiking helps me clear my mind and find inspiration.",
      details: [
        "Weekend Trail Explorer",
        "National Parks Enthusiast",
        "Summit Seeker",
        "Nature Photography on Trails"
      ],
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Mountain summits offer breathtaking views and a sense of accomplishment after challenging climbs."
        },
        {
          image: "https://images.unsplash.com/photo-1464822759844-d150baec843a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Forest trails provide peaceful moments and connection with nature away from city life."
        }
      ]
    },
    music: {
      title: "Music Production",
      description: "Creating music is both a technical challenge and an artistic expression. I enjoy experimenting with different sounds and genres.",
      details: [
        "Electronic Music Production",
        "Sound Design",
        "Mixing and Mastering",
        "Collaborative Projects"
      ],
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "My home studio setup where I create electronic music and experiment with different sounds."
        },
        {
          image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Collaborative music projects that bring together different artists and creative perspectives."
        }
      ]
    },
    gaming: {
      title: "Gaming Enthusiast",
      description: "Gaming has been a passion since childhood. I enjoy both playing and analyzing games from a design and technical perspective.",
      details: [
        "Strategy Games",
        "RPG Adventures",
        "Indie Game Discovery",
        "Game Design Analysis"
      ],
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "My gaming setup where I explore different worlds and challenge my strategic thinking."
        },
        {
          image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Indie games that showcase innovative design and creative storytelling approaches."
        }
      ]
    }
  };
  return (
    <>
      {/* Interest Detail Modal */}
      {selectedInterest && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fade-in p-4"
          onClick={() => setSelectedInterest(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] bg-card dark:bg-dark-card rounded-xl overflow-hidden animate-scale-in overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedInterest(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10 bg-background/80 rounded-full p-2"
            >
              <X size={20} />
            </button>
            
            {interestData[selectedInterest] && (
              <>
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={interestData[selectedInterest].image}
                    alt={interestData[selectedInterest].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-8">
                  <h2 className="text-3xl font-bold mb-4">{interestData[selectedInterest].title}</h2>
                  <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                    {interestData[selectedInterest].description}
                  </p>
                  
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold mb-4">Key Aspects:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {interestData[selectedInterest].details.map((detail, index) => (
                        <div 
                          key={index}
                          className="flex items-center gap-3 p-3 bg-secondary/20 dark:bg-secondary/10 rounded-lg"
                        >
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="font-medium">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Gallery:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {interestData[selectedInterest].gallery.map((item, index) => (
                        <div key={index} className="space-y-3">
                          <img 
                            src={item.image} 
                            alt={`${interestData[selectedInterest].title} - ${index + 1}`}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          <p className="text-sm text-muted-foreground italic">{item.caption}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      
      {/* Standard background for non-home pages */}
      <div className="standard-bg"></div>
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <header className="mb-16 section reveal">
            <h1 className="text-4xl font-bold mb-6">About Me</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              Get to know me better — my background, interests, and what drives me in my professional journey.
            </p>
          </header>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
            <div className="lg:col-span-1 section">
              <div className="sticky top-28">
                <div className="rounded-xl overflow-hidden mb-8 relative flex justify-center lg:justify-start profile-image-container">
                  {!imageLoaded && <div className="w-full h-64 bg-secondary/20 animate-pulse flex items-center justify-center">
                      <div className="text-muted-foreground">Loading...</div>
                    </div>}
                  <img src="/lovable-uploads/816ab489-fd4d-4e25-a89f-0a86af15d13e.png" alt="John Doe profile" className={`w-full h-auto object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} loading="eager" onLoad={() => setImageLoaded(true)} onError={() => setImageLoaded(true)} />
                </div>
                
                <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md mb-8 text-center lg:text-left">
                  <h2 className="text-2xl font-bold mb-2">Rohan S M</h2>
                  <p className="text-accent font-medium mb-4">Frontend Developer & Designer</p>
                  
                  <div className="flex flex-col gap-3 text-muted-foreground items-center lg:items-start">
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        <polyline points="9 22 9 12 15 12 15 22"></polyline>
                      </svg>
                      <span>Mysuru, India</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                      <span>+91 6364417363</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      <span>mail.to.rohan36@gmail.com</span>
                    </div>
                  </div>
                  
                  {/* Enhanced social media links with proper icons */}
                  <div className="mt-6 grid grid-cols-5 gap-4 justify-center lg:justify-start">
                    <a href="https://github.com/rohan-sm/" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center h-10 w-10 rounded-full bg-secondary/50 hover:bg-accent/20 hover:text-accent transition-colors">
                      <Github size={20} />
                    </a>
                    <a href="https://www.linkedin.com/in/rohan-s-m" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center h-10 w-10 rounded-full bg-secondary/50 hover:bg-accent/20 hover:text-accent transition-colors">
                      <Linkedin size={20} />
                    </a>
                    <a href="https://www.instagram.com/__rohan_sm__" target="_blank" rel="noopener noreferrer" className="flex justify-center items-center h-10 w-10 rounded-full bg-secondary/50 hover:bg-accent/20 hover:text-accent transition-colors">
                      <Instagram size={20} />
                    </a>
                  </div>
                </div>
                
                <div className="text-center">
                  <Link to="/contact" className="bg-accent hover:bg-accent/90 text-white font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center justify-center w-full">
                    Contact Me
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2">
              {/* Bio Section */}
              <section className="mb-16 section">
                <h2 className="text-2xl font-bold mb-6">My Story</h2>
                
                <div className="space-y-6">
                  <p>I’m Rohan S M, a Computer Science undergrad from PESCE Mandya, Karnataka. I didn’t enter engineering with a spark—but somewhere along the way, curiosity lit the fire. I began in December 2022, navigating it like most students: following the rules. But the deeper I got, the more I realized tech isn’t just about code or grades—it’s about making things speak, solving real-world problems, and building tools that simplify life.</p>
                  
                  <p>My journey took shape when I understood that UI isn’t for beauty, it’s for clarity; AI isn’t for play, it’s for speed and impact. That clarity drove me to explore FastAPI, DevOps, cybersecurity, and even operating systems—not in isolation, but together. I don’t chase certifications; I chase understanding. I love taking messy problems and translating them into structured systems that people can actually use.</p>
                  
                  <p>I don’t just chase deadlines—I race them. I like my work clean, my design loud in silence, and my results too obvious to ignore. I believe good work doesn’t need a mic, it just needs to work. Fast, focused, and built with intent—that’s how I roll.</p>
                  
                  <blockquote className="border-l-4 border-accent pl-4 italic py-2">
                    "The details are not the details. They make the design."
                    <footer className="text-sm text-muted-foreground mt-2">— Rohan S M</footer>
                  </blockquote>
                  
                  <p>
                    Outside of work, I enjoy hiking, photography, and contributing to open-source 
                    projects. I'm also an avid reader and enjoy attending tech conferences and 
                    meetups to stay connected with the developer community.
                  </p>
                </div>
              </section>
              
              {/* Values Section */}
              <section className="mb-16 section">
                <h2 className="text-2xl font-bold mb-6">My Values</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Playful Engineering</h3>
                    <p className="text-muted-foreground">For me, engineering is like gameplay — full of discovery, trial, and clever shortcuts. I work best when I’m having fun with the process, exploring new tools, breaking things just to fix them better, and building stuff that makes people go, “Oh, that’s neat!”</p>
                  </div>
                  
                  <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Make It Speak Human</h3>
                    <p className="text-muted-foreground">I believe tech should feel like a conversation, not a puzzle. Whether it’s a CLI dashboard, a blog, or a backend API, I build with the mindset that the simplest tool that solves the problem wins. If it doesn’t make sense to the user, it’s not finished yet.</p>
                  </div>
                  
                  <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Attention to Detail</h3>
                    <p className="text-muted-foreground">
                      I believe that the small details often make the biggest difference in user 
                      experience. I take pride in crafting polished, thoughtful interfaces down 
                      to the smallest element.
                    </p>
                  </div>
                  
                  <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md">
                    <h3 className="text-xl font-semibold mb-4">Integrity Over Optics</h3>
                    <p className="text-muted-foreground">Titles, trends, or shiny features don’t move me—outcomes do. Whether I’m organizing a blood drive, mentoring juniors, or testing a machine learning model, I show up honestly, follow through, and care deeply about the real impact of what I build or support.</p>
                  </div>
                </div>
              </section>
              
              {/* Milestones Preview Section */}
              <section className="mb-16 section">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold">Milestones</h2>
                  <Link to="/milestones" className="text-accent hover:text-accent/80 font-medium inline-flex items-center transition-colors">
                    View All
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-accent/10 p-3 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">Organizer of 19th ISTE Student State Convention</h3>
                        <p className="text-muted-foreground">Sept 2024 - Jan 2025</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground">
                      Led the organization of the 19th ISTE Student State Convention, coordinating multiple teams 
                      and managing logistics for a large-scale educational event.
                    </p>
                  </div>
                  
                  <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-md">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-accent/10 p-3 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                          <polyline points="7 10 12 15 17 10"></polyline>
                          <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">Volunteer in Hacksprint 4.0</h3>
                        <p className="text-muted-foreground">Sept 2024 - Jan 2025</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground">
                      Volunteered for Hacksprint 4.0, contributing to hackathon organization 
                      and supporting participants in their innovative project development.
                    </p>
                  </div>
                </div>
              </section>
              
              {/* Interests Section - reverted to previous version with click navigation */}
              <section className="section">
                <h2 className="text-2xl font-bold mb-6">My Interests</h2>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {/* Clickable interest cards */}
                  {Object.entries(interestDetails).map(([key, value]) => <div key={key} className="bg-card dark:bg-dark-card rounded-xl p-4 text-center shadow-md hover:border hover:border-accent/30 transition-all cursor-pointer" onClick={() => openInterestModal(key)}>
                      <div className="flex flex-col items-center justify-center gap-2 p-2">
                        <div className="flex justify-center mb-2">
                          {value.icon}
                        </div>
                        <h3 className="text-sm font-medium">{value.name}</h3>
                      </div>
                    </div>)}
                </div>
              </section>
            </div>
          </div>
        </div>
        <ScrollReveal />
      </div>
    </>
  );
}