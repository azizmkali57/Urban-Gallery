"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  MessageCircle,
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  User,
  ClipboardList,
  PenLine,
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Lightbulb,
  MessageCircleHeart,
  Heart,
} from "lucide-react";

// === WHATSAPP NUMBER (Enter your number here, include country code, no + or spaces) ===
const WHATSAPP_NUMBER = "919876543210"; 

export default function ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Lock scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Redirect to WhatsApp on form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    const whatsappMessage = `*New Contact Form Inquiry* \n\n*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n\n*Message:*\n${message}`;
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen font-sans bg-[#F8F6F0] text-[#2D2D2D]">
      
      {/* --- HERO WITH FULL-BLEED BACKGROUND --- */}
      <section className="relative min-h-[100svh] w-full overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/contact-hero.png"
            alt="Urban Gallery art showcase"
            className="w-full h-full object-cover object-center"
          />
          {/* Darker overlay on mobile to make text readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F6F0]/90 via-[#F8F6F0]/60 to-transparent md:bg-none"></div>
        </div>

        {/* --- NAVBAR --- */}
        <nav className="relative z-30 flex justify-between items-center px-5 py-4 md:px-16 md:py-6">
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Urban Gallery Logo"
              className="h-8 sm:h-10 md:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex gap-8 xl:gap-10 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-[#C49B63] transition-colors">Home</Link>
            <Link href="/Collection" className="hover:text-[#C49B63] transition-colors">Collections</Link>
            <Link href="/AboutUs" className="hover:text-[#C49B63] transition-colors">About Us</Link>
            <Link href="/#collections" className="hover:text-[#C49B63] transition-colors">Gallery</Link>
            <Link href="/Contact" className="text-[#C49B63] border-b border-[#C49B63] pb-1">Contact</Link>
          </div>

          <div className="flex items-center gap-3 md:gap-4">
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank" 
              rel="noreferrer"
              className="hidden sm:flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 md:px-5 md:py-2.5 rounded-full shadow-sm text-xs md:text-sm font-medium border border-gray-100 hover:shadow-md transition-shadow"
            >
              <MessageCircle size={16} className="text-[#C49B63]" />
              Custom Order
            </a>
            
            {/* Hamburger Button (Mobile) */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden bg-[#111827] text-white p-2.5 md:p-3 rounded-full hover:bg-gray-800 transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>

        {/* --- MOBILE MENU OVERLAY --- */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex flex-col bg-[#111827] text-white p-6 lg:hidden animate-in fade-in duration-200">
            <div className="flex justify-between items-center mb-10">
              <img src="/logo.png" alt="Urban Gallery" className="h-8 brightness-0 invert" />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-white/10 rounded-full">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-xl font-serif">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/Collection" onClick={() => setMobileMenuOpen(false)}>Collections</Link>
              <Link href="/AboutUs" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <Link href="/#collections" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
              <Link href="/Contact" onClick={() => setMobileMenuOpen(false)} className="text-[#C49B63]">Contact</Link>
            </div>
            <a 
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank" 
              rel="noreferrer"
              className="mt-auto flex items-center justify-center gap-2 bg-[#C49B63] text-[#111827] py-4 rounded-full font-bold uppercase tracking-wider"
            >
              <MessageCircle size={20} />
              Custom Order
            </a>
          </div>
        )}

        {/* --- HERO CONTENT --- */}
        <div className="relative z-10 px-5 py-12 sm:py-16 md:px-16 md:py-24 flex flex-col md:flex-row items-center min-h-[calc(100svh-80px)]">
          <div className="w-full md:w-1/2">
            <p className="text-xs md:text-sm font-bold tracking-widest text-[#B38B59] mb-3 md:mb-4 uppercase">
              Contact Us
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#1F2937] leading-[1.1] mb-1 md:mb-2">
              Let's Create
            </h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#B38B59] italic mb-5 md:mb-6">
              Something Beautiful
            </h1>

            <div className="flex items-center gap-2 mb-6 md:mb-8">
              <div className="h-[1px] w-12 md:w-16 bg-[#D1C8BA]"></div>
              <Heart size={12} className="text-[#B38B59] shrink-0" />
              <div className="h-[1px] w-12 md:w-16 bg-[#D1C8BA]"></div>
            </div>

            <p className="text-[#1F2937] md:text-gray-700 max-w-md leading-relaxed text-sm md:text-base font-medium md:font-normal">
              Have a question, a custom request, or just want to say hello? We'd love
              to hear from you. Let's bring your ideas to life.
            </p>
          </div>
          <div className="w-full md:w-1/2 mt-12 md:mt-0"></div>
        </div>
      </section>

      {/* --- CONTACT INFO & FORM SECTION --- */}
      <section className="relative px-5 py-16 md:px-16 md:py-20 overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/contact-form-bg.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#F3EFE9]/90"></div>
        </div>

        {/* Content above image */}
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24">
          
          {/* Left: Get In Touch */}
          <div className="w-full lg:w-1/3">
            <h3 className="text-sm font-bold tracking-widest text-[#B38B59] mb-8 lg:mb-10 uppercase">
              Get In Touch
            </h3>
            
            <div className="space-y-6 lg:space-y-8 relative before:absolute before:left-[24px] before:top-4 before:bottom-4 before:w-[1px] before:bg-[#E5DCCF] before:-z-10">
              
              <ContactItem icon={<MapPin size={18} className="text-[#B38B59]" />} title="Our Studio" desc="123, Creative House, Art Street,<br/>Jaipur, Rajasthan 302001, India" />
              <div className="h-[1px] w-full bg-[#EBE5DA] ml-16 hidden sm:block"></div>
              
              <ContactItem icon={<Mail size={18} className="text-[#B38B59]" />} title="Email Us" desc="urbangallery.art@gmail.com" />
              <div className="h-[1px] w-full bg-[#EBE5DA] ml-16 hidden sm:block"></div>

              <ContactItem icon={<Phone size={18} className="text-[#B38B59]" />} title="Call Us" desc="+91 98765 43210" />
              <div className="h-[1px] w-full bg-[#EBE5DA] ml-16 hidden sm:block"></div>

              <ContactItem icon={<Clock size={18} className="text-[#B38B59]" />} title="Studio Hours" desc="Mon - Sat : 10:00 AM - 7:00 PM<br/>Sunday : Closed" />
              <div className="h-[1px] w-full bg-[#EBE5DA] ml-16 hidden sm:block"></div>

              <ContactItem icon={<Send size={18} className="text-[#B38B59]" />} title="DM Us" desc="We're active on Instagram!<br/>@urban.gallery.art" />
            </div>
          </div>

          {/* Right: Form */}
          <div className="w-full lg:w-2/3 mt-8 lg:mt-0">
            <h3 className="text-sm font-bold tracking-widest text-[#B38B59] mb-8 lg:mb-10 uppercase">
              Send Us A Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B38B59]" />
                  <input required name="name" value={formData.name} onChange={handleChange} type="text" placeholder="Your Name" className="w-full bg-white/60 backdrop-blur-sm border border-[#E5DCCF] rounded-md py-3.5 md:py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#B38B59] placeholder:text-gray-500" />
                </div>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B38B59]" />
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" placeholder="Your Email" className="w-full bg-white/60 backdrop-blur-sm border border-[#E5DCCF] rounded-md py-3.5 md:py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#B38B59] placeholder:text-gray-500" />
                </div>
              </div>

              <div className="relative">
                <ClipboardList size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B38B59]" />
                <input required name="subject" value={formData.subject} onChange={handleChange} type="text" placeholder="Subject" className="w-full bg-white/60 backdrop-blur-sm border border-[#E5DCCF] rounded-md py-3.5 md:py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#B38B59] placeholder:text-gray-500" />
              </div>

              <div className="relative">
                <PenLine size={16} className="absolute left-4 top-5 text-[#B38B59]" />
                <textarea required name="message" value={formData.message} onChange={handleChange} placeholder="Your Message" rows={6} className="w-full bg-white/60 backdrop-blur-sm border border-[#E5DCCF] rounded-md py-3.5 md:py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#B38B59] placeholder:text-gray-500 resize-none"></textarea>
              </div>

              <button type="submit" className="w-full sm:w-auto justify-center bg-[#111827] text-white px-8 py-3.5 md:py-4 rounded-full text-sm flex items-center gap-3 hover:bg-gray-800 transition-colors">
                Send to WhatsApp
                <ArrowRight size={16} />
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* --- FEATURES / HELP SECTION --- */}
      <section className="relative px-5 py-16 md:px-16 md:py-24 overflow-hidden">
        
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img src="/help-bg.png" alt="Artistic background" className="w-full h-full object-cover object-center" />
         
        </div>

        {/* Content Layer */}
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          
          <div className="w-full lg:w-1/3 text-center lg:text-left">
            <p className="text-xs md:text-sm font-bold tracking-widest text-[#B38B59] mb-3 md:mb-4 uppercase">
              We're Here To Help
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#1F2937] leading-tight mb-1 md:mb-2">
              Your Vision,
            </h2>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-[#B38B59] italic mb-5 md:mb-6">
              Our Priority.
            </h2>
            
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-5 md:mb-6">
              <div className="h-[1px] w-10 md:w-12 bg-[#D1C8BA]"></div>
              <Heart size={10} className="text-[#B38B59]" />
              <div className="h-[1px] w-10 md:w-12 bg-[#D1C8BA]"></div>
            </div>

            <p className="text-gray-700 text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">
              Every message matters to us. We typically reply within 24 hours and ensure you get the support you need.
            </p>
          </div>

          <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[1px] bg-[#EBE5DA] -z-10"></div>

            <FeatureItem icon={<MessageCircleHeart size={24} className="text-[#B38B59]" />} title="Quick Response" desc="We reply to all inquiries within 24 hours." />
            <FeatureItem icon={<HeartHandshake size={24} className="text-[#B38B59]" />} title="Personal Support" desc="Friendly assistance to guide you at every step." />
            <FeatureItem icon={<ShieldCheck size={24} className="text-[#B38B59]" />} title="Secure & Private" desc="Your information is safe with us, always." />
            <FeatureItem icon={<Lightbulb size={24} className="text-[#B38B59]" />} title="Custom Solutions" desc="We create based on your ideas, needs and style." />
          </div>

        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="relative text-gray-300 pt-16 pb-8 px-5 md:px-16 md:pt-20 border-t-4 border-[#C49B63] overflow-hidden">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img src="/contact-footer-bg.png" alt="" className="w-full h-full object-cover object-center" />
         
        </div>

        {/* Content above image */}
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Link href="/" className="flex items-center">
                <img src="/logo.png" alt="Urban Gallery Logo" className="h-10 sm:h-12 w-auto object-contain" />
              </Link>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              Timeless resin art that captures your memories and emotions in the most beautiful way.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#C49B63] transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#C49B63] transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#C49B63] transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="8" y2="16"/><line x1="8" x2="16" y1="12" y2="12"/><circle cx="12" cy="12" r="10"/></svg></a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#C49B63] transition-colors"><MessageCircle size={14} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-[#C49B63] text-sm font-semibold mb-5 md:mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/Collection" className="hover:text-white transition-colors">Collections</Link></li>
              <li><Link href="/AboutUs" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/#collections" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="/Contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#C49B63] text-sm font-semibold mb-5 md:mb-6">Customer Care</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="hover:text-white transition-colors">Custom Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#C49B63] text-sm font-semibold mb-5 md:mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400 mb-6 md:mb-8">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gray-500 shrink-0"/> 
                <span className="break-all">urbangallery.art@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gray-500 shrink-0"/> 
                +91 98765 43210
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gray-500 shrink-0 mt-1"/> 
                <span>Jaipur, Rajasthan, India</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="relative z-10 text-center text-xs text-gray-500 pt-6 md:pt-8 border-t border-gray-700/50 flex flex-wrap items-center justify-center gap-1">
          <span>© 2025 Urban Gallery. All Rights Reserved.</span> 
        </div>
      </footer>

    </div>
  );
}

// --- HELPER COMPONENTS ---

function ContactItem({ icon, title, desc }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#EBE5DA] flex items-center justify-center shrink-0 z-10 shadow-sm">
        {icon}
      </div>
      <div className="pt-1 min-w-0">
        <h4 className="text-[#1F2937] font-medium text-sm md:text-base mb-1">{title}</h4>
        <p className="text-xs md:text-sm text-gray-600 leading-relaxed break-words" dangerouslySetInnerHTML={{ __html: desc }}></p>
      </div>
    </div>
  );
}

function FeatureItem({ icon, title, desc }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#EBE5DA] flex items-center justify-center mb-3 md:mb-6 shadow-sm">
        {icon}
      </div>
      <h4 className="text-[#1F2937] font-medium text-sm mb-1 md:mb-2">{title}</h4>
      <p className="text-xs text-gray-600 leading-relaxed max-w-[200px]">
        {desc}
      </p>
    </div>
  );
}