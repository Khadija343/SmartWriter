import { useState, useEffect } from 'react';
import {
  PenTool, Sparkles, MessageSquare, Brain, FolderTree,
  Search, Zap, Shield, Star, Check, ArrowRight, ChevronRight,
  Github, Twitter, Linkedin, Menu, X
} from 'lucide-react';
import { useScrollAnimation, useParallax } from '../hooks/useScrollAnimation.js';
import { testimonials, pricingPlans, featuresList } from '../utils/mockData.js';

function LandingNav({ onGetStarted }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-white/8 py-3' : 'py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <PenTool className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text-blue">SmartWriter</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Features', 'How it Works', 'Pricing', 'Testimonials'].map(item => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-sm text-slate-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => onGetStarted('login')}
            className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors"
          >
            Sign In
          </button>
          <button
            onClick={() => onGetStarted('signup')}
            className="px-5 py-2 text-sm font-medium bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5"
          >
            Get Started
          </button>
        </div>

        <button onClick={() => setMobileOpen(m => !m)} className="md:hidden p-2 text-slate-400 hover:text-white">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden glass-strong border-t border-white/8 px-4 py-4 mt-2 mx-4 rounded-2xl">
          <div className="flex flex-col gap-3">
            {['Features', 'Pricing', 'Testimonials'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-slate-300 hover:text-white py-1 transition-colors">
                {item}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-2 border-t border-white/8">
              <button onClick={() => { setMobileOpen(false); onGetStarted('login'); }}
                className="w-full px-4 py-2.5 text-sm text-slate-300 hover:text-white transition-colors text-left">
                Sign In
              </button>
              <button onClick={() => { setMobileOpen(false); onGetStarted('signup'); }}
                className="w-full px-4 py-2.5 text-sm font-medium bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl">
                Get Started Free
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero({ onGetStarted }) {
  const scrollOffset = useParallax();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(rgba(56,189,248,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            transform: `translateY(${scrollOffset * 0.1}px)`
          }}
        />

        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl animate-pulse-slow"
          style={{ transform: `translate(${-scrollOffset * 0.05}px, ${scrollOffset * 0.08}px)` }}
        />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/8 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: '1s', transform: `translate(${scrollOffset * 0.05}px, ${-scrollOffset * 0.06}px)` }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-cyan-500/4 to-transparent rounded-full"
          style={{ transform: `translate(-50%, calc(-50% + ${scrollOffset * 0.03}px))` }}
        />

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <div key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            style={{
              top: `${15 + i * 10}%`,
              left: `${8 + i * 12}%`,
              animation: `float ${4 + i * 0.7}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
              transform: `translateY(${scrollOffset * (0.02 + i * 0.005)}px)`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20 text-sm text-cyan-400 mb-8 animate-fade-in-up">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Advanced AI — Write smarter, not harder
          <ChevronRight className="w-3.5 h-3.5" />
        </div>

        {/* Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up delay-100">
          Your AI-Powered
          <br />
          <span className="gradient-text">Smart Note</span>
          <br />
          Assistant
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-200">
          Organize your thoughts, generate AI summaries, and chat with your notes.
          SmartWriter transforms how you capture and understand information.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up delay-300">
          <button
            onClick={() => onGetStarted('signup')}
            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-all hover:shadow-xl hover:shadow-cyan-500/30 hover:-translate-y-1 group"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => onGetStarted('dashboard')}
            className="flex items-center gap-2 px-8 py-3.5 glass border border-white/10 text-white font-medium rounded-xl hover:bg-white/8 hover:border-white/20 transition-all group"
          >
            Try Demo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-400" />
          </button>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up delay-400">
          <div className="flex -space-x-2">
            {['from-cyan-500 to-blue-600', 'from-emerald-500 to-teal-600', 'from-rose-500 to-pink-600', 'from-amber-500 to-orange-600', 'from-violet-500 to-purple-600'].map((g, i) => (
              <div key={i} className={`w-8 h-8 rounded-full bg-gradient-to-br ${g} border-2 border-[#0a0a0f]`} />
            ))}
          </div>
          <div className="text-sm text-slate-400">
            <span className="text-white font-semibold">12,000+</span> note-takers already using SmartWriter
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
            ))}
            <span className="text-sm text-slate-400 ml-1">4.9/5</span>
          </div>
        </div>
      </div>

      {/* Dashboard preview mockup */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 opacity-30 pointer-events-none"
        style={{ transform: `translate(-50%, ${scrollOffset * 0.15}px)` }}>
        <div className="glass rounded-t-2xl border border-white/8 h-32 mx-auto w-full" />
      </div>
    </section>
  );
}

