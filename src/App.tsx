import { useState, useEffect } from 'react'

// Icons as inline SVG components
const BrainIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
    <path d="M12 6v6l4 2" />
    <path d="M8 10c0-2 1-3 4-3s4 1 4 3" />
    <path d="M8 14c0 2 1 3 4 3s4-1 4-3" />
  </svg>
)

const AutomationIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M4 4h16v16H4z" />
    <path d="M9 9h6v6H9z" />
    <path d="M4 12h5M15 12h5M12 4v5M12 15v5" />
  </svg>
)

const SocialIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3" />
    <circle cx="4" cy="6" r="2" />
    <circle cx="20" cy="6" r="2" />
    <circle cx="4" cy="18" r="2" />
    <circle cx="20" cy="18" r="2" />
    <path d="M6 7l4 3M14 10l4-3M6 17l4-3M14 14l4 3" />
  </svg>
)

const CodeIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
  </svg>
)

const ArrowIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const MenuIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)

const CloseIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 6l12 12M6 18L18 6" />
  </svg>
)

// Header Component
function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = ['Services', 'Projects', 'About', 'Contact']

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-twilight/90 backdrop-blur-md border-b border-slate-brand/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-purple-brand/20 flex items-center justify-center group-hover:bg-purple-brand/30 transition-colors">
            <span className="font-headline text-xl text-purple-brand font-light">B</span>
          </div>
          <span className="font-headline text-2xl text-smoke font-light tracking-wide">
            Bion<span className="text-purple-brand">42</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-smoke/70 hover:text-purple-brand transition-colors text-sm tracking-wide"
              >
                {item}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="bg-purple-brand text-twilight px-5 py-2 rounded-lg text-sm font-medium hover:bg-orange-brand transition-all hover:-translate-y-0.5"
            >
              Get in Touch
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-smoke p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-twilight/95 backdrop-blur-md border-t border-slate-brand/20 px-6 py-6">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="text-smoke/70 hover:text-purple-brand transition-colors text-lg"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                className="inline-block bg-purple-brand text-twilight px-6 py-3 rounded-lg font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get in Touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

// Hero Section
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-purple-brand/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-orange-brand/10 rounded-full blur-3xl animate-float delay-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-brand/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-brand/30 border border-purple-brand/20 mb-8 animate-fade-up">
            <span className="w-2 h-2 bg-purple-brand rounded-full animate-pulse" />
            <span className="text-sm text-smoke/80">AI-First Software Company</span>
          </div>

          {/* Main headline */}
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl text-smoke font-light leading-tight mb-6 animate-fade-up delay-100">
            Building the{' '}
            <span className="italic text-purple-brand">future</span>
            <br />
            of automation
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-smoke/60 max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
            We develop innovative AI-powered automations and social media projects that push the boundaries of what's possible.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <a
              href="#projects"
              className="group bg-purple-brand text-twilight px-8 py-4 rounded-xl font-medium flex items-center gap-2 hover:bg-orange-brand transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-brand/20"
            >
              View Our Work
              <ArrowIcon />
            </a>
            <a
              href="#services"
              className="border border-smoke/20 text-smoke px-8 py-4 rounded-xl font-medium hover:border-purple-brand/50 hover:bg-purple-brand/5 transition-all"
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-up delay-500">
          <span className="text-xs text-smoke/40 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-purple-brand/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}

