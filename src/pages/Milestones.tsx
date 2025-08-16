
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowLeft } from "lucide-react";

export default function Milestones() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const milestones = [
    {
      id: 1,
      title: "Organizer of 19th ISTE Student State Convention",
      organization: "Treasure - YRCW, PESCE Mandya",
      date: "Sept 2024 - Jan 2025",
      description: "Led the organization of the 19th ISTE Student State Convention, coordinating multiple teams and managing logistics for a large-scale educational event that brought together students from across the state.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      category: "Leadership"
    },
    {
      id: 2,
      title: "Volunteer in Hacksprint 4.0",
      organization: "Tech Community Event",
      date: "June 2024",
      description: "Actively volunteered in Hacksprint 4.0, a major hackathon event, assisting participants, coordinating technical support, and helping organize various competition segments.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      ),
      category: "Volunteer"
    },
    {
      id: 3,
      title: "Started College Journey in Computer Science",
      organization: "P.E.S College of Engineering, Mandya",
      date: "December 2022",
      description: "Began my Bachelor's degree in Computer Science Engineering, currently maintaining a CGPA of 8.35 while actively participating in various technical and leadership activities.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
        </svg>
      ),
      category: "Education"
    },
    {
      id: 4,
      title: "Pre-University Excellence Achievement",
      organization: "Sri Jayachamarajendra PU College, Mysuru",
      date: "2020 - 2022",
      description: "Successfully completed Pre-University education with an outstanding overall percentage of 90.08%, laying a strong foundation for higher studies in computer science.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      ),
      category: "Achievement"
    },
    {
      id: 5,
      title: "SSLC Completion",
      organization: "Citizens Public School, Nanjangud",
      date: "2019 - 2020",
      description: "Completed secondary school education under CBSE board with an overall percentage of 82.5%, marking the beginning of my academic journey in science and technology.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
      ),
      category: "Education"
    }
  ];

  return (
    <>
      {/* Standard background for non-home pages */}
      <div className="standard-bg"></div>
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          {/* Back button */}
          <div className="mb-8">
            <Link 
              to="/about"
              className="inline-flex items-center text-accent hover:text-accent/80 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to About
            </Link>
          </div>

          <header className="mb-16 section reveal">
            <h1 className="text-4xl font-bold mb-6">My Milestones</h1>
            <p className="text-xl text-muted-foreground max-w-3xl">
              A journey through my professional achievements, certifications, and significant moments 
              that have shaped my career in web development and design.
            </p>
          </header>
          
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div 
                key={milestone.id}
                className="bg-card dark:bg-dark-card rounded-xl p-8 shadow-md section"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="bg-accent/10 p-4 rounded-xl">
                      {milestone.icon}
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-semibold mb-2">{milestone.title}</h3>
                        <p className="text-accent font-medium text-lg">{milestone.organization}</p>
                      </div>
                      <div className="flex flex-col md:items-end mt-2 md:mt-0">
                        <span className="text-lg font-medium">{milestone.date}</span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-accent/10 text-accent mt-2">
                          {milestone.category}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Call to action */}
          <div className="mt-16 text-center section">
            <h2 className="text-2xl font-bold mb-4">Want to be part of my next milestone?</h2>
            <p className="text-muted-foreground mb-6">
              I'm always looking for new opportunities to grow and create amazing projects.
            </p>
            <Link 
              to="/contact"
              className="bg-accent hover:bg-accent/90 text-white font-medium py-3 px-8 rounded-md transition-colors inline-flex items-center"
            >
              Let's Work Together
            </Link>
          </div>
        </div>
        <ScrollReveal />
      </div>
    </>
  );
}
