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
                  <div className="flex space-x-4">
                    <a href="https://github.com/rohan-sm/" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-accent transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                    <a href="https://www.linkedin.com/in/rohan-s-m" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-accent transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                    </a>
                    <a href="https://www.instagram.com/__rohan_sm__" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-anchor transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                    </a>
                    <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="bg-secondary dark:bg-secondary/20 p-3 rounded-full hover:text-accent transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path></svg>
                    </a>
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