// Services Section
function Services() {
  const services = [
    {
      icon: <BrainIcon />,
      title: 'AI Development',
      description: 'Custom AI solutions tailored to your business needs. From chatbots to predictive analytics.',
    },
    {
      icon: <AutomationIcon />,
      title: 'Process Automation',
      description: 'Streamline your workflows with intelligent automation. Save time, reduce errors.',
    },
    {
      icon: <SocialIcon />,
      title: 'Social Media Tools',
      description: 'Powerful tools for content creation, scheduling, and analytics across all platforms.',
    },
    {
      icon: <CodeIcon />,
      title: 'Custom Software',
      description: 'Bespoke applications built with modern tech stacks. Scalable and maintainable.',
    },
  ]

  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <span className="text-purple-brand text-sm tracking-widest uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="font-headline text-4xl md:text-5xl text-smoke font-light mb-4">
            Services that{' '}
            <span className="italic text-purple-brand">transform</span>
          </h2>
          <p className="text-smoke/60 text-lg">
            We combine cutting-edge AI with thoughtful design to create solutions that make a real difference.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card p-8 group cursor-pointer transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-purple-brand/10 flex items-center justify-center text-purple-brand mb-6 group-hover:bg-purple-brand/20 transition-colors">
                {service.icon}
              </div>
              <h3 className="font-headline text-2xl text-smoke font-light mb-3">
                {service.title}
              </h3>
              <p className="text-smoke/60 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Projects Section
function Projects() {
  const projects = [
    {
      title: 'AI Content Generator',
      category: 'Social Media',
      description: 'Automated content creation system that generates engaging posts tailored to your brand voice.',
      color: 'from-purple-brand/30 to-orange-brand/20',
    },
    {
      title: 'Smart Workflow Engine',
      category: 'Automation',
      description: 'Visual workflow builder that connects your tools and automates complex business processes.',
      color: 'from-orange-brand/30 to-dust/20',
    },
    {
      title: 'Analytics Dashboard',
      category: 'Data & AI',
      description: 'Real-time insights across all your social channels with AI-powered recommendations.',
      color: 'from-dust/30 to-purple-brand/20',
    },
  ]

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-brand/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-purple-brand text-sm tracking-widest uppercase mb-4 block">
              Our Work
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-smoke font-light">
              Projects that{' '}
              <span className="italic text-purple-brand">inspire</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="text-purple-brand flex items-center gap-2 hover:gap-3 transition-all"
          >
            Start a project
            <ArrowIcon />
          </a>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />

              {/* Content */}
              <div className="relative p-8 h-80 flex flex-col justify-end">
                <span className="text-smoke/50 text-sm tracking-wide mb-2">
                  {project.category}
                </span>
                <h3 className="font-headline text-2xl text-smoke font-light mb-3">
                  {project.title}
                </h3>
                <p className="text-smoke/60 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-purple-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// About Section
function About() {
  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '15+', label: 'Automations Built' },
    { value: '99%', label: 'Client Satisfaction' },
  ]

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <div>
            <span className="text-purple-brand text-sm tracking-widest uppercase mb-4 block">
              About Us
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-smoke font-light mb-6">
              Where{' '}
              <span className="italic text-purple-brand">innovation</span>
              <br />
              meets simplicity
            </h2>
            <p className="text-smoke/60 text-lg leading-relaxed mb-6">
              We're a team of developers, designers, and AI enthusiasts passionate about creating technology that makes a difference. Our AI-first approach means we don't just use artificial intelligence — we build with it at the core.
            </p>
            <p className="text-smoke/60 text-lg leading-relaxed mb-8">
              From social media automation to complex workflow systems, we tackle challenges that others avoid. Because the most interesting problems are the ones that haven't been solved yet.
            </p>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-purple-brand hover:gap-3 transition-all"
            >
              Let's work together
              <ArrowIcon />
            </a>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 text-center group cursor-default"
              >
                <div className="font-headline text-4xl md:text-5xl text-purple-brand font-light mb-2 group-hover:scale-105 transition-transform">
                  {stat.value}
                </div>
                <div className="text-smoke/50 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Contact Section
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-purple-brand/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left - Content */}
          <div>
            <span className="text-purple-brand text-sm tracking-widest uppercase mb-4 block">
              Get in Touch
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-smoke font-light mb-6">
              Let's build something{' '}
              <span className="italic text-purple-brand">extraordinary</span>
            </h2>
            <p className="text-smoke/60 text-lg leading-relaxed mb-8">
              Have a project in mind? We'd love to hear about it. Drop us a message and let's explore how we can help bring your ideas to life.
            </p>

            {/* Contact info */}
            <div className="space-y-4">
              <a
                href="mailto:hello@bion42.com"
                className="flex items-center gap-3 text-smoke/70 hover:text-purple-brand transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-brand/30 flex items-center justify-center group-hover:bg-purple-brand/20 transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 8l9 6 9-6M3 8v10a2 2 0 002 2h14a2 2 0 002-2V8M3 8l9-4 9 4" />
                  </svg>
                </div>
                hello@bion42.com
              </a>
            </div>
          </div>

          {/* Right - Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm text-smoke/70 mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-slate-brand/20 border border-slate-brand/30 text-smoke placeholder-smoke/30 focus:outline-none focus:border-purple-brand/50 transition-colors"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-smoke/70 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-slate-brand/20 border border-slate-brand/30 text-smoke placeholder-smoke/30 focus:outline-none focus:border-purple-brand/50 transition-colors"
                placeholder="your@email.com"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-smoke/70 mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-slate-brand/20 border border-slate-brand/30 text-smoke placeholder-smoke/30 focus:outline-none focus:border-purple-brand/50 transition-colors resize-none"
                placeholder="Tell us about your project..."
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-purple-brand text-twilight py-4 rounded-lg font-medium hover:bg-orange-brand transition-all hover:-translate-y-0.5"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="border-t border-slate-brand/20 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-brand/20 flex items-center justify-center">
              <span className="font-headline text-xl text-purple-brand font-light">B</span>
            </div>
            <span className="font-headline text-xl text-smoke font-light">
              Bion<span className="text-purple-brand">42</span>
            </span>
          </a>

          {/* Links */}
          <nav className="flex items-center gap-8">
            {['Services', 'Projects', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-smoke/50 hover:text-purple-brand transition-colors text-sm"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-smoke/40 text-sm">
            © 2024 Bion42. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  return (
    <div className="min-h-screen bg-twilight text-smoke relative overflow-hidden">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      <Header />

      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
