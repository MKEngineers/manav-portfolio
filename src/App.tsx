import { useEffect, useRef, useState } from 'react';
import { 
  Play, ArrowRight, Youtube, Instagram, Film, Palette, 
  Sparkles, Heart, MessageSquare, Mail, Phone, MapPin,
  Linkedin, Send, Check, Star, Menu, X, ChevronRight,
  Monitor, Video, Clapperboard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAIL_RECIPIENT = 'kankotiyamanav6000@gmail.com';

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0082f3] to-[#7e6ee3] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="font-['Bebas_Neue'] text-2xl tracking-wider text-white">
              MANAV<span className="text-[#0082f3]">.KANKOTIYA</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-white/70 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a href="#contact">
              <Button className="bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] hover:opacity-90 text-white border-0">
                Hire Me
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-lg text-white/70 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] text-white mt-4">
                Hire Me
              </Button>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

// Hero Section
const particles = [...Array(30)].map(() => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 5}s`,
  animationDuration: `${4 + Math.random() * 4}s`,
}));

function HeroSection() {
  const isLoaded = true;

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-bg.jpg"
          alt="Video editing workspace"
          className="w-full h-full object-cover scale-105"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80" />
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#0082f3]/40 rounded-full animate-float"
            style={particle}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Headline */}
        <div className="space-y-2 mb-8">
          <h1 
            className={`font-['Bebas_Neue'] text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide transition-all duration-1000 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ textShadow: '0 0 40px rgba(0, 130, 243, 0.5)' }}
          >
            I EDIT
          </h1>
          <h1 
            className={`font-['Bebas_Neue'] text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide transition-all duration-1000 delay-100 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            VIDEOS THAT
          </h1>
          <h1 
            className={`font-['Bebas_Neue'] text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-wide transition-all duration-1000 delay-200 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{
              background: 'linear-gradient(135deg, #0082f3, #7e6ee3)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 60px rgba(0, 130, 243, 0.6)',
            }}
          >
            GET NOTICED
          </h1>
        </div>

        {/* Tagline */}
        <p 
          className={`text-lg sm:text-xl md:text-2xl text-white/80 mb-4 transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Freelance Video Editor | AI Videos • Reels • Shorts • Ads • Wedding Films • Marketing Content

      
        </p>

        {/* Subtitle */}
        <p 
          className={`text-base sm:text-lg text-white/60 max-w-2xl mx-auto mb-10 transition-all duration-1000 delay-400 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          Transforming raw footage into high-converting, cinematic content using AI-powered editing, storytelling, and creative visuals that grab attention and drive results.
        </p>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <a href="#portfolio">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] hover:opacity-90 text-white px-8 py-6 text-lg group animate-pulse-glow"
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Watch My Work
            </Button>
          </a>
          <a href="#contact">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 px-8 py-6 text-lg group"
            >
              Hire Me
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
}

