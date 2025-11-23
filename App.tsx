import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Code2, 
  Terminal, 
  ChevronDown,
  ExternalLink,
  Cpu,
  Menu,
  X,
  Loader2,
  CheckCircle,
  AlertCircle,
  Eye,
  EyeOff,
  Filter,
  Gamepad2,
  ImageIcon,
  Copy,
  Check
} from 'lucide-react';
import CodeBlock from './components/CodeBlock';
import YouTubeEmbed from './components/YouTubeEmbed';
import { Project } from './types';
import { projects } from './data';

// --- Sub Components ---

const DiscordIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    role="img"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title>Discord</title>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.086 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [showCode, setShowCode] = useState(false);
  const hasVideo = (project.type === 'video' || project.type === 'mixed') && project.youtubeId;

  return (
    <div className="group bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-slate-600 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:scale-[1.02] flex flex-col h-full animate-fade-in-up">
      {/* Media Header (Thumbnail/Icon/Video) */}
      <div className="w-full border-b border-slate-800 relative bg-slate-950 aspect-video">
        {hasVideo ? (
           <YouTubeEmbed 
             videoId={project.youtubeId!} 
             title={project.title} 
             className="h-full rounded-none border-none shadow-none"
           />
        ) : project.imageUrl ? (
          <div className="w-full h-full relative overflow-hidden">
            <div className="absolute inset-0 bg-slate-900 animate-pulse" />
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60" />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden group-hover:from-slate-800 group-hover:to-slate-700 transition-colors duration-500">
             {/* Abstract background pattern */}
             <div className="absolute inset-0 opacity-10" 
                  style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }}>
             </div>
             <div className="relative z-10 p-6 rounded-full bg-slate-800/50 border border-slate-700/50 group-hover:scale-110 transition-transform duration-500">
               <Terminal className="w-12 h-12 text-slate-400 group-hover:text-primary transition-colors duration-300" />
             </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map(tag => (
            <span key={tag} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-primary border border-slate-700/50 group-hover:border-primary/30 transition-colors">
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Actions Footer */}
        <div className="pt-4 border-t border-slate-800/50 flex flex-col gap-3 mt-auto">
          {project.codeSnippet && (
            <div className="w-full">
              <button
                onClick={() => setShowCode(!showCode)}
                className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                  showCode 
                    ? 'bg-slate-800 text-white' 
                    : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {showCode ? <EyeOff size={16} /> : <Code2 size={16} />}
                {showCode ? 'Hide Code Snippet' : 'View Code Snippet'}
              </button>
              
              {showCode && (
                <div className="mt-4 animate-fade-in-down">
                  <div className="max-h-80 overflow-y-auto custom-scrollbar rounded-lg border border-slate-700">
                    <CodeBlock 
                      code={project.codeSnippet.code} 
                      language={project.codeSnippet.language} 
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {project.link && (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400 hover:text-accent transition-colors py-2"
            >
              <ExternalLink size={16} /> Visit Live Project
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Component ---

const App: React.FC = () => {
  // Navigation State
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Projects Filter State
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Module Scripts', 'Easy to use Systems', 'Advanced Systems'];

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Discord State
  const [discordStatus, setDiscordStatus] = useState<any>(null);
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const discordId = "1400839890651844769";

  useEffect(() => {
    async function fetchDiscordStatus() {
      try {
        const response = await fetch(`https://api.lanyard.rest/v1/users/${discordId}`);
        const data = await response.json();
        if (data.success && data.data) {
          setDiscordStatus(data.data);
        }
      } catch (e) {
        console.warn("Could not fetch discord status", e);
      }
    }
    fetchDiscordStatus();
    // Refresh status every 60 seconds
    const interval = setInterval(fetchDiscordStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyDiscord = () => {
    navigator.clipboard.writeText(discordId);
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'idle': return 'bg-yellow-500';
      case 'dnd': return 'bg-red-500';
      default: return 'bg-slate-500';
    }
  };

  // Handle Scroll Spy for Active Section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'works', 'contact'];
      // Offset for fixed header
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && (element.offsetTop + element.offsetHeight) > scrollPosition) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About Me', href: '#about' },
    { name: 'Previous Works', href: '#works' },
    { name: 'Contact', href: '#contact' },
  ];

  // Smooth Scroll Handler
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      setIsMobileMenuOpen(false);
      // Calculate offset for fixed header (approx 80px to be safe)
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  // Projects Filter Logic
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.tags.includes(activeFilter));

  // Validation Logic
  const validateField = (name: string, value: string) => {
    switch (name) {
      case 'name':
        if (!value.trim()) return 'Name is required';
        if (value.trim().length < 2) return 'Name must be at least 2 characters';
        return '';
      case 'email':
        if (!value.trim()) return 'Email is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return 'Please enter a valid email address';
        return '';
      case 'message':
        if (!value.trim()) return 'Message is required';
        if (value.trim().length < 10) return 'Message must be at least 10 characters';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validate immediately if already touched
    if (touched[name as keyof typeof touched]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all as touched
    setTouched({ name: true, email: true, message: true });
    
    // Run full validation
    const nameError = validateField('name', formData.name);
    const emailError = validateField('email', formData.email);
    const messageError = validateField('message', formData.message);
    
    setErrors({
      name: nameError,
      email: emailError,
      message: messageError
    });

    if (nameError || emailError || messageError) {
      return;
    }

    if (isSubmitting || isSubmitted) return;

    setIsSubmitting(true);
    
    // Simulate API delay for UX
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Construct mailto link
      const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
      const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name} (${formData.email})`);
      window.location.href = `mailto:contact@example.com?subject=${subject}&body=${body}`;
      
      // Reset success message and form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
        setTouched({ name: false, email: false, message: false });
      }, 5000);
    }, 1500);
  };

  const getInputStyles = (fieldName: keyof typeof formData) => {
    const hasError = touched[fieldName] && errors[fieldName];
    const isSuccess = touched[fieldName] && !errors[fieldName];
    
    let borderColor = 'border-slate-700';
    let focusRing = 'focus:ring-primary/50';

    if (hasError) {
      borderColor = 'border-red-500';
      focusRing = 'focus:ring-red-500/50';
    } else if (isSuccess) {
      borderColor = 'border-green-500/50';
      focusRing = 'focus:ring-green-500/50';
    }

    return `w-full bg-slate-800 border ${borderColor} rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 ${focusRing} transition-all`;
  };

  return (
    <div className="min-h-screen bg-background text-slate-200 selection:bg-primary selection:text-white">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a 
              href="#home" 
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <Terminal className="text-primary h-6 w-6" />
              <span className="font-bold text-lg tracking-tight text-white">DevFolio</span>
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeSection === link.href.substring(1)
                        ? 'text-primary bg-slate-800'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="bg-slate-800 p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                  aria-label="Toggle mobile menu"
                >
                  {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 absolute w-full left-0 top-16 shadow-2xl animate-fade-in-down">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-3 py-4 rounded-md text-base font-medium transition-colors border-l-4 ${
                    activeSection === link.href.substring(1)
                      ? 'border-primary text-white bg-slate-800'
                      : 'border-transparent text-slate-300 hover:text-white hover:bg-slate-800 hover:border-slate-600'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] pointer-events-none" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-sm text-primary mb-6 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for commissions
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 animate-fade-in-up [animation-delay:200ms]">
            Building immersive <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Roblox experiences.
            </span>
          </h1>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10 animate-fade-in-up [animation-delay:400ms]">
            I'm a Roblox Scripter & Game Developer focused on scalable systems, clean Luau code, and interactive gameplay.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up [animation-delay:600ms]">
             <a 
               href="#works" 
               onClick={(e) => handleNavClick(e, '#works')}
               className="px-8 py-3 rounded-full bg-primary hover:bg-indigo-600 text-white font-medium transition-all shadow-lg shadow-primary/25 text-center"
             >
              View Work
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-8 py-3 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-medium transition-all text-center"
            >
              Contact Me
            </a>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500 hidden md:block">
            <ChevronDown size={24} />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-surface/50 border-y border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <Cpu className="text-secondary" />
            About Me
          </h2>
          <div className="space-y-6 text-slate-300 leading-relaxed">
            <p>
              Hello! I'm a passionate Roblox developer with extensive experience on the platform. I specialize in scripting complex game mechanics and building optimized systems using Luau.
            </p>
            <p>
              My approach to game development is player-focused. I believe in writing code that is not only functional but also modular, efficient, and lag-free, creating the best possible experience for players.
            </p>
            <div className="pt-4">
              <h3 className="text-white font-semibold mb-3">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {['Luau', 'Roblox Studio', 'ProfileService', 'Knit', 'Roact', 'Fusion', 'DataStores', 'Rojo'].map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-md text-sm text-accent hover:border-accent transition-colors cursor-default">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects / Previous Works Section */}
      <section id="works" className="py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Code2 className="text-accent" />
              Previous Works
            </h2>
            <p className="text-slate-400 mt-2">
              Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
            </p>
          </div>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-2">
             {filters.map(filter => (
               <button 
                 key={filter}
                 onClick={() => setActiveFilter(filter)}
                 className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                   activeFilter === filter 
                    ? 'bg-primary text-white shadow-lg shadow-primary/25'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700'
                 }`}
               >
                 {filter}
               </button>
             ))}
          </div>
        </div>
        
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
            <Filter className="mx-auto h-12 w-12 text-slate-600 mb-4" />
            <h3 className="text-xl font-medium text-white mb-2">No projects found</h3>
            <p className="text-slate-400">Try selecting a different category.</p>
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-surface/30 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-6">Get In Touch</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              I'm currently looking for new commissions and opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-xl">
            {/* Contact Info Cards */}
             <div className="flex flex-col md:flex-row gap-6 mb-8 justify-center pb-8 border-b border-slate-800">
                {/* Email Card */}
                <div className="flex-1 flex items-center gap-3 bg-slate-800/50 px-6 py-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
                  <Mail className="text-primary" size={24} />
                  <div className="flex flex-col text-left overflow-hidden">
                    <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Email</span>
                    <span className="text-slate-200 font-mono truncate">kaankoca522@gmail.com</span>
                  </div>
                </div>

                {/* Discord Card */}
                <div className="flex-1 flex items-center gap-3 bg-[#5865F2]/10 px-6 py-4 rounded-xl border border-[#5865F2]/20 hover:border-[#5865F2]/50 transition-colors group relative overflow-hidden">
                  <div className="relative shrink-0">
                    {discordStatus?.discord_user?.avatar ? (
                      <img 
                        src={`https://cdn.discordapp.com/avatars/${discordStatus.discord_user.id}/${discordStatus.discord_user.avatar}.png`}
                        alt="Discord Avatar"
                        className="w-10 h-10 rounded-full"
                      />
                    ) : (
                      <DiscordIcon className="text-[#5865F2] w-8 h-8" />
                    )}
                    {discordStatus && (
                      <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-2 border-slate-900 rounded-full ${getStatusColor(discordStatus.discord_status)}`} />
                    )}
                  </div>
                  
                  <div className="flex flex-col text-left mr-2 overflow-hidden">
                    <span className="text-xs text-[#5865F2] font-medium uppercase tracking-wider">Discord</span>
                    <span className="text-slate-200 font-mono font-medium truncate">
                      {discordStatus?.discord_user?.username || 'Discord ID'}
                    </span>
                  </div>

                  <button 
                    onClick={handleCopyDiscord}
                    className="ml-auto p-2 bg-[#5865F2]/10 hover:bg-[#5865F2]/30 rounded-lg text-[#5865F2] hover:text-white transition-all active:scale-95"
                    title="Copy Discord ID"
                  >
                    {copiedDiscord ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                  </button>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Name</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        id="name" 
                        name="name" 
                        maxLength={50}
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getInputStyles('name')} 
                        placeholder="Your Name" 
                      />
                      {touched.name && !errors.name && (
                        <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 pointer-events-none" size={18} />
                      )}
                      {touched.name && errors.name && (
                        <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 pointer-events-none" size={18} />
                      )}
                    </div>
                    {touched.name && errors.name && (
                      <p className="text-red-400 text-xs mt-1 animate-fade-in-down">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                    <div className="relative">
                      <input 
                        type="email" 
                        id="email" 
                        name="email" 
                        maxLength={100}
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={getInputStyles('email')}
                        placeholder="you@example.com" 
                      />
                      {touched.email && !errors.email && (
                        <CheckCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 pointer-events-none" size={18} />
                      )}
                       {touched.email && errors.email && (
                        <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 pointer-events-none" size={18} />
                      )}
                    </div>
                    {touched.email && errors.email && (
                      <p className="text-red-400 text-xs mt-1 animate-fade-in-down">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <div className="relative">
                    <textarea 
                      id="message" 
                      name="message" 
                      rows={4} 
                      maxLength={1000}
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputStyles('message')} 
                      placeholder="Hi, I'd like to commission a system..." 
                    />
                     {touched.message && !errors.message && (
                        <CheckCircle className="absolute right-3 top-4 text-green-500 pointer-events-none" size={18} />
                      )}
                       {touched.message && errors.message && (
                        <AlertCircle className="absolute right-3 top-4 text-red-500 pointer-events-none" size={18} />
                      )}
                  </div>
                  {touched.message && errors.message && (
                    <p className="text-red-400 text-xs mt-1 animate-fade-in-down">{errors.message}</p>
                  )}
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full font-bold py-4 rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
                    isSubmitted 
                      ? 'bg-green-500/10 text-green-400 border border-green-500/50 cursor-default'
                      : isSubmitting
                        ? 'bg-slate-700 text-slate-400 cursor-wait'
                        : 'bg-primary hover:bg-indigo-600 text-white shadow-primary/20 hover:shadow-primary/40'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={20} />
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle size={20} />
                      Message Sent!
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-background border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>© {new Date().getFullYear()} DevFolio. Built for Roblox Developers.</p>
      </footer>
    </div>
  );
};

export default App;