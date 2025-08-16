
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowLeft } from "lucide-react";

export default function InterestDetail() {
  const { interest } = useParams<{ interest: string }>();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  // Interest details data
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
        "Electronic Music Producer",
        "Ambient Sound Design",
        "Live Performance",
        "Synth Collection"
      ],
      image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1169&q=80",
      gallery: [
        {
          image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "My home studio setup with various synthesizers and equipment for creating electronic music."
        },
        {
          image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1287&q=80",
          caption: "Live performance setup bringing the studio sounds to life for audiences to experience."
        }
      ]
    }
  };
  
  const currentInterest = interest ? interestData[interest] : null;
  
  if (!currentInterest) {
    return (
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl font-bold mb-4">Interest not found</h1>
          <p className="mb-8">The interest you're looking for doesn't exist or has been moved.</p>
          <Link to="/about" className="bg-accent hover:bg-accent/90 text-white font-medium py-2 px-6 rounded-md">
            Return to About
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Standard background for non-home pages */}
      <div className="standard-bg"></div>
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <Link to="/about" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
            <ArrowLeft size={16} /> Back to About
          </Link>
          
          <header className="mb-12 section reveal">
            <h1 className="text-4xl font-bold mb-4">{currentInterest.title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              {currentInterest.description}
            </p>
          </header>
          
          {/* Book-style layout with highlights */}
          <div className="max-w-4xl mx-auto">
            {/* What I Do Section */}
            <section className="mb-16 section">
              <div className="bg-card dark:bg-dark-card rounded-xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold mb-8 text-center">What I Do</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentInterest.details.map((detail, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-accent/10 p-1.5 rounded-full mt-1 flex-shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                      <p className="text-lg">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Gallery Section - Book Style */}
            <section className="mb-16 section">
              <h2 className="text-3xl font-bold mb-8 text-center">My Journey</h2>
              
              <div className="space-y-12">
                {currentInterest.gallery.map((item, index) => (
                  <div key={index} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className="lg:w-1/2">
                      <div className="rounded-xl overflow-hidden shadow-xl">
                        <img 
                          src={item.image} 
                          alt={`${currentInterest.title} - Image ${index + 1}`}
                          className="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                    
                    <div className="lg:w-1/2">
                      <div className="bg-card dark:bg-dark-card rounded-xl p-6 shadow-lg">
                        <div className="border-l-4 border-accent pl-4">
                          <p className="text-lg leading-relaxed text-muted-foreground italic">
                            "{item.caption}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Hero Image Section */}
            <section className="mb-16 section">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src={currentInterest.image} 
                  alt={currentInterest.title} 
                  className="w-full h-96 object-cover"
                />
              </div>
            </section>
          </div>
          
          {/* Related interests section */}
          <section className="section">
            <h2 className="text-2xl font-bold mb-6">Explore Other Interests</h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {Object.entries(interestData)
                .filter(([key]) => key !== interest)
                .slice(0, 4)
                .map(([key, value]) => (
                  <Link 
                    key={key}
                    to={`/interests/${key}`}
                    className="bg-card dark:bg-dark-card rounded-xl p-4 text-center shadow-md hover:border hover:border-accent/30 transition-all"
                  >
                    <h3 className="font-medium">{value.title}</h3>
                  </Link>
                ))}
            </div>
          </section>
        </div>
        <ScrollReveal />
      </div>
    </>
  );
}
