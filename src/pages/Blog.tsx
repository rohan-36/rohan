
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";

// Sample blog posts data
const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tips for New Developers",
    excerpt: "Starting your journey as a developer can be overwhelming. Here are 10 tips to help you navigate the path.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.",
    date: "May 10, 2023",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80",
    author: "Rohan S M",
    category: "Career",
    tags: ["beginners", "career advice", "programming"],
    slug: "/blogs/essential-tips"
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    excerpt: "React Hooks have revolutionized the way we write React components. Let's dive into what makes them so powerful.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.",
    date: "April 20, 2023",
    image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    author: "Rohan S M",
    category: "React",
    tags: ["react", "hooks", "javascript", "frontend"],
    slug: "/blogs/react-hooks"
  },
  {
    id: 3,
    title: "The Future of Web Development",
    excerpt: "Explore the emerging trends and technologies that will shape the future of web development.",
    content: "Lorem ipsum dolor sit amet,consectetur adipiscing elit. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.",
    date: "March 15, 2023",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    author: "Rohan S M",
    category: "Web Development",
    tags: ["web development", "future", "trends", "technology"],
    slug: "/blogs/future-web-dev"
  },
  {
    id: 4,
    title: "Building Accessible Web Applications",
    excerpt: "Learn best practices for creating inclusive and accessible web experiences that work for everyone.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.",
    date: "February 28, 2023",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80",
    author: "Rohan S M",
    category: "Accessibility",
    tags: ["accessibility", "a11y", "inclusive design", "web standards"],
    slug: "/blogs/accessibility"
  },
  {
    id: 5,
    title: "CSS Grid vs Flexbox: When To Use Each",
    excerpt: "A comprehensive guide to understanding the differences between CSS Grid and Flexbox and determining the best use cases for each.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.",
    date: "January 15, 2023",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    author: "Rohan S M",
    category: "CSS",
    tags: ["css", "flexbox", "grid", "layout"],
    slug: "/blogs/css-grid-vs-flexbox"
  },
  {
    id: 6,
    title: "Getting Started with TypeScript",
    excerpt: "A beginner-friendly introduction to TypeScript and how it can improve your JavaScript development experience.",
    content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl. Sed euismod, urna eu tincidunt tincidunt, nisl nisl aliquam nisl, eu aliquam nisl nisl eu nisl.",
    date: "December 10, 2022",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    author: "Rohan S M",
    category: "TypeScript",
    tags: ["typescript", "javascript", "programming", "beginners"],
    slug: "/blogs/typescript-intro"
  }
];

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-16 section reveal">
          <h1 className="text-4xl font-bold mb-6">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Insights, tutorials, and thoughts on web development, design, and technology.
          </p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.id} 
              className="bg-card dark:bg-dark-card rounded-xl overflow-hidden shadow-md card-hover section"
            >
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-secondary dark:bg-secondary/20 rounded-md text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-sm text-muted-foreground">{post.date}</span>
                </div>
                
                <h2 className="text-xl font-semibold mb-3">
                  {post.title}
                </h2>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {post.tags.slice(0, 3).map((tag, index) => (
                    <span 
                      key={index}
                      className="px-2 py-0.5 bg-secondary/50 dark:bg-secondary/10 rounded-full text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{post.author}</span>
                  <Link 
                    to={post.slug}
                    className="text-accent hover:text-accent/80 font-medium inline-flex items-center transition-colors text-sm"
                  >
                    Read More
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ScrollReveal />
    </div>
  );
}
