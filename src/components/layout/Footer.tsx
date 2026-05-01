import Link from "next/link";
import { GraduationCap, Globe, MessageCircle, Camera, Briefcase, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary-500 p-2 rounded-lg text-white">
                <GraduationCap size={24} />
              </div>
              <span className="font-heading font-bold text-2xl text-white tracking-tight">
                sameducation<span className="text-primary-500">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Expert educational consulting with transparent guidance, destination expertise, and measurable outcomes for your global future.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Camera size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors">
                <Briefcase size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-6">Destinations</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/destinations/canada" className="hover:text-primary-400 transition-colors">Study in Canada</Link></li>
              <li><Link href="/destinations/uk" className="hover:text-primary-400 transition-colors">Study in UK</Link></li>
              <li><Link href="/destinations/usa" className="hover:text-primary-400 transition-colors">Study in USA</Link></li>
              <li><Link href="/destinations/australia" className="hover:text-primary-400 transition-colors">Study in Australia</Link></li>
              <li><Link href="/destinations/germany" className="hover:text-primary-400 transition-colors">Study in Germany</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">University Shortlisting</Link></li>
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">Admissions Support</Link></li>
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">SOP & LOR Guidance</Link></li>
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">Visa Assistance</Link></li>
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">Education Loan Support</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-500 shrink-0 mt-0.5" />
                <span>123 Global Avenue, Education Hub,<br />New Delhi, India 110001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-500 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-500 shrink-0" />
                <span>hello@sameducation.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} SamEducation. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