// About Section
function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: '20+', label: 'Projects Completed' },
    { value: '1+', label: 'Years Experience' },
  ];

  const specialties = [
    { icon: Palette, label: 'Color Grading' },
    { icon: Sparkles, label: 'Motion Graphics' },
    { icon: Clapperboard, label: 'Storytelling' },
  ];

  return (
    <section 
      id="about" 
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#0082f3]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div 
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
            }`}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-[#0082f3]/20 to-[#7e6ee3]/20 rounded-2xl blur-2xl" />
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10 group">
                <img
                  src="/man.jpg"
                  alt="Manav Kankotiya - Video Editor"
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              {/* Floating Badge */}
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            {/* Section Label */}
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <span className="text-[#0082f3] text-sm font-semibold tracking-widest uppercase">
                About Me
              </span>
            </div>

            {/* Headline */}
            <h2 
              className={`font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mt-4 mb-6 transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              CREATING SCROLL-STOPPING VIDEOS
              <span className="block text-[#0082f3]">THAT DRIVE RESULTS</span>
            </h2>

            {/* Body Text */}
            <div 
              className={`space-y-4 text-white/70 text-base md:text-lg leading-relaxed transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <p>
                I’m a freelance video editor specializing in AI-powered video editing, reels, and short-form content. I create high-impact videos including Instagram reels, YouTube shorts, wedding highlights, marketing ads, and short films that grab attention and keep viewers engaged.
              </p>
              <p>
                From raw footage to final delivery, I focus on smooth editing, cinematic visuals, and storytelling that connects with your audience. Whether it’s a brand promotion, personal event, or content creation, I turn ideas into visually powerful videos that stand out in today’s fast-moving digital world.
              </p>
            </div>

            {/* Specialties */}
            <div 
              className={`flex flex-wrap gap-4 mt-8 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {specialties.map((specialty, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 hover:border-[#0082f3]/50 transition-colors"
                >
                  <specialty.icon className="w-4 h-4 text-[#0082f3]" />
                  <span className="text-sm text-white/80">{specialty.label}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 transition-all duration-700 delay-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="font-['Bebas_Neue'] text-3xl md:text-4xl text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Services Section
function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: Youtube,
      title: 'YouTube Video Editing',
      description: 'Engaging long-form content with perfect pacing, graphics, and retention optimization.',
      featured: true,
    },
    {
      icon: Instagram,
      title: 'Social Media Reels',
      description: 'Short-form content designed to stop the scroll and drive engagement.',
      featured: false,
    },
    {
      icon: Monitor,
      title: 'Commercial Ads',
      description: 'High-converting video ads that communicate your message in seconds.',
      featured: false,
    },
    {
      icon: Palette,
      title: 'Color Grading',
      description: 'Cinematic color correction that sets the perfect mood and tone.',
      featured: false,
    },
    {
      icon: Sparkles,
      title: 'Motion Graphics',
      description: 'Animated elements that explain, engage, and elevate your content.',
      featured: false,
    },
    {
      icon: Heart,
      title: 'Wedding Films',
      description: 'Emotional storytelling that captures your special day\'s magic.',
      featured: false,
    },
  ];

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className={`text-[#0082f3] text-sm font-semibold tracking-widest uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Services
          </span>
          <h2 
            className={`font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mt-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            What I Can Do For <span className="text-[#0082f3]">You</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-2xl transition-all duration-700 hover:-translate-y-2 ${
                service.featured 
                  ? 'bg-gradient-to-br from-[#0082f3]/20 to-[#7e6ee3]/20 border border-[#0082f3]/30' 
                  : 'bg-white/[0.03] border border-white/10 hover:border-[#0082f3]/30'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
                service.featured 
                  ? 'bg-gradient-to-br from-[#0082f3] to-[#7e6ee3]' 
                  : 'bg-white/10'
              }`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-['Bebas_Neue'] text-2xl text-white mb-3 tracking-wide">
                {service.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Hover Arrow */}
              <div className="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-5 h-5 text-[#0082f3]" />
              </div>

              {/* Featured Badge */}
              {service.featured && (
                <div className="absolute -top-3 left-8 px-3 py-1 bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] rounded-full">
                  <span className="text-xs text-white font-medium">Popular</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Portfolio Section
function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filters = ['All', 'Reels', 'Ads', 'YouTube', 'Events'];

  const projects = [
    {
      id: 1,
      title: 'Neon Dreams',
      category: 'Reels',
      type: 'Music Video',
      image: '/portfolio-1.jpg',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 2,
      title: 'Tech Launch 2024',
      category: 'Ads',
      type: 'Product Ad',
      image: '/portfolio-2.jpg',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 3,
      title: 'Wedding Highlights',
      category: 'Events',
      type: 'Event Film',
      image: '/portfolio-3.jpg',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 4,
      title: 'Fitness Journey',
      category: 'YouTube',
      type: 'YouTube Series',
      image: '/portfolio-4.jpg',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 5,
      title: 'Brand Story',
      category: 'Ads',
      type: 'Documentary',
      image: '/portfolio-5.jpg',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
    {
      id: 6,
      title: 'Summer Collection',
      category: 'Reels',
      type: 'Fashion Reel',
      image: '/portfolio-6.jpg',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    },
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section 
      id="portfolio" 
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span 
            className={`text-[#0082f3] text-sm font-semibold tracking-widest uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Portfolio
          </span>
          <h2 
            className={`font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mt-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Featured <span className="text-[#0082f3]">Work</span>
          </h2>
        </div>

        {/* Filter Buttons */}
        <div 
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Pulse Ring */}
                  <div className="absolute inset-0 bg-[#0082f3]/30 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                  {/* Button */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-white ml-1" fill="white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-[#0082f3] text-xs font-medium uppercase tracking-wider">
                  {project.type}
                </span>
                <h3 className="font-['Bebas_Neue'] text-2xl text-white mt-1 group-hover:translate-y-[-5px] transition-transform">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl bg-black/95 border-white/10 p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="font-['Bebas_Neue'] text-2xl text-white">
              {selectedProject?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video">
            {selectedProject && (
              <iframe
                src={selectedProject.videoUrl}
                title={selectedProject.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Marketing Director',
      avatar: '/avatar-1.jpg',
      quote: 'Alex transformed our product launch video into something truly cinematic. The engagement metrics exceeded all our expectations.',
      rating: 5,
    },
    {
      name: 'James Chen',
      role: 'Content Creator',
      avatar: '/avatar-2.jpg',
      quote: 'Working with Alex was a game-changer for my YouTube channel. The editing quality and turnaround time are unmatched.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Bride',
      avatar: '/avatar-3.jpg',
      quote: 'Our wedding video captured every emotion perfectly. Alex has an incredible eye for storytelling.',
      rating: 5,
    },
  ];

  return (
    <section 
      id="testimonials" 
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Background Quote */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] font-serif text-white/[0.02] pointer-events-none select-none">
        "
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className={`text-[#0082f3] text-sm font-semibold tracking-widest uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Testimonials
          </span>
          <h2 
            className={`font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mt-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            What Clients <span className="text-[#0082f3]">Say</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-2xl bg-white/[0.03] border border-white/10 transition-all duration-700 hover:-translate-y-2 hover:border-[#0082f3]/30 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                transitionDelay: `${200 + index * 150}ms`,
                transform: isVisible ? `rotate(${index === 0 ? '-2' : index === 2 ? '2' : '0'}deg)` : 'rotate(0deg)',
              }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-2 text-6xl text-[#0082f3]/20 font-serif">
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-white/70 text-base leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#0082f3]/30"
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-white/50">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const plans = [
    {
      name: 'Starter Plan',
      price: '$1 – $10',
      description: 'Perfect for quick & small edits',
      features: [
        '1 Short Video (up to 60 sec)',
        'Basic Cuts & Trimming',
        'Simple Transitions',
        'Basic Color Correction',
        '1 Revision',
        'Delivery: 2–3 Days',
      ],
      featured: false,
    },
    {
      name: 'Growth Plan',
      price: '$10 – $50',
      description: 'For growing creators & quality content',
      features: [
        '1–3 Videos (up to 5 min each)',
        'Smooth Transitions & Effects',
        'Color Grading',
        'Text / Captions',
        'Background Music Sync',
        '2–3 Revisions',
        'Delivery: 2 Days',
      ],
      featured: true,
    },
    {
      name: 'Pro Plan',
      price: '$50 – $100',
      description: 'For serious creators & businesses',
      features: [
        '3–5 Videos (up to 10 min each)',
        'Advanced Editing + Cinematic Effects',
        'Professional Color Grading',
        'Motion Graphics',
        'Sound Design',
        'Unlimited Revisions',
        'Fast Delivery: 24–48 Hours',
        'Dedicated Support',
      ],
      featured: false,
    },
  ];

  return (
    <section 
      id="pricing" 
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-black overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0082f3]/5 via-transparent to-[#7e6ee3]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className={`text-[#0082f3] text-sm font-semibold tracking-widest uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Pricing
          </span>
          <h2 
            className={`font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mt-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Investment <span className="text-[#0082f3]">Plans</span>
          </h2>
          <p 
            className={`text-white/60 mt-4 max-w-xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Choose the perfect package for your project needs
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 transition-all duration-700 hover:-translate-y-2 ${
                plan.featured
                  ? 'bg-gradient-to-b from-[#0082f3]/20 to-[#7e6ee3]/20 border-2 border-[#0082f3]/50 scale-105 z-10'
                  : 'bg-white/[0.03] border border-white/10 hover:border-white/20'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              {/* Featured Badge */}
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] rounded-full">
                  <span className="text-xs text-white font-medium">Most Popular</span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="font-['Bebas_Neue'] text-2xl text-white tracking-wide">
                {plan.name}
              </h3>
              <p className="text-white/50 text-sm mt-1">{plan.description}</p>

              {/* Price */}
              <div className="mt-6 mb-8">
                <span className="font-['Bebas_Neue'] text-5xl text-white">{plan.price}</span>
                <span className="text-white/50 text-sm">/project</span>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#0082f3] flex-shrink-0 mt-0.5" />
                    <span className="text-white/70 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a href="#contact">
                <Button 
                  className={`w-full py-6 text-base group ${
                    plan.featured
                      ? 'bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] hover:opacity-90 text-white'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  }`}
                >
                  Get Started
                  <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact Section
function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      project_type: formData.projectType,
      message: formData.message,
      to_email: EMAIL_RECIPIENT,
    };

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: templateParams,
        }),
      });

      if (!response.ok) {
        throw new Error(`EmailJS error: ${response.status}`);
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', projectType: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      alert('Unable to send message right now. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'kankotiyamanav6000@gmail.com', href: 'mailto:kankotiyamanav6000@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+91 9033776000', href: 'tel:+919033776000' },
    { icon: MapPin, label: 'Location', value: 'India', href: '#' },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Video, href: '#', label: 'Vimeo' },
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-[#0a0a0a] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span 
            className={`text-[#0082f3] text-sm font-semibold tracking-widest uppercase transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Contact
          </span>
          <h2 
            className={`font-['Bebas_Neue'] text-4xl sm:text-5xl md:text-6xl text-white mt-4 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Let's Create <span className="text-[#0082f3]">Together</span>
          </h2>
          <p 
            className={`text-white/60 mt-4 max-w-xl mx-auto transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Ready to bring your vision to life? Get in touch and let's discuss your project.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div 
            className={`lg:col-span-3 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            {isSubmitted ? (
              <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-['Bebas_Neue'] text-3xl text-white mb-2">Message Sent!</h3>
                <p className="text-white/60">Thank you for reaching out. I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/[0.03] border border-white/10 rounded-2xl p-8">
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Name</label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#0082f3] focus:ring-[#0082f3]/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm mb-2">Email</label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#0082f3] focus:ring-[#0082f3]/20"
                      required
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-white/70 text-sm mb-2">Project Type</label>
                  <select
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full h-10 px-3 rounded-md bg-white/5 border border-white/10 text-white focus:border-[#0082f3] focus:outline-none focus:ring-1 focus:ring-[#0082f3]/20"
                    required
                  >
                    <option value="" className="bg-[#0a0a0a]">Select project type</option>
                    <option value="youtube" className="bg-[#0a0a0a]">YouTube Video</option>
                    <option value="social" className="bg-[#0a0a0a]">Social Media Content</option>
                    <option value="commercial" className="bg-[#0a0a0a]">Commercial Ad</option>
                    <option value="wedding" className="bg-[#0a0a0a]">Wedding/Event</option>
                    <option value="other" className="bg-[#0a0a0a]">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-white/70 text-sm mb-2">Message</label>
                  <Textarea
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#0082f3] focus:ring-[#0082f3]/20 min-h-[120px]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-6 bg-gradient-to-r from-[#0082f3] to-[#7e6ee3] hover:opacity-90 text-white text-base group"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div 
            className={`lg:col-span-2 space-y-8 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#0082f3]/30 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-[#0082f3]/20 transition-colors">
                    <info.icon className="w-5 h-5 text-[#0082f3]" />
                  </div>
                  <div>
                    <div className="text-white/50 text-xs uppercase tracking-wider">{info.label}</div>
                    <div className="text-white font-medium">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white/50 text-sm uppercase tracking-wider mb-4">Follow Me</h4>
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-[#0082f3] hover:to-[#7e6ee3] hover:border-transparent hover:scale-110 transition-all group"
                  >
                    <social.icon className="w-5 h-5 text-white/70 group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/919033776000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-green-600/20 to-green-500/20 border border-green-500/30 hover:border-green-500/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-green-400 text-xs uppercase tracking-wider">Quick Chat</div>
                <div className="text-white font-medium">Message on WhatsApp</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="relative py-12 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0082f3] to-[#7e6ee3] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Film className="w-5 h-5 text-white" />
            </div>
            <span className="font-['Bebas_Neue'] text-2xl tracking-wider text-white">
              MANAV<span className="text-[#0082f3]">.KANKOTIYA</span>
            </span>
          </a>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-white/50 hover:text-white transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex gap-3">
            {[Instagram, Youtube, Linkedin].map((Icon, index) => (
              <a
                key={index}
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-[#0082f3]/20 transition-colors"
              >
                <Icon className="w-4 h-4 text-white/70" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Manav Kankotiya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
