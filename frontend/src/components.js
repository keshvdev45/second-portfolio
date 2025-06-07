import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  Terminal, 
  Code, 
  Shield, 
  Zap, 
  Github, 
  Mail, 
  Linkedin, 
  Twitter,
  ExternalLink,
  ChevronDown,
  MessageCircle,
  Send,
  User,
  Bot,
  X,
  Menu,
  ArrowRight,
  Star,
  Activity,
  Wifi,
  Database,
  Server,
  Globe,
  Download,
  Smartphone
} from 'lucide-react';

// Utility function for scroll animations
const useScrollAnimation = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  return { ref, isInView };
};

// Page transition animations
const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

// Glitch text effect component
const GlitchText = ({ children, className = "" }) => {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover={{
        textShadow: [
          "0 0 0 #00ff41",
          "2px 2px 0 #00ff41, -2px -2px 0 #ff0040",
          "0 0 0 #00ff41"
        ]
      }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
};

// Cyber grid background
const CyberGrid = () => {
  return (
    <div className="fixed inset-0 opacity-10 pointer-events-none">
      <div 
        className="w-full h-full"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,65,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,65,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}
      />
    </div>
  );
};

// Navigation Component
export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallButton(true);
    };

    window.addEventListener('beforeinstallprompt', handler);
    
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setShowInstallButton(false);
    }
  };

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/tools', label: 'Tools' },
    { path: '/ai', label: 'AI Chat' },
    { path: '/contact', label: 'Contact' }
  ];

  return (
    <>
      <motion.nav 
        className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-green-500/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <motion.div 
                className="text-2xl font-bold text-green-400"
                whileHover={{ scale: 1.05 }}
              >
                K.
              </motion.div>
              <div className="hidden sm:block text-sm text-gray-400">The Hacker Dev</div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex space-x-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      location.pathname === item.path 
                        ? 'text-green-400' 
                        : 'text-gray-300 hover:text-green-400'
                    }`}
                  >
                    {item.label}
                    {location.pathname === item.path && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-400"
                        layoutId="nav-indicator"
                        transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                      />
                    )}
                  </Link>
                ))}
              </div>
              
              {/* PWA Install Button */}
              {showInstallButton && (
                <motion.button
                  onClick={handleInstallClick}
                  className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-black px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Smartphone size={16} />
                  <span>Install App</span>
                </motion.button>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-300 hover:text-green-400"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden bg-black/95 backdrop-blur-lg"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-3 py-2 text-base font-medium transition-colors ${
                      location.pathname === item.path 
                        ? 'text-green-400 bg-green-400/10' 
                        : 'text-gray-300 hover:text-green-400 hover:bg-green-400/5'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
      <CyberGrid />
    </>
  );
};

// Home Page Component
export const HomePage = () => {
  const { ref: heroRef, isInView: heroInView } = useScrollAnimation();
  const { ref: featuredRef, isInView: featuredInView } = useScrollAnimation();
  
  return (
    <motion.div {...pageTransition}>
      {/* Hero Section */}
      <section className="min-h-screen relative flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5)'
          }}
        />
        
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GlitchText className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6">
              <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
                KESHAV
              </span>
            </GlitchText>
            
            <GlitchText className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
              <span className="text-white">KUMAR</span>
            </GlitchText>
            
            <motion.div 
              className="text-xl md:text-2xl text-gray-400 mb-8 font-mono"
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              — THE HACKER DEV —
            </motion.div>
            
            <motion.p 
              className="text-lg md:text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={heroInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              "I code like a poet, hack like a storm, and build like I was born in the shell."
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <Link
                to="/projects"
                className="group bg-green-500 hover:bg-green-600 text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2"
              >
                <span>View Projects</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/contact"
                className="border border-green-500 text-green-500 hover:bg-green-500 hover:text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="text-green-400" size={32} />
        </motion.div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={featuredRef}
            initial={{ opacity: 0, y: 50 }}
            animate={featuredInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4">FEATURED</h2>
            <p className="text-xl text-gray-400">Latest projects and achievements</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Terminal Portfolio",
                desc: "Interactive CLI-based portfolio",
                image: "https://images.unsplash.com/photo-1555209183-8facf96a4349",
                tech: ["React", "Node.js", "Terminal"]
              },
              {
                title: "Security Scanner",
                desc: "Ethical hacking tool suite",
                image: "https://images.unsplash.com/photo-1508674861872-a51e06c50c9b",
                tech: ["Python", "Kali Linux", "Burp Suite"]
              },
              {
                title: "AI Chat Bot",
                desc: "Smart conversational AI",
                image: "https://images.unsplash.com/photo-1625314868143-20e93ce3ff33",
                tech: ["Python", "AI/ML", "FastAPI"]
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                className="group relative bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={featuredInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="aspect-video bg-cover bg-center" style={{ backgroundImage: `url(${project.image})` }} />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-green-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// About Page Component
export const AboutPage = () => {
  const { ref: aboutRef, isInView: aboutInView } = useScrollAnimation();
  const { ref: skillsRef, isInView: skillsInView } = useScrollAnimation();

  const skills = [
    { name: "Python", level: 90, icon: Code },
    { name: "JavaScript", level: 85, icon: Globe },
    { name: "React", level: 80, icon: Activity },
    { name: "Ethical Hacking", level: 75, icon: Shield },
    { name: "Linux", level: 85, icon: Terminal },
    { name: "Node.js", level: 80, icon: Server }
  ];

  return (
    <motion.div {...pageTransition} className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={aboutRef}
            initial={{ opacity: 0, y: 50 }}
            animate={aboutInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="grid lg:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-8">
                <span className="text-green-400">WHO</span>
                <span className="text-white">AM</span>
                <span className="text-green-400">I</span>
              </h1>
              
              <div className="space-y-6 text-lg text-gray-300 leading-relaxed">
                <p>
                  <span className="text-green-400 font-mono">Name:</span> Keshav Kumar<br />
                  <span className="text-green-400 font-mono">Preferred Name:</span> Keshav<br />
                  <span className="text-green-400 font-mono">Role:</span> Student | Engineer | Ethical Hacker
                </p>
                
                <p>
                  <span className="text-green-400 font-mono">Current Class:</span> 11th (PCM stream)<br />
                  <span className="text-green-400 font-mono">School:</span> DPS Lagma<br />
                  <span className="text-green-400 font-mono">Location:</span> India (IST timezone)
                </p>
                
                <p className="text-xl font-mono text-green-400">
                  🧠 "I code like a poet, hack like a storm, and build like I was born in the shell."
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div 
                className="aspect-square bg-cover bg-center rounded-2xl border border-green-500/30"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1508674861872-a51e06c50c9b)'
                }}
              />
              <div className="absolute inset-0 bg-green-500/10 rounded-2xl" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            ref={skillsRef}
            initial={{ opacity: 0, y: 50 }}
            animate={skillsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">
              SKILLS & <span className="text-green-400">TOOLS</span>
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="bg-black/50 p-6 rounded-xl border border-gray-800 hover:border-green-500/50 transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  animate={skillsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center mb-4">
                    <skill.icon className="text-green-400 mr-3" size={24} />
                    <h3 className="text-xl font-bold">{skill.name}</h3>
                  </div>
                  
                  <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
                    <motion.div
                      className="bg-gradient-to-r from-green-400 to-cyan-400 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={skillsInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                    />
                  </div>
                  
                  <div className="text-right text-sm text-gray-400">{skill.level}%</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Device Stack */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-12">
            DEVICE <span className="text-green-400">STACK</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-900/50 p-8 rounded-xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-4 text-green-400">Hardware</h3>
              <ul className="space-y-2 text-gray-300 font-mono">
                <li>📱 Infinix X671B (rooted)</li>
                <li>🔧 Magisk + Custom Termux setup</li>
                <li>🌐 Kali Linux via phone tethering</li>
                <li>🔌 OTG tools integration</li>
              </ul>
            </div>
            
            <div className="bg-gray-900/50 p-8 rounded-xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-4 text-green-400">Software Arsenal</h3>
              <ul className="space-y-2 text-gray-300 font-mono">
                <li>🔍 Burp Suite Intercept</li>
                <li>🐧 Kali Linux Environment</li>
                <li>⚡ Termux Power Tools</li>
                <li>🛡️ NetHunter Integration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// Projects Page Component
export const ProjectsPage = () => {
  const { ref: projectsRef, isInView: projectsInView } = useScrollAnimation();

  const projects = [
    {
      title: "Terminal Portfolio",
      category: "Web Development",
      description: "Interactive CLI-based portfolio website with command line interface",
      image: "https://images.unsplash.com/photo-1555209183-8facf96a4349",
      tech: ["React", "Node.js", "Terminal API", "Express"],
      github: "https://github.com",
      live: "https://demo.com",
      featured: true
    },
    {
      title: "ERP Security Scanner",
      category: "Cybersecurity",
      description: "Automated security testing tool for ERP systems with vulnerability detection",
      image: "https://images.unsplash.com/photo-1508674861872-a51e06c50c9b",
      tech: ["Python", "Burp Suite", "SQLmap", "Hydra"],
      github: "https://github.com",
      featured: true
    },
    {
      title: "WiFi Auditing Suite",
      category: "Network Security",
      description: "Comprehensive WiFi penetration testing toolkit for security audits",
      image: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3",
      tech: ["Python", "aircrack-ng", "airodump-ng", "Kali Linux"],
      github: "https://github.com"
    },
    {
      title: "AI Chat Assistant",
      category: "Artificial Intelligence",
      description: "Smart conversational AI with cyberpunk personality and advanced NLP",
      image: "https://images.unsplash.com/photo-1625314868143-20e93ce3ff33",
      tech: ["Python", "FastAPI", "OpenAI", "React"],
      github: "https://github.com",
      live: "https://ai-demo.com"
    },
    {
      title: "XSS Detection Framework",
      category: "Web Security",
      description: "Advanced cross-site scripting vulnerability scanner and reporter",
      image: "https://images.unsplash.com/photo-1555209183-8facf96a4349",
      tech: ["Python", "BeautifulSoup", "Selenium", "Flask"],
      github: "https://github.com"
    },
    {
      title: "Mobile Pen-Test Kit",
      category: "Mobile Security",
      description: "Complete mobile penetration testing toolkit for Android devices",
      image: "https://images.unsplash.com/photo-1508674861872-a51e06c50c9b",
      tech: ["Termux", "Magisk", "NetHunter", "ADB"],
      github: "https://github.com"
    }
  ];

  return (
    <motion.div {...pageTransition} className="pt-20">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              MY <span className="text-green-400">PROJECTS</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A showcase of my latest work in web development, cybersecurity, and ethical hacking. 
              Each project represents hours of learning, coding, and innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            ref={projectsRef}
            className="grid lg:grid-cols-2 gap-8"
          >
            {projects.map((project, index) => (
              <motion.article
                key={index}
                className={`group relative bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800 hover:border-green-500/50 transition-all duration-500 ${
                  project.featured ? 'lg:col-span-2' : ''
                }`}
                initial={{ opacity: 0, y: 50 }}
                animate={projectsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                {project.featured && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-green-500 text-black px-3 py-1 rounded-full text-sm font-bold flex items-center">
                      <Star size={14} className="mr-1" />
                      Featured
                    </span>
                  </div>
                )}

                <div className={`grid ${project.featured ? 'lg:grid-cols-2' : ''} gap-0`}>
                  <div 
                    className={`${project.featured ? 'aspect-video lg:aspect-square' : 'aspect-video'} bg-cover bg-center relative`}
                    style={{ backgroundImage: `url(${project.image})` }}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
                    <div className="absolute top-4 right-4">
                      <span className="bg-black/80 text-green-400 px-3 py-1 rounded-full text-sm font-mono">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-4 group-hover:text-green-400 transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-gray-400 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, i) => (
                          <span 
                            key={i} 
                            className="text-xs bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-4">
                      <a
                        href={project.github}
                        className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors"
                      >
                        <Github size={20} />
                        <span>Code</span>
                      </a>
                      
                      {project.live && (
                        <a
                          href={project.live}
                          className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-colors"
                        >
                          <ExternalLink size={20} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

// Tools Page Component
export const ToolsPage = () => {
  const { ref: toolsRef, isInView: toolsInView } = useScrollAnimation();

  const toolCategories = [
    {
      title: "Programming Languages",
      icon: Code,
      tools: [
        { name: "Python", desc: "Primary language for automation & security tools", level: "Expert" },
        { name: "JavaScript", desc: "Full-stack web development & browser automation", level: "Advanced" },
        { name: "Bash", desc: "Shell scripting & system automation", level: "Advanced" },
        { name: "SQL", desc: "Database queries & injection testing", level: "Intermediate" }
      ]
    },
    {
      title: "Web Development",
      icon: Globe,
      tools: [
        { name: "React", desc: "Modern frontend framework with hooks", level: "Advanced" },
        { name: "Node.js", desc: "Server-side JavaScript runtime", level: "Advanced" },
        { name: "Flask", desc: "Lightweight Python web framework", level: "Intermediate" },
        { name: "Tailwind CSS", desc: "Utility-first CSS framework", level: "Advanced" }
      ]
    },
    {
      title: "Hacking Arsenal",
      icon: Shield,
      tools: [
        { name: "Burp Suite", desc: "Web application security testing", level: "Advanced" },
        { name: "SQLmap", desc: "SQL injection detection & exploitation", level: "Intermediate" },
        { name: "Hydra", desc: "Password cracking & brute force attacks", level: "Intermediate" },
        { name: "Nmap", desc: "Network discovery & security auditing", level: "Advanced" },
        { name: "Nikto", desc: "Web server vulnerability scanner", level: "Intermediate" }
      ]
    },
    {
      title: "Operating Systems",
      icon: Terminal,
      tools: [
        { name: "Kali Linux", desc: "Penetration testing & ethical hacking", level: "Advanced" },
        { name: "Termux", desc: "Android terminal emulator & environment", level: "Expert" },
        { name: "Ubuntu", desc: "Development & production environments", level: "Advanced" },
        { name: "Windows", desc: "Cross-platform compatibility testing", level: "Intermediate" }
      ]
    },
    {
      title: "DevOps & Tools",
      icon: Server,
      tools: [
        { name: "Git", desc: "Version control & collaboration", level: "Advanced" },
        { name: "Docker", desc: "Containerization & deployment", level: "Intermediate" },
        { name: "Netlify", desc: "Static site hosting & deployment", level: "Advanced" },
        { name: "GitHub Pages", desc: "Free static website hosting", level: "Advanced" }
      ]
    },
    {
      title: "Network Security",
      icon: Wifi,
      tools: [
        { name: "aircrack-ng", desc: "WiFi security auditing suite", level: "Intermediate" },
        { name: "airodump-ng", desc: "WiFi packet capture & analysis", level: "Intermediate" },
        { name: "NetHunter", desc: "Mobile penetration testing platform", level: "Advanced" },
        { name: "Wireshark", desc: "Network protocol analyzer", level: "Intermediate" }
      ]
    }
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Expert': return 'text-green-400 bg-green-400/20 border-green-400/50';
      case 'Advanced': return 'text-cyan-400 bg-cyan-400/20 border-cyan-400/50';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/20 border-yellow-400/50';
      default: return 'text-gray-400 bg-gray-400/20 border-gray-400/50';
    }
  };

  return (
    <motion.div {...pageTransition} className="pt-20">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              MY <span className="text-green-400">ARSENAL</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
              A comprehensive toolkit for ethical hacking, web development, and system administration. 
              Every tool mastered through hands-on practice and real-world projects.
            </p>
            
            {/* Featured Setup */}
            <div className="bg-gray-900/50 rounded-2xl p-8 border border-green-500/30">
              <h3 className="text-2xl font-bold mb-4 text-green-400">Current Setup</h3>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div>
                  <h4 className="font-bold text-white mb-2">🖥️ Primary Device</h4>
                  <p className="text-gray-400 font-mono text-sm">Infinix X671B (Rooted)<br />Android + Termux Environment</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">🐧 OS Environment</h4>
                  <p className="text-gray-400 font-mono text-sm">Kali Linux via Tethering<br />Magisk + NetHunter</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">🔧 Daily Tools</h4>
                  <p className="text-gray-400 font-mono text-sm">VS Code + Terminal<br />Burp Suite + Git</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tools Categories */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            ref={toolsRef}
            className="grid lg:grid-cols-2 gap-8"
          >
            {toolCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800 hover:border-green-500/50 transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={toolsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              >
                <div className="flex items-center mb-6">
                  <category.icon className="text-green-400 mr-4" size={32} />
                  <h2 className="text-2xl font-bold">{category.title}</h2>
                </div>

                <div className="space-y-4">
                  {category.tools.map((tool, toolIndex) => (
                    <motion.div
                      key={toolIndex}
                      className="p-4 bg-black/50 rounded-lg border border-gray-800 hover:border-gray-700 transition-all duration-200"
                      initial={{ opacity: 0, x: -20 }}
                      animate={toolsInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (toolIndex * 0.05) }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-white">{tool.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full border ${getLevelColor(tool.level)}`}>
                          {tool.level}
                        </span>
                      </div>
                      <p className="text-gray-400 text-sm">{tool.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Terminal Demo */}
      <section className="py-20 px-4 bg-gray-900/30">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-black rounded-lg border border-green-500/30 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={toolsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-gray-800 px-4 py-2 flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-400 text-sm ml-4">keshav@hackdev:~$</span>
            </div>
            <div className="p-6 font-mono text-green-400 space-y-2">
              <div><span className="text-gray-500">$</span> whoami</div>
              <div className="text-white">keshav - The Hacker Dev</div>
              <div><span className="text-gray-500">$</span> cat skills.txt</div>
              <div className="text-white">Python | JavaScript | React | Ethical Hacking</div>
              <div><span className="text-gray-500">$</span> ls projects/</div>
              <div className="text-white">terminal-portfolio/ security-scanner/ wifi-auditor/ ai-chatbot/</div>
              <div><span className="text-gray-500">$</span> echo "Ready to collaborate!"</div>
              <div className="text-white">Ready to collaborate!</div>
              <div className="flex items-center">
                <span className="text-gray-500">$</span>
                <div className="w-2 h-4 bg-green-400 ml-1 animate-pulse"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

// AI Page Component  
export const AIPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I\'m KeshavAI, your cyberpunk assistant. I can help you with coding, hacking tips, project ideas, or just chat about tech. What would you like to explore today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue);
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (input) => {
    const responses = {
      greetings: [
        "Hey there, fellow code warrior! 🚀 Ready to dive into some digital magic?",
        "Greetings from the digital realm! How can I assist your hacking journey today?",
        "Hello! *adjusts cyberpunk shades* What coding adventure shall we embark on?"
      ],
      coding: [
        "Ah, a coding question! Let me share some wisdom from the terminal trenches... 💻",
        "Code is poetry, and bugs are just misplaced semicolons in the universe! What specific tech are you working with?",
        "Time to unleash some programming prowess! Tell me more about your project."
      ],
      hacking: [
        "Remember: With great power comes great responsibility. Ethical hacking only! 🛡️ What security concept interests you?",
        "The art of ethical hacking is like solving digital puzzles. What vulnerability are you studying?",
        "Security is not a product, but a process. What aspect of cybersecurity caught your attention?"
      ],
      projects: [
        "Project ideas are like sparks in the digital darkness! ✨ What domain interests you - web dev, mobile, or security?",
        "Innovation happens at the intersection of curiosity and code. What kind of project are you envisioning?",
        "Every great project starts with a single line of code. What problem are you trying to solve?"
      ],
      default: [
        "Interesting question! Let me process that through my neural networks... 🧠",
        "That's a fascinating topic! Can you elaborate a bit more?",
        "I'm analyzing your query through my cyberpunk lens... Tell me more!",
        "Processing... *digital gears turning* Could you provide more context?"
      ]
    };

    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('hello') || lowerInput.includes('hi') || lowerInput.includes('hey')) {
      return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
    } else if (lowerInput.includes('code') || lowerInput.includes('programming') || lowerInput.includes('javascript') || lowerInput.includes('python')) {
      return responses.coding[Math.floor(Math.random() * responses.coding.length)];
    } else if (lowerInput.includes('hack') || lowerInput.includes('security') || lowerInput.includes('penetration') || lowerInput.includes('vulnerability')) {
      return responses.hacking[Math.floor(Math.random() * responses.hacking.length)];
    } else if (lowerInput.includes('project') || lowerInput.includes('idea') || lowerInput.includes('build')) {
      return responses.projects[Math.floor(Math.random() * responses.projects.length)];
    } else {
      return responses.default[Math.floor(Math.random() * responses.default.length)];
    }
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div {...pageTransition} className="pt-20">
      {/* Header */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              <span className="text-green-400">KESHAV</span>AI
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Chat with my AI assistant! Ask about coding, ethical hacking, project ideas, 
              or just have a tech conversation. Powered by cyberpunk intelligence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Chat Interface */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gray-900/50 rounded-2xl border border-green-500/30 overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Chat Header */}
            <div className="bg-black/50 px-6 py-4 border-b border-green-500/20">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <div>
                  <h3 className="font-bold text-green-400">KeshavAI - Online</h3>
                  <p className="text-sm text-gray-400">Cyberpunk Assistant • Always Ready</p>
                </div>
              </div>
            </div>

            {/* Messages Container */}
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.type === 'user' 
                      ? 'bg-green-500 text-black' 
                      : 'bg-gray-800 text-white border border-gray-700'
                  }`}>
                    <div className="flex items-start space-x-2">
                      {message.type === 'ai' && (
                        <Bot size={16} className="text-green-400 mt-1 flex-shrink-0" />
                      )}
                      {message.type === 'user' && (
                        <User size={16} className="text-black mt-1 flex-shrink-0" />
                      )}
                      <div>
                        <p className="text-sm">{message.content}</p>
                        <span className={`text-xs mt-1 block ${
                          message.type === 'user' ? 'text-black/70' : 'text-gray-400'
                        }`}>
                          {formatTime(message.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bg-gray-800 border border-gray-700 px-4 py-3 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Bot size={16} className="text-green-400" />
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-green-500/20">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me anything about coding, hacking, or tech..."
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                  disabled={isTyping}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  className="bg-green-500 hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-black px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
                >
                  <Send size={18} />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
              
              {/* Quick Actions */}
              <div className="flex flex-wrap gap-2 mt-4">
                {[
                  "Tell me about Python",
                  "Ethical hacking tips",
                  "Project ideas",
                  "Web development"
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setInputValue(suggestion)}
                    className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1 rounded-full border border-gray-700 hover:border-green-500/50 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* AI Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              {
                icon: Code,
                title: "Code Assistant",
                desc: "Get help with programming languages, frameworks, and debugging"
              },
              {
                icon: Shield,
                title: "Security Mentor",
                desc: "Learn ethical hacking techniques and cybersecurity best practices"
              },
              {
                icon: Zap,
                title: "Project Ideas",
                desc: "Brainstorm innovative projects and get implementation guidance"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              >
                <feature.icon className="text-green-400 mx-auto mb-4" size={32} />
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// Contact Page Component
export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      setTimeout(() => setIsSubmitted(false), 3000);
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <motion.div {...pageTransition} className="pt-20">
      {/* Header */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              GET IN <span className="text-green-400">TOUCH</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Ready to collaborate, discuss projects, or just chat about tech? 
              Drop me a message and let's build something amazing together!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-green-400">Send Message</h2>
            
            {isSubmitted ? (
              <motion.div
                className="text-center py-12"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <motion.svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="w-8 h-8 text-black"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <polyline points="20,6 9,17 4,12"></polyline>
                  </motion.svg>
                </div>
                <h3 className="text-xl font-bold text-green-400 mb-2">Message Sent!</h3>
                <p className="text-gray-400">Thanks for reaching out. I'll get back to you soon!</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 transition-colors resize-none"
                    placeholder="Tell me about your project, question, or just say hi!"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-700 disabled:cursor-not-allowed text-black font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* Neon Sign Image */}
            <div 
              className="aspect-video bg-cover bg-center rounded-2xl border border-green-500/30 relative overflow-hidden"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1504805572947-34fad45aed93)'
              }}
            >
              <div className="absolute inset-0 bg-green-500/10" />
            </div>

            {/* Contact Details */}
            <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-6 text-green-400">Let's Connect</h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Mail className="text-green-400" size={20} />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-400">keshav.thedev@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Terminal className="text-green-400" size={20} />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-gray-400">India (IST timezone)</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Activity className="text-green-400" size={20} />
                  <div>
                    <p className="font-medium">Status</p>
                    <p className="text-gray-400">Available for collaboration</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gray-900/50 p-8 rounded-2xl border border-gray-800">
              <h3 className="text-2xl font-bold mb-6 text-green-400">Follow Me</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Github, name: "GitHub", handle: "@keshavdev", url: "https://github.com" },
                  { icon: Linkedin, name: "LinkedIn", handle: "Keshav Kumar", url: "https://linkedin.com" },
                  { icon: Twitter, name: "Twitter", handle: "@keshav_dev", url: "https://twitter.com" },
                  { icon: Mail, name: "Email", handle: "Direct Contact", url: "mailto:keshav.thedev@gmail.com" }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 bg-black/50 rounded-lg border border-gray-800 hover:border-green-500/50 transition-all duration-300 group"
                    whileHover={{ y: -2 }}
                  >
                    <social.icon className="text-green-400 group-hover:text-green-300 mb-2" size={24} />
                    <p className="font-medium text-sm">{social.name}</p>
                    <p className="text-gray-400 text-xs">{social.handle}</p>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Response */}
            <div className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 p-6 rounded-2xl border border-green-500/30">
              <h4 className="font-bold text-green-400 mb-2">Quick Response Promise</h4>
              <p className="text-gray-300 text-sm">
                I typically respond to messages within 24 hours. For urgent matters 
                or immediate collaboration opportunities, feel free to reach out via multiple channels!
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};