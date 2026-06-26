import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Section from './components/Section';
import LoadingScreen from './components/LoadingScreen';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Award, 
  Code2, 
  FileDown 
} from 'lucide-react';
import { PROJECTS, SKILLS, CERTIFICATIONS, RESUME_URL } from './constants';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const techWithIcons = [
    { name: 'Python', iconUrl: 'https://cdn.simpleicons.org/python/000000' },
    { name: 'PHP', iconUrl: 'https://cdn.simpleicons.org/php/000000' },
    { name: 'JavaScript', iconUrl: 'https://cdn.simpleicons.org/javascript/000000' },
    { name: 'React', iconUrl: 'https://cdn.simpleicons.org/react/000000' },
    { name: 'Django', iconUrl: 'https://cdn.simpleicons.org/django/000000' },
    { name: 'MySQL', iconUrl: 'https://cdn.simpleicons.org/mysql/000000' },
    { name: 'Docker', iconUrl: 'https://cdn.simpleicons.org/docker/000000' },
    { name: 'Arduino', iconUrl: 'https://cdn.simpleicons.org/arduino/000000' },
    { name: 'n8n', iconUrl: 'https://cdn.simpleicons.org/n8n/000000' },
    { name: 'TensorFlow', iconUrl: 'https://cdn.simpleicons.org/tensorflow/000000' },
    { name: 'Figma', iconUrl: 'https://cdn.simpleicons.org/figma/000000' },
    { name: 'Linux', iconUrl: 'https://cdn.simpleicons.org/linux/000000' },
  ];

  // Variants for the interactive cards
  const cardVariants: Variants = {
    initial: { backgroundColor: "rgba(255, 255, 255, 1)", borderColor: "rgba(0, 0, 0, 0.1)" },
    hover: { backgroundColor: "rgba(250, 250, 250, 1)", borderColor: "rgba(0, 0, 0, 1)" }
  };

  const previewVariants: Variants = {
    initial: { height: 0, opacity: 0, marginBottom: 0 },
    hover: { 
      height: 320, 
      opacity: 1, 
      marginBottom: 24,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Navbar />
        
        <main>
          <Hero />

          <Section id="about" title="About Me">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6 text-lg font-light leading-relaxed text-black/80">
                <p>
                  I am a Bachelor of Science in Information Technology college graduate at Cebu Technological University - Argao Campus, with a strong foundation in software development, cloud computing, and AI integration.
                  dedicated to developing high-impact technical solutions to businesses.
                </p>
                <p>
                  My expertise spans full-stack software development, intelligent workflow orchestration, 
                  and cloud-integrated hardware engineering. 
                  I specialize in deploying automated production pipelines, securing relational database architectures, 
                  and integrating real-time computer vision and language models to eliminate operational overhead.
                </p>
                
                <div className="pt-6">
                  <a 
                    href={RESUME_URL} 
                    download="Dean_Clyde_Villegas_Resume.pdf"
                    className="inline-flex items-center space-x-3 border-b-2 border-black pb-1 hover:opacity-50 transition-all font-bold tracking-widest uppercase text-sm"
                  >
                    <FileDown size={18} />
                    <span>Download Full Resume</span>
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-8 border border-black/5 bg-gray-50/50">
                  <h4 className="text-4xl font-bold mb-1 italic tracking-tighter">College Graduate</h4>
                  <p className="text-xs uppercase tracking-widest font-semibold text-black/50">BSIT Cum Laude</p>
                </div>
                <div className="p-8 border border-black/5 bg-gray-50/50">
                  <h4 className="text-4xl font-bold mb-1 italic tracking-tighter">Ready for Employment</h4>
                  <p className="text-xs uppercase tracking-widest font-semibold text-black/50">Seeking Full-Time Role</p>
                </div>
              </div>
            </div>
          </Section>

          <Section id="tech-stack" title="Tech Stack">
            <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12">
              {techWithIcons.map((tech) => (
                <div key={tech.name} className="flex flex-col items-center group">
                  <div className="mb-4 h-12 flex items-center justify-center">
                    <img 
                      src={tech.iconUrl} 
                      alt={tech.name}
                      className="w-8 h-8 md:w-10 md:h-10 opacity-20 group-hover:opacity-100 transition-all duration-500 grayscale group-hover:grayscale-0 filter"
                    />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-300 text-center">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </Section>

          <Section id="skills" title="Technical Skills">
            <div className="grid md:grid-cols-3 gap-12">
              {SKILLS.map((skill) => (
                <div key={skill.category} className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-[0.2em] border-b border-black pb-2 mb-6">
                    {skill.category}
                  </h3>
                  <ul className="space-y-3 font-light text-sm">
                    {skill.items.map((item) => (
                      <li key={item} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 bg-black rounded-full" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section id="projects" title="Core Projects">
            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.map((project) => (
                <motion.div 
                  key={project.id}
                  initial="initial"
                  whileHover="hover"
                  variants={cardVariants}
                  transition={{ duration: 0.3 }}
                  className="group relative p-8 border cursor-default flex flex-col h-full overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-6 z-10">
                    <Code2 className="text-black/30 group-hover:text-black transition-colors" />
                    <div className="flex space-x-3">
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                      >
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>

                  {/* Preview Window - Grayscale removed, color immediate */}
                  <motion.div 
                    variants={previewVariants}
                    className="relative overflow-hidden border-b border-black/5 bg-gray-100 shadow-inner"
                  >
                    <motion.img 
                      src={project.imageUrl} 
                      alt={project.title}
                      initial={{ scale: 1.1 }}
                      variants={{
                        hover: { scale: 1, transition: { duration: 1.2, ease: "easeOut" } }
                      }}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop";
                      }}
                    />
                  </motion.div>

                  <div className="z-10">
                    <h3 className="text-xl font-bold mb-4 tracking-tight uppercase italic transition-all duration-500">
                      {project.title}
                    </h3>
                    <p className="text-sm font-light text-black/60 mb-8 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((t) => (
                        <span key={t} className="text-[9px] uppercase tracking-widest font-bold px-2 py-1 bg-black text-white">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Decorative corner lines */}
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                  <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </Section>

          <Section id="certifications" title="Certifications">
            <div className="grid md:grid-cols-2 gap-8">
              {CERTIFICATIONS.map((cert) => (
                <motion.div 
                  key={cert.id}
                  initial="initial"
                  whileHover="hover"
                  variants={cardVariants}
                  transition={{ duration: 0.3 }}
                  className="group relative p-8 border cursor-default flex flex-col h-full overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-6 z-10">
                    <Award className="text-black/30 group-hover:text-black transition-colors" />
                    <div className="text-sm font-mono text-black/40 group-hover:text-black transition-colors">
                      {cert.date}
                    </div>
                  </div>

                  {/* Preview Window - Certificate Image Preview identical to projects */}
                  <motion.div 
                    variants={previewVariants}
                    className="relative overflow-hidden border-b border-black/5 bg-gray-100 shadow-inner"
                  >
                    <motion.img 
                      src={cert.imageUrl} 
                      alt={cert.name}
                      initial={{ scale: 1.1 }}
                      variants={{
                        hover: { scale: 1, transition: { duration: 1.2, ease: "easeOut" } }
                      }}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1589330694653-ded6df03f754?q=80&w=1000&auto=format&fit=crop";
                      }}
                    />
                  </motion.div>

                  <div className="z-10">
                    <h4 className="text-xl font-bold mb-2 tracking-tight uppercase italic transition-all duration-500">
                      {cert.name}
                    </h4>
                    <p className="text-sm text-black/50 uppercase tracking-widest font-bold">
                      {cert.issuer}
                    </p>
                  </div>
                  
                  {/* Decorative corner lines */}
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-r-2 border-b-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                  <div className="absolute top-0 left-0 w-6 h-6 border-l-2 border-t-2 border-black opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
                </motion.div>
              ))}
            </div>
          </Section>

          <footer id="contact" className="bg-black text-white py-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 italic">
                LET'S BUILD SOMETHING BOLD.
              </h2>
              <p className="text-white/60 mb-12 max-w-lg font-light italic">
                Currently open to full-time employment, professional engineering roles, and collaborative development.
              </p>
              
              <div className="flex space-x-8 mb-16">
                <a 
                  href="https://github.com/clydedean" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:opacity-50 transition-opacity"
                  aria-label="GitHub Profile"
                >
                  <Github size={28} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/deancvdev/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:opacity-50 transition-opacity"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={28} />
                </a>

                <a 
                  href="mailto:ninanine09@gmail.com" 
                  className="hover:opacity-50 transition-opacity"
                  aria-label="Send Email"
                >
                  <Mail size={28} />
                </a>
              </div>

              <div className="w-full pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.4em] font-bold text-white/30">
                <p>&copy; 2022 DEAN CLYDE VILLEGAS</p>
                <div className="mt-4 md:mt-0 space-x-6">
                  <a href="#" className="hover:text-white transition-colors">BACK TO TOP</a>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </motion.div>
    </div>
  );
};

export default App;