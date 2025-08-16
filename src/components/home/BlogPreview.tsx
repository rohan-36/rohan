
import { Link } from "react-router-dom";

// Sample blog data
const blogPosts = [
  {
    id: 1,
    title: "10 Essential Tips for New Developers",
    excerpt: "Starting your journey as a developer can be overwhelming. Here are 10 tips to help you navigate the path.",
    date: "May 10, 2023",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80",
    slug: "/blogs/essential-tips"
  },
  {
    id: 2,
    title: "Understanding React Hooks",
    excerpt: "React Hooks have revolutionized the way we write React components. Let's dive into what makes them so powerful.",
    date: "April 20, 2023",
    image: "https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    slug: "/blogs/react-hooks"
  },
  {
    id: 3,
    title: "The Future of Web Development",
    excerpt: "Explore the emerging trends and technologies that will shape the future of web development.",
    date: "March 15, 2023",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    slug: "/blogs/future-web-dev"
  }
];

export function BlogPreview() {
  return (
    <section className="py-20" id="blog-preview">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-bold">Recent Articles</h2>
          {/* <Link 
            to="/blogs" 
            className="text-accent hover:text-accent/80 font-medium inline-flex items-center transition-colors"
          >
            View All
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link> */}
        </div>
        
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(0, 3).map((post) => (
            <article key={post.id} className="bg-card/90 backdrop-blur-sm border border-border rounded-xl overflow-hidden shadow-md card-hover">
              <Link to={post.slug}>
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-48 object-cover"
                />
              </Link>
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                <h3 className="text-xl font-semibold mb-3">
                  <Link to={post.slug} className="hover:text-accent transition-colors">
                    {post.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link 
                  to={post.slug}
                  className="text-accent hover:text-accent/80 font-medium inline-flex items-center transition-colors"
                >
                  Read More
                  <svg xmlns="http://www/w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div> */}
        
        <div className="text-center py-16">
          <h3 className="text-2xl font-semibold text-muted-foreground mb-4">Coming Soon</h3>
          <p className="text-muted-foreground">We're working on some amazing content. Stay tuned!</p>
        </div>
      </div>
    </section>
  );
}