function FeaturesSection() {
  const [ref, isVisible] = useScrollAnimation(0.1);
  const iconMap = { brain: Brain, 'message-circle': MessageSquare, 'folder-tree': FolderTree, search: Search, zap: Zap, shield: Shield };

  return (
    <section id="features" className="py-24 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-sm text-cyan-400 mb-4">
            <Zap className="w-3.5 h-3.5" />
            Powerful Features
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything you need to
            <span className="gradient-text"> think smarter</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            From AI-powered summarization to intelligent search, SmartWriter gives you superpowers for your notes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature, i) => {
            const Icon = iconMap[feature.icon] || Brain;
            return (
              <div
                key={feature.title}
                className={`glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 cursor-default ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const [ref, isVisible] = useScrollAnimation(0.1);
  const steps = [
    { number: '01', title: 'Create Your Notes', description: 'Write or paste your notes into SmartWriter\'s elegant editor with rich formatting support.', icon: PenTool },
    { number: '02', title: 'Let AI Summarize', description: 'One click and our AI condenses your notes into clear, actionable summaries.', icon: Sparkles },
    { number: '03', title: 'Chat & Explore', description: 'Ask questions about your notes and get intelligent, context-aware answers instantly.', icon: MessageSquare },
  ];

  return (
    <section id="how-it-works" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How it <span className="gradient-text">works</span></h2>
          <p className="text-slate-400 max-w-xl mx-auto">Get up and running in minutes. No complex setup required.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-cyan-500/30" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className={`text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="relative inline-block mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 flex items-center justify-center mx-auto">
                    <Icon className="w-7 h-7 text-cyan-400" />
                  </div>
                  <span className="absolute -top-2 -right-2 text-xs font-bold text-cyan-400 bg-cyan-400/10 border border-cyan-400/30 rounded-full w-6 h-6 flex items-center justify-center">
                    {step.number.slice(1)}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section id="testimonials" className="py-24" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Loved by <span className="gradient-text">thousands</span></h2>
          <p className="text-slate-400">See what our users are saying about SmartWriter.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`glass rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-700 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">"{t.content}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-sm font-semibold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-slate-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const [ref, isVisible] = useScrollAnimation(0.1);
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-600/3 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Simple, transparent <span className="gradient-text">pricing</span></h2>
          <p className="text-slate-400 mb-8">Start for free, upgrade when you need more.</p>
          <div className="inline-flex items-center gap-3 glass rounded-full px-4 py-2 border border-white/10">
            <button onClick={() => setAnnual(false)} className={`px-4 py-1.5 rounded-full text-sm transition-all ${!annual ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white'}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-4 py-1.5 rounded-full text-sm transition-all flex items-center gap-2 ${annual ? 'bg-cyan-500/20 text-cyan-400' : 'text-slate-400 hover:text-white'}`}>
              Annual <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">-20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingPlans.map((plan, i) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-6 border transition-all duration-700 hover:-translate-y-1 hover:shadow-xl ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-cyan-500/15 to-blue-600/10 border-cyan-500/30 relative shadow-lg shadow-cyan-500/15'
                  : 'glass border-white/8 hover:border-white/15 hover:shadow-black/40'
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
              <p className="text-sm text-slate-400 mb-4">{plan.description}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">${annual ? Math.floor(plan.price * 0.8) : plan.price}</span>
                {plan.price > 0 && <span className="text-slate-400 text-sm">/{plan.period}</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                plan.highlighted
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/25'
                  : 'glass border border-white/10 text-white hover:bg-white/8'
              }`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection({ onGetStarted }) {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <section className="py-24" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
        <div className={`glass rounded-3xl p-12 border border-white/8 relative overflow-hidden transition-all duration-700 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/8 to-blue-600/8 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Start writing smarter <span className="gradient-text">today</span>
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Join 12,000+ professionals who use SmartWriter to organize their thoughts and unlock their full potential.
            </p>
            <button
              onClick={() => onGetStarted('signup')}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-all hover:shadow-xl hover:shadow-cyan-500/30 hover:-translate-y-1 group"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-xs text-slate-500 mt-4">No credit card required. Free forever plan available.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ onGetStarted }) {
  return (
    <footer className="border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                <PenTool className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text-blue">SmartWriter</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Your AI-powered note assistant for smarter thinking and writing.</p>
            <div className="flex items-center gap-3 mt-4">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <button key={i} className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-white/5 transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white mb-3">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 hover:text-white transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">© 2026 SmartWriter. All rights reserved.</p>
          <p className="text-xs text-slate-600">Made with care for note-takers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage({ onNavigate }) {
  const handleGetStarted = (dest) => {
    if (dest === 'dashboard') {
      onNavigate('dashboard');
    } else if (dest === 'login') {
      onNavigate('login');
    } else {
      onNavigate('signup');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <LandingNav onGetStarted={handleGetStarted} />
      <Hero onGetStarted={handleGetStarted} />
      <FeaturesSection />
      <HowItWorks />
      <TestimonialsSection />
      <PricingSection />
      <CTASection onGetStarted={handleGetStarted} />
      <Footer onGetStarted={handleGetStarted} />
    </div>
  );
}
