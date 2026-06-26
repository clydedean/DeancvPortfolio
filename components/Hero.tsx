
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto pt-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-sm font-semibold tracking-widest uppercase mb-6 block text-black/50">
            Software Developer & AI Enthusiast
          </span>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
            DEAN<br />
            CLYDE<br />
            VILLEGAS
          </h1>
          <p className="max-w-md text-lg font-light text-black/70 leading-relaxed mb-10">
            Bridging the gap between hardware and software through AI-driven applications and robust web architectures.
          </p>
          <div className="flex flex-wrap gap-4">
            <a 
              href="#projects" 
              className="bg-black text-white px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-black/80 transition-colors"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="border border-black px-8 py-3 text-sm font-semibold uppercase tracking-widest hover:bg-black hover:text-white transition-all"
            >
              Get In Touch
            </a>
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative group">
            <div className="absolute -inset-4 border border-black/5 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
            <img 
              src={`${import.meta.env.BASE_URL}assets/my-portrait.jpg`} /* image location */ 
              alt="Dean Clyde Villegas"
              className="w-full max-w-[400px] aspect-[4/5] object-cover grayscale contrast-125 brightness-90 hover:grayscale-0 transition-all duration-700"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop";
              }}
            />
            <div className="absolute inset-0 bg-black/5 mix-blend-multiply pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
