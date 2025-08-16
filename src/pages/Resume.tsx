import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Eye, Download } from "lucide-react";
import jsPDF from 'jspdf';
export default function Resume() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const downloadCV = () => {
    const doc = new jsPDF();

    // Add some basic content to make it not completely empty
    doc.setFontSize(20);
    doc.text('Curriculum Vitae', 20, 20);
    doc.setFontSize(12);
    doc.text('Name: [Your Name]', 20, 40);
    doc.text('Email: [Your Email]', 20, 50);
    doc.text('Phone: [Your Phone]', 20, 60);
    doc.text('Address: [Your Address]', 20, 70);

    // Save the PDF
    doc.save('CV.pdf');
  };
  return <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-16 section reveal">
          <h1 className="text-4xl font-bold mb-6">Resume</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">I’m a curious engineer who believes in building things that feel right—tools that speak human, work fast, and solve real problems. I approach tech with playful focus and practical intent. Feel free to download my resume—it's packed with punchlines, projects, and just enough proof that I’m not your average “Jack of all trades.”</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <button onClick={downloadCV} className="bg-accent hover:bg-accent/90 text-white font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center justify-center">
              <Download size={16} className="mr-2" />
              Download CV
            </button>
            <Link to="/contact" className="border border-border dark:border-dark-border hover:bg-secondary dark:hover:bg-secondary/10 font-medium py-2 px-6 rounded-md transition-colors inline-flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              Contact Me
            </Link>
          </div>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Experience Section */}
            <section className="mb-16 section">
              <h2 className="text-2xl font-bold mb-8 pb-2 border-b border-border dark:border-dark-border">
                Professional Experience
              </h2>
              
              <div className="space-y-12">
                <div className="relative pl-8 border-l-2 border-accent/30">
                  <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px] top-1 border-2 border-background dark:border-dark-background"></div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold">In-Residence Intern</h3>
                      <Link to="/certificates?role=intern" className="text-accent hover:text-accent/80 transition-colors" title="View certificates for this role">
                        <Eye size={16} />
                      </Link>
                    </div>
                    <p className="text-accent font-medium">Polygnan (Startup)</p>
                    <p className="text-sm text-muted-foreground mb-4">Feb–Mar 2025</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Contributed to AI automation and no-code tool development in a fast-paced startup environment</li>
                      <li>Participated in education model design focused on holistic learning approaches</li>
                      <li>Gained real-world experience in cross-functional collaboration and adaptive thinking</li>
                      <li>Developed skills in balancing professional and personal dynamics in a live-work environment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
            
            {/* Education Section */}
            <section className="mb-16 section">
              <h2 className="text-2xl font-bold mb-8 pb-2 border-b border-border dark:border-dark-border">
                Education
              </h2>
              
              <div className="space-y-12">
                <div className="relative pl-8 border-l-2 border-accent/30">
                  <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px] top-1 border-2 border-background dark:border-dark-background"></div>
                  <div>
                    <h3 className="text-xl font-semibold">B.E. in Computer Science</h3>
                    <p className="text-accent font-medium">P.E.S College of Engineering, Mandya</p>
                    <p className="text-sm text-muted-foreground mb-4">December 2022 - Present</p>
                    <p className="text-muted-foreground">
                      CGPA: 8.35. Currently pursuing Bachelor of Engineering in Computer Science with focus on 
                      software development, data structures, algorithms, and modern programming paradigms.
                    </p>
                  </div>
                </div>
                
                <div className="relative pl-8 border-l-2 border-accent/30">
                  <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px] top-1 border-2 border-background dark:border-dark-background"></div>
                  <div>
                    <h3 className="text-xl font-semibold">Pre-University (KSEEB)</h3>
                    <p className="text-accent font-medium">Sri Jayachamarajendra PU College, Mysuru</p>
                    <p className="text-sm text-muted-foreground mb-4">2020 - 2022</p>
                    <p className="text-muted-foreground">
                      Overall Percentage: 90.08%. Completed Pre-University education with distinction in Science stream,
                      building strong foundation in Mathematics, Physics, and Chemistry.
                    </p>
                  </div>
                </div>
                
                <div className="relative pl-8 border-l-2 border-accent/30">
                  <div className="absolute w-4 h-4 bg-accent rounded-full -left-[9px] top-1 border-2 border-background dark:border-dark-background"></div>
                  <div>
                    <h3 className="text-xl font-semibold">SSLC (CBSE)</h3>
                    <p className="text-accent font-medium">Citizens Public School, Nanjangud</p>
                    <p className="text-sm text-muted-foreground mb-4">2019 - 2020</p>
                    <p className="text-muted-foreground">
                      Overall Percentage: 82.5%. Completed secondary education with good academic performance
                      and developed interest in technology and programming.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
          
          <div className="lg:col-span-1">
            {/* Skills Section */}
            <section className="mb-16 bg-card dark:bg-dark-card rounded-xl p-6 section">
              <h2 className="text-2xl font-bold mb-6">Technical Skills</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium mb-3">Programming Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {["C", "C++", "Python", "SQL", "HTML", "CSS"].map((skill, index) => <span key={index} className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-sm font-medium">
                        {skill}
                      </span>)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Databases & Frameworks</h3>
                  <div className="flex flex-wrap gap-2">
                    {["MySQL", "FastAPI"].map((skill, index) => <span key={index} className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-sm font-medium">
                        {skill}
                      </span>)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Operating Systems</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Windows", "Linux"].map((skill, index) => <span key={index} className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-sm font-medium">
                        {skill}
                      </span>)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Development Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {["VS Code", "Git", "GitHub", "Cursor", "PyCharm"].map((skill, index) => <span key={index} className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-sm font-medium">
                        {skill}
                      </span>)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-3">Other Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Canva", "GPT", "MS Office", "Jira", "Trello", "Slack"].map((skill, index) => <span key={index} className="px-3 py-1 bg-secondary dark:bg-secondary/20 rounded-full text-sm font-medium">
                        {skill}
                      </span>)}
                  </div>
                </div>
              </div>
            </section>
            
            {/* Languages Section */}
            <section className="mb-16 bg-card dark:bg-dark-card rounded-xl p-6 section">
              <h2 className="text-2xl font-bold mb-6">Languages</h2>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">English</span>
                    <span className="text-sm text-muted-foreground">Fluent</span>
                  </div>
                  <div className="w-full bg-secondary dark:bg-secondary/20 rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{
                    width: '95%'
                  }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">Kannada</span>
                    <span className="text-sm text-muted-foreground">Mother Tongue</span>
                  </div>
                  <div className="w-full bg-secondary dark:bg-secondary/20 rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{
                    width: '100%'
                  }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">Hindi</span>
                    <span className="text-sm text-muted-foreground">Fluent</span>
                  </div>
                  <div className="w-full bg-secondary dark:bg-secondary/20 rounded-full h-2">
                    <div className="bg-accent h-2 rounded-full" style={{
                    width: '90%'
                  }}></div>
                  </div>
                </div>
              </div>
            </section>
            
            {/* Certifications Section */}
            <section className="bg-card dark:bg-dark-card rounded-xl p-6 section">
              <h2 className="text-2xl font-bold mb-6">Certifications</h2>
              
              <ul className="space-y-4">
                <li className="flex flex-col">
                  <span className="font-medium">C/C++ Programming Certificate</span>
                  <span className="text-sm text-muted-foreground">V4 Tech</span>
                </li>
                
                <li className="flex flex-col">
                  <span className="font-medium">Introduction to Networking for Cyber Security</span>
                  <span className="text-sm text-muted-foreground">Zscaler</span>
                </li>
              </ul>
            </section>
            
          </div>
        </div>
      </div>
      <ScrollReveal />
    </div>;
}