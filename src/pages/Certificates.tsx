
import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

const experienceData = {
  "senior-frontend": {
    title: "Senior Frontend Developer",
    company: "Tech Innovations Inc.",
    period: "January 2022 - Present",
    description: "Leading frontend development initiatives and driving technical excellence in a fast-paced SaaS environment.",
    responsibilities: [
      "Lead a team of 5 frontend developers in building a complex SaaS platform",
      "Implemented modern UI/UX practices resulting in 35% improved user engagement",
      "Optimized application performance, reducing load time by 40%",
      "Collaborated with design and backend teams to ensure seamless integration"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop",
        alt: "Team collaboration workspace",
        caption: "Leading development team meetings and code reviews"
      },
      {
        url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
        alt: "Code development environment",
        caption: "Working on complex SaaS platform architecture"
      },
      {
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
        alt: "Performance optimization dashboard",
        caption: "Analyzing and optimizing application performance metrics"
      }
    ]
  },
  "frontend": {
    title: "Frontend Developer",
    company: "Digital Solutions Group",
    period: "March 2020 - December 2021",
    description: "Focused on building responsive web applications and improving accessibility standards across multiple client projects.",
    responsibilities: [
      "Developed responsive web applications using React and TypeScript",
      "Improved site accessibility to meet WCAG 2.1 AA standards",
      "Participated in code reviews and mentored junior developers",
      "Created reusable component libraries to improve development efficiency"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop",
        alt: "Responsive web development",
        caption: "Building responsive applications with React and TypeScript"
      },
      {
        url: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop",
        alt: "Accessibility testing",
        caption: "Testing and implementing WCAG 2.1 AA compliance"
      }
    ]
  },
  "intern": {
    title: "In-Residence Intern",
    company: "Polygnan (Startup)",
    period: "Feb–Mar 2025",
    description: "Contributed to AI automation and no-code tool development in a fast-paced startup environment, gaining valuable experience in cross-functional collaboration and adaptive thinking.",
    responsibilities: [
      "Contributed to AI automation and no-code tool development in a fast-paced startup environment",
      "Participated in education model design focused on holistic learning approaches",
      "Gained real-world experience in cross-functional collaboration and adaptive thinking",
      "Developed skills in balancing professional and personal dynamics in a live-work environment"
    ],
    images: [
      {
        url: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&h=600&fit=crop",
        alt: "AI automation development",
        caption: "Working on AI automation and no-code tool development"
      },
      {
        url: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
        alt: "Education model design",
        caption: "Participating in education model design for holistic learning"
      },
      {
        url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
        alt: "Startup collaboration",
        caption: "Cross-functional collaboration in a fast-paced startup environment"
      }
    ]
  }
};

export default function Certificates() {
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "senior-frontend";
  const roleData = experienceData[role as keyof typeof experienceData];
  const [expandedImage, setExpandedImage] = useState<{ url: string; alt: string; caption: string } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpandedImage(null);
      }
    };

    if (expandedImage) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [expandedImage]);

  if (!roleData) {
    return (
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Role not found</h1>
            <Link to="/resume" className="text-accent hover:text-accent/80">
              Back to Resume
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Image Modal Overlay */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 animate-fade-in"
          onClick={() => setExpandedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] p-4">
            <button
              onClick={() => setExpandedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X size={24} />
            </button>
            <img
              src={expandedImage.url}
              alt={expandedImage.alt}
              className="max-w-full max-h-full object-contain rounded-lg animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4 rounded-b-lg">
              <p className="text-sm text-center">{expandedImage.caption}</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-16 section reveal">
          <Link 
            to="/resume" 
            className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Resume
          </Link>
          <h1 className="text-4xl font-bold mb-4">Work Experience</h1>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-accent">{roleData.title}</h2>
            <p className="text-muted-foreground">{roleData.company}</p>
            <p className="text-sm text-muted-foreground">{roleData.period}</p>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl">
            {roleData.description}
          </p>
        </header>

        {/* Work Experience Details */}
        <section className="mb-16 section">
          <div className="bg-card dark:bg-dark-card rounded-xl p-8 border border-border dark:border-dark-border">
            <h3 className="text-2xl font-bold mb-6">Key Responsibilities</h3>
            <ul className="space-y-3">
              {roleData.responsibilities.map((responsibility, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-muted-foreground">{responsibility}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Experience Images Section */}
        <section className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {roleData.images.map((image, index) => (
              <div 
                key={index}
                className="bg-card dark:bg-dark-card rounded-xl overflow-hidden section border border-border dark:border-dark-border hover:shadow-lg transition-shadow"
              >
                <div 
                  className="aspect-video bg-secondary dark:bg-secondary/20 flex items-center justify-center overflow-hidden cursor-pointer"
                  onClick={() => setExpandedImage(image)}
                >
                  <img 
                    src={image.url} 
                    alt={image.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <p className="text-sm text-muted-foreground">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-16 text-center section">
          <h3 className="text-2xl font-bold mb-4">Want to learn more about this experience?</h3>
          <p className="text-muted-foreground mb-6">
            I'd be happy to discuss the details of my work, the challenges I faced, 
            and the solutions I implemented during this role.
          </p>
          <Link 
            to="/contact"
            className="bg-accent hover:bg-accent/90 text-white font-medium py-3 px-6 rounded-md transition-colors inline-flex items-center justify-center"
          >
            Get in Touch
          </Link>
        </div>
      </div>
      <ScrollReveal />
      </div>
    </>
  );
}
