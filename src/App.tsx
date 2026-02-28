import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  Cpu,
  Database,
  Bot,
  Globe,
  Languages,
  ChevronRight,
  User,
  Sun,
  Moon
} from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const skills = [
    "Machine Learning", "Deep Learning", "Neural Networks", "NLP", 
    "Computer Vision", "Robotics", "Data Analysis", 
    "Python", "C++", "SQL", "Keras", "PyTorch"
  ];

  const projects = [
    {
      title: "e3raab.com",
      description: "A smart, automated grammatical analyzer designed specifically for the Arabic language. The project leverages artificial intelligence to perform I'rab, allowing users to input Arabic text and receive an immediate structural analysis of the sentences.",
      icon: <Bot className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Electric Vacuum Cleaner with AI",
      description: "Integrated AI and machine learning into a vacuum cleaner, enabling it to autonomously navigate spaces and optimize cleaning efficiency.",
      icon: <Cpu className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Cheating Detector for Online Exams",
      description: "A machine learning and deep learning-based solution designed to detect cheating during online exams. Analyzes behavioral patterns, keystroke dynamics, and facial recognition.",
      icon: <Code className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Piezoelectric Electric Generator",
      description: "Designed a generator that harnesses piezoelectric materials to generate electricity from pressure when a car drives over it.",
      icon: <Database className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Auto Irrigation System",
      description: "Created an automated irrigation system that uses sensors to monitor moisture levels and optimize water usage for plants.",
      icon: <Globe className="w-6 h-6 text-cyan-400" />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 font-sans selection:bg-cyan-500/30 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] transition-colors duration-300">
      {/* Navigation / Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md z-50 border-b border-zinc-200 dark:border-zinc-800/50 transition-colors duration-300"
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-zinc-900 dark:text-zinc-50 font-bold text-sm tracking-widest uppercase">FARES YASSER</div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <a href="#about" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">About</a>
            <a href="#skills" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Skills</a>
            <a href="#education" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Education</a>
            <a href="#projects" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">Contact</a>
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4 text-zinc-400" /> : <Moon className="w-4 h-4 text-zinc-600" />}
            </button>
          </nav>
        </div>
      </motion.header>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 space-y-32">
        {/* Hero Section */}
        <motion.section 
          id="home"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-h-[70vh] flex flex-col md:flex-row items-center justify-between gap-12 pt-12"
        >
          {/* Left Column */}
          <motion.div variants={itemVariants} className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              AVAILABLE FOR WORK
            </div>
            
            <div className="space-y-2">
              <h1 className="text-6xl md:text-8xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                Fares Yasser
              </h1>
              <h1 className="text-6xl md:text-8xl font-bold text-cyan-600 dark:text-cyan-400 tracking-tight">
                Mohamed
              </h1>
            </div>

            <p className="max-w-xl text-xl leading-relaxed text-zinc-600 dark:text-zinc-400">
              Artificial Intelligence Engineer & Robotics Expert
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact" 
                className="px-6 py-3 bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-950 font-medium rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                Get in touch
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects" 
                className="px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 font-medium rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-800"
              >
                View work
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column - Profile Picture */}
          <motion.div 
            variants={itemVariants}
            className="flex-1 flex justify-center md:justify-end relative w-full max-w-md"
          >
            {/* Glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-cyan-400/20 dark:bg-cyan-500/20 blur-[100px] rounded-full pointer-events-none"></div>
            
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white dark:border-zinc-900 shadow-2xl z-10">
              <img 
                src="/profile.jpg" 
                alt="Fares Yasser Mohamed" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop";
                }}
              />
            </div>
          </motion.div>
        </motion.section>

        {/* About Section */}
        <motion.section 
          id="about"
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8 pt-10"
        >
          <div className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            <User className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            <h3>About Me</h3>
          </div>
          <div className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-6">
            <p>
              I'm an Artificial Intelligence Engineer passionate about solving complex problems and driving innovation through AI. I specialize in machine learning, deep learning, and data analysis, with a track record of delivering impactful results.
            </p>
          </div>
        </motion.section>

        {/* Education */}
        <motion.section 
          id="education"
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8"
        >
          <div className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            <GraduationCap className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            <h3>Education</h3>
          </div>
          <div className="relative pl-8 border-l border-zinc-200 dark:border-zinc-800 space-y-8 max-w-3xl">
            <motion.div whileHover={{ x: 5 }} className="relative">
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.4 }}
                viewport={{ once: true }}
                className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-950 border-2 border-cyan-500 dark:border-cyan-400" 
              />
              <h4 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">New Mansoura University</h4>
              <div className="text-cyan-600 dark:text-cyan-400 font-medium mb-2">2023 - 2028</div>
              <p className="text-zinc-600 dark:text-zinc-400">Artificial Intelligence Engineering</p>
            </motion.div>
            <motion.div whileHover={{ x: 5 }} className="relative">
              <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-white dark:bg-zinc-950 border-2 border-zinc-400 dark:border-zinc-600" 
              />
              <h4 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">American Mansoura College</h4>
              <div className="text-zinc-500 font-medium mb-2">2020 - 2023</div>
            </motion.div>
          </div>
        </motion.section>

        {/* Projects */}
        <section id="projects" className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50"
          >
            <Code className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            <h3>Featured Projects</h3>
          </motion.div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 gap-6"
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group p-6 rounded-2xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 hover:border-cyan-500/50 transition-colors shadow-lg hover:shadow-cyan-500/10"
              >
                <div className="flex justify-between items-start mb-4">
                  <motion.div 
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    className="p-3 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200 dark:border-zinc-800 group-hover:border-cyan-500/30 transition-colors"
                  >
                    {project.icon}
                  </motion.div>
                </div>
                <h4 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm">
                  {project.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Skills & Certifications */}
        <section id="skills" className="grid md:grid-cols-2 gap-16 overflow-hidden">
          <motion.div 
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              <Cpu className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <h3>Technical Skills</h3>
            </div>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-wrap gap-3"
            >
              {skills.map((skill, index) => (
                <motion.span 
                  key={index}
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(34, 211, 238, 0.1)", borderColor: "rgba(34, 211, 238, 0.5)", color: "#0891b2" }}
                  className="px-4 py-2 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-300 transition-colors cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              <Award className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              <h3>Certifications & Languages</h3>
            </div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-6"
            >
              <motion.div variants={itemVariants} whileHover={{ x: 5 }} className="p-5 rounded-xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
                <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">AI & Data Science - Microsoft Machine Learning Engineer</h4>
                <p className="text-sm text-cyan-600 dark:text-cyan-400">Depi</p>
              </motion.div>
              <motion.div variants={itemVariants} whileHover={{ x: 5 }} className="p-5 rounded-xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
                <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Data Analysis</h4>
                <p className="text-sm text-cyan-600 dark:text-cyan-400">DTC</p>
              </motion.div>
              
              <motion.div variants={itemVariants} className="pt-4 border-t border-zinc-200 dark:border-zinc-800/50 space-y-4">
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3">
                  <Languages className="w-5 h-5 text-zinc-400 dark:text-zinc-500" />
                  <div>
                    <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Arabic</div>
                    <div className="text-xs text-zinc-500">Native proficiency</div>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-3">
                  <Languages className="w-5 h-5 text-zinc-400 dark:text-zinc-500" />
                  <div>
                    <div className="text-sm font-medium text-zinc-800 dark:text-zinc-200">English</div>
                    <div className="text-xs text-zinc-500">Professional working proficiency</div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Contact Section */}
        <motion.section 
          id="contact"
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8 pt-10"
        >
          <div className="flex items-center gap-3 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            <Mail className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
            <h3>Get in Touch</h3>
          </div>
          <div className="max-w-3xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 space-y-6">
            <p>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="mailto:fares.yme@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-800 hover:border-cyan-500/50 dark:hover:border-cyan-500/50">
                <Mail className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                <span>fares.yme@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/fares-yasserr" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-800 hover:border-cyan-500/50 dark:hover:border-cyan-500/50">
                <Linkedin className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/faresyme-cmd/ai_observer" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors border border-zinc-200 dark:border-zinc-800 hover:border-cyan-500/50 dark:hover:border-cyan-500/50">
                <Github className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                <span>GitHub</span>
              </a>
              <div className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <Phone className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                <span>01020303999</span>
              </div>
              <div className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 rounded-lg border border-zinc-200 dark:border-zinc-800">
                <MapPin className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                <span>Mansoura, Egypt</span>
              </div>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800/50 py-8 text-center text-zinc-500 text-sm transition-colors duration-300">
        <p>&copy; {new Date().getFullYear()} Fares Yasser Mohamed. All rights reserved.</p>
      </footer>
    </div>
  );
}
