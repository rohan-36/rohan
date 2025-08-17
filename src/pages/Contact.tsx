import { useState, useEffect } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useToast } from "@/hooks/use-toast";
export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const webhookUrl = "https://n8nrohan.onrender.com/webhook-test/05237d0c-c45e-41ca-80f0-9386e285546a";
  const sendWebhook = async (eventType: string, data: any = {}) => {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        mode: "no-cors",
        body: JSON.stringify({
          eventType,
          timestamp: new Date().toISOString(),
          page: "contact",
          ...data,
        }),
      });
      return true;
    } catch (error) {
      console.error("Webhook error:", error);
      return false;
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    // Send webhook when visitor visits the page
    sendWebhook("page_visit", { page: "contact" });
  }, []);

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      case "email":
        if (!value.trim()) return "Email is required.";
        // simple email regex
        if (!/^\S+@\S+\.\S+$/.test(value)) return "Enter a valid email address.";
        return "";
      case "subject":
        if (!value.trim()) return "Subject is required.";
        if (value.trim().length < 3) return "Subject must be at least 3 characters.";
        if (value.trim().length > 100) return "Subject must be under 100 characters.";
        return "";
      case "message":
        if (!value.trim()) return "Message is required.";
        if (value.trim().length < 10) return "Message must be at least 10 characters.";
        return "";
      default:
        return "";
    }
  };

  const validateForm = (values: { name: string; email: string; subject: string; message: string }) => {
    const newErrors: { [key: string]: string } = {};
    (Object.keys(values) as Array<keyof typeof values>).forEach((key) => {
      const err = validateField(key, String(values[key]));
      if (err) newErrors[key] = err;
    });
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // live-validate this field
    const fieldError = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: fieldError,
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast({
        title: "Please fix the highlighted fields",
        description: Object.values(validationErrors)[0],
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    const ok = await sendWebhook("form_submission", {
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      contactFormData: formData,
    });

    if (ok) {
      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      setErrors({});
    } else {
      toast({
        title: "Failed to send message",
        description: "Please try again in a moment.",
        variant: "destructive",
      });
    }

    setIsSubmitting(false);
  };
  return <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-16 section reveal">
          <h1 className="text-4xl font-bold mb-6">Contact Me</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="section">
            <div className="bg-card dark:bg-dark-card rounded-xl p-8 shadow-md h-full">
              <h2 className="text-2xl font-bold mb-6">Get In Touch</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-medium mb-2">
                  Name
                </label>
                <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required aria-invalid={!!errors.name} className="w-full px-4 py-3 rounded-md border border-border dark:border-dark-border bg-background dark:bg-dark-background focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Your name" />
                {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block font-medium mb-2">
                  Email
                </label>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required aria-invalid={!!errors.email} className="w-full px-4 py-3 rounded-md border border-border dark:border-dark-border bg-background dark:bg-dark-background focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Your email address" />
                {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="block font-medium mb-2">
                  Subject
                </label>
                <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} required aria-invalid={!!errors.subject} className="w-full px-4 py-3 rounded-md border border-border dark:border-dark-border bg-background dark:bg-dark-background focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Message subject" />
                {errors.subject && <p className="mt-1 text-sm text-destructive">{errors.subject}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block font-medium mb-2">
                  Message
                </label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} aria-invalid={!!errors.message} className="w-full px-4 py-3 rounded-md border border-border dark:border-dark-border bg-background dark:bg-dark-background focus:outline-none focus:ring-2 focus:ring-accent resize-none" placeholder="Your message"></textarea>
                {errors.message && <p className="mt-1 text-sm text-destructive">{errors.message}</p>}
              </div>
              <button type="submit" disabled={isSubmitting} className={`bg-accent hover:bg-accent/90 text-white font-medium py-3 px-6 rounded-md transition-colors inline-flex items-center justify-center ${isSubmitting ? "opacity-80 cursor-not-allowed" : ""}`}>
                {isSubmitting ? <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </> : "Send Message"}
              </button>
            </form>
            </div>
          </div>
          
          <div className="section">
            <div className="bg-card dark:bg-dark-card rounded-xl p-8 shadow-md h-full">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Phone</h3>
                    <p className="text-muted-foreground">
                      <a href="tel:+11234567890" className="hover:text-accent transition-colors">+91 6364417363</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Email</h3>
                    <p className="text-muted-foreground">
                      <a href="mailto:mait.to.rohan36@gmail.com" className="hover:text-accent transition-colors">mait.to.rohan36@gmail.com</a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-accent/10 p-3 rounded-lg mt-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Location</h3>
                    <p className="text-muted-foreground">Mysuru, Karnataka, India - 570008</p>
                  </div>
                </div>
                
                <div className="border-t border-border dark:border-dark-border pt-6 mt-8">
                  <h3 className="text-lg font-semibold mb-4">Connect With Me</h3>
                  <div className="flex space-x-4 mb-6">
                    <a href="https://github.com/rohan-sm/" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-accent transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                    <a href="https://www.linkedin.com/in/rohan-s-m" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-accent transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                    <a href="https://www.instagram.com/__rohan_sm__" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-accent transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Available for new opportunities</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12,6 12,12 16,14"></polyline>
                      </svg>
                      <span>Response within 24 hours</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ScrollReveal />
    </div>;
}