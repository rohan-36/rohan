
import { useEffect, useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { X, ExternalLink, Github } from "lucide-react";

// Your actual projects
const projects = [
  {
    id: 1,
    title: "Telco Customer Churn Prediction",
    description: "Built a logistic regression model (AUC: 0.84) on 7K+ Telco records to predict customer churn. Applied preprocessing, scaling, and evaluation using Pandas and Scikit-learn. Identified key churn drivers like contract type, tech support, and tenure for business decisions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    technologies: ["Python", "Pandas", "Scikit-learn", "Logistic Regression", "Data Analysis"],
    link: "https://github.com/rohan-sm/churn-analysis/tree/main",
    github: "https://github.com/rohan-sm/churn-analysis/tree/main"
  },
  {
    id: 2,
    title: "ERP Portal for College",
    description: "Built a college ERP system using the MERN stack with role-based access for students, faculty, and admins. Implemented features like attendance tracking, marks management, real-time chat, and secure login with JWT all designed with a responsive and user-friendly interface.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2126&q=80",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "Real-time Chat"],
    link: "https://github.com/rohan-sm/College-Erp",
    github: "https://github.com/rohan-sm/College-Erp"
  }
];

export default function Projects() {
  const [imagesLoaded, setImagesLoaded] = useState<{[key: number]: boolean}>({});
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    if (selectedProject) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  const handleImageLoad = (projectId: number) => {
    setImagesLoaded(prev => ({ ...prev, [projectId]: true }));
  };

  return (
    <>
      {/* Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fade-in p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="relative max-w-2xl w-full max-h-[90vh] bg-card dark:bg-dark-card rounded-xl overflow-hidden animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10 bg-background/80 rounded-full p-2"
            >
              <X size={20} />
            </button>
            
            <div className="relative h-64 overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">{selectedProject.title}</h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {selectedProject.description}
              </p>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3">Technologies Used:</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-4">
                <a 
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent hover:bg-accent/90 text-white font-medium py-2 px-4 rounded-md transition-colors flex items-center gap-2 flex-1 justify-center"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
                <a 
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-border dark:border-dark-border hover:bg-secondary dark:hover:bg-secondary/10 font-medium py-2 px-4 rounded-md transition-colors flex items-center gap-2 flex-1 justify-center"
                >
                  <Github size={16} />
                  Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-16 section reveal">
          <h1 className="text-4xl font-bold mb-6">My Projects</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Explore a collection of my latest work. Each project represents unique challenges
            and solutions in web development and design.
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article 
              key={project.id} 
              className="bg-card dark:bg-dark-card rounded-xl overflow-hidden shadow-md card-hover section cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative h-48 overflow-hidden">
                {!imagesLoaded[project.id] && (
                  <div className="w-full h-full bg-secondary/20 animate-pulse flex items-center justify-center">
                    <div className="text-muted-foreground text-sm">Loading...</div>
                  </div>
                )}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className={`w-full h-full object-cover transition-all duration-500 hover:scale-110 ${imagesLoaded[project.id] ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => handleImageLoad(project.id)}
                  onError={() => handleImageLoad(project.id)}
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.link, '_blank');
                    }}
                    className="bg-accent hover:bg-accent/90 text-white font-medium py-1.5 px-4 rounded-md transition-colors text-sm flex-1 text-center"
                  >
                    Live Demo
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(project.github, '_blank');
                    }}
                    className="border border-border dark:border-dark-border hover:bg-secondary dark:hover:bg-secondary/10 font-medium py-1.5 px-4 rounded-md transition-colors text-sm flex-1 text-center"
                  >
                    Source Code
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ScrollReveal />
      </div>
    </>
  );
}
