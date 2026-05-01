"use client";

import Link from "next/link";
import { 
  ArrowUpRight, 
  CheckCircle2, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Plane, 
  PhoneCall, 
  ChevronRight,
  Users,
  MessagesSquare,
  Award,
  Building2
} from "lucide-react";
import { useEffect, useRef } from "react";

export default function Home() {
  const revealRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addToRefs = (el: HTMLDivElement | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  };

  const visaCountries = [
    { 
      name: "CANADA", 
      img: "https://images.pexels.com/photos/3722818/pexels-photo-3722818.jpeg?auto=compress&cs=tinysrgb&w=800",
      links: ["PR Visa", "Work Visa", "Student Visa", "Express Entry Program", "PNP", "Business Visa", "Visit Visa", "Digital Nomad Visa"]
    },
    { 
      name: "AUSTRALIA", 
      img: "https://images.pexels.com/photos/2845013/pexels-photo-2845013.jpeg?auto=compress&cs=tinysrgb&w=800",
      links: ["PR Visa", "Work Visa", "Student Visa", "Business Visa", "Visit Visa", "Global Talent Visa"]
    },
    { 
      name: "GERMANY", 
      img: "https://images.pexels.com/photos/1128408/pexels-photo-1128408.jpeg?auto=compress&cs=tinysrgb&w=800",
      links: ["Opportunity Card", "Work Visa", "Student Visa", "Visit Visa", "Business Visa"]
    },
    { 
      name: "JAPAN", 
      img: "https://images.pexels.com/photos/4151484/pexels-photo-4151484.jpeg?auto=compress&cs=tinysrgb&w=800",
      links: ["Work Visa", "Student Visa", "Business Visa", "Visit Visa"]
    },
    { 
      name: "UK", 
      img: "https://images.pexels.com/photos/460672/pexels-photo-460672.jpeg?auto=compress&cs=tinysrgb&w=800",
      links: ["Skilled Worker Visa", "Student Visa", "Innovator Visa", "Visit Visa", "Business Visa"]
    },
    { 
      name: "UAE", 
      img: "https://images.pexels.com/photos/3762284/pexels-photo-3762284.jpeg?auto=compress&cs=tinysrgb&w=800",
      links: ["Golden Visa", "Work Visa", "Student Visa", "Visit Visa", "Freelance Visa"]
    },
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Top Stats Bar */}
      <div className="border-b border-slate-200 bg-slate-50 relative z-20">
        <div className="max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4 py-3">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x-0 md:divide-x divide-slate-200">
            
            <div className="flex flex-col items-center justify-center gap-2 p-2 group cursor-default rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-3 bg-blue-100 rounded-full text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <Users size={28} className="stroke-[2]" />
              </div>
              <div className="text-slate-800 leading-tight">
                <span className="text-lg font-bold">1 Million+</span><br/>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Successful Applicants</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 p-2 group cursor-default rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-3 bg-emerald-100 rounded-full text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                <MessagesSquare size={28} className="stroke-[2]" />
              </div>
              <div className="text-slate-800 leading-tight">
                <span className="text-lg font-bold">10 Million+</span><br/>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Counselled Sessions</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 p-2 group cursor-default rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-3 bg-amber-100 rounded-full text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                <Award size={28} className="stroke-[2]" />
              </div>
              <div className="text-slate-800 leading-tight">
                <span className="text-lg font-bold">Since 1999</span><br/>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Industry Experts</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-2 p-2 group cursor-default rounded-xl hover:bg-white hover:shadow-md transition-all duration-300 transform hover:-translate-y-1">
              <div className="p-3 bg-purple-100 rounded-full text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                <Building2 size={28} className="stroke-[2]" />
              </div>
              <div className="text-slate-800 leading-tight">
                <span className="text-lg font-bold">50+ Offices</span><br/>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Global Presence</span>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative w-full max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4 py-8 md:py-12 flex flex-col md:flex-row items-center gap-6 md:gap-10 bg-white">
        <div className="absolute inset-0 bg-dot-pattern opacity-50 z-0 pointer-events-none"></div>
        
        {/* Left Image */}
        <div className="reveal w-full md:w-1/2 relative rounded-[2rem] overflow-hidden aspect-[4/3] shadow-2xl z-10" ref={addToRefs}>
          <img 
            src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1200" 
            alt="Happy professional" 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
            <h2 className="text-white text-3xl md:text-4xl font-heading font-bold mb-3">Have Questions? Chat with us</h2>
            <div className="flex items-center gap-4">
              <div className="bg-green-500 rounded-full p-3 animate-pulse">
                <PhoneCall size={24} className="text-white" />
              </div>
              <span className="text-white text-3xl font-bold tracking-wider">880 221 9999</span>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="reveal w-full md:w-1/2 flex flex-col justify-center z-10" ref={addToRefs}>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-slate-900 mb-8 leading-tight normal-case">
            What can we do for you today?
          </h1>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <Link href="/study" className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-6 px-6 rounded-xl text-center text-xl transition-colors shadow-md hover:-translate-y-1 transform duration-300">
              Study
            </Link>
            <Link href="/migrate" className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-6 px-6 rounded-xl text-center text-xl transition-colors shadow-md hover:-translate-y-1 transform duration-300">
              Migrate
            </Link>
            <Link href="/work" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-6 px-6 rounded-xl text-center text-xl transition-colors shadow-md hover:-translate-y-1 transform duration-300">
              Work
            </Link>
            <Link href="/visit" className="bg-green-500 hover:bg-green-600 text-white font-bold py-6 px-6 rounded-xl text-center text-xl transition-colors shadow-md hover:-translate-y-1 transform duration-300">
              Visit
            </Link>
          </div>

          <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl bg-white shadow-sm w-max hover:shadow-md transition-shadow">
            <div className="bg-red-100 p-3 rounded-full text-red-500">
              <PhoneCall size={24} />
            </div>
            <div>
              <p className="text-slate-700 font-medium text-base">Don't know what to do?</p>
              <Link href="/contact" className="text-red-500 font-bold text-base hover:underline">
                Get free Counselling?
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Visa Section */}
      <section className="border-t border-slate-200 py-12 bg-slate-50 bg-grid-pattern relative">
        <div className="reveal max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4 z-10 relative" ref={addToRefs}>
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-3 normal-case">Popular Visa</h2>
            <p className="text-slate-600 text-lg">
              SamEducation offers expert guidance and support that increases your chances of visa success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visaCountries.map((country, i) => (
              <div key={i} className="group relative bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col h-72 hover:-translate-y-1">
                {/* Background Image Container */}
                <div className="absolute inset-0 bg-slate-900 z-0">
                  <img src={country.img} alt={country.name} className="w-full h-full object-cover opacity-40 group-hover:opacity-10 transition-opacity duration-500 group-hover:scale-110 transform" />
                </div>
                
                {/* Default State (Title) */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end z-10 group-hover:opacity-0 transition-opacity duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-1.5 bg-red-500 rounded-full"></div>
                    <h3 className="text-white font-bold text-2xl uppercase tracking-wider">{country.name}</h3>
                  </div>
                </div>

                {/* Hover State (Details) */}
                <div className="absolute inset-0 p-8 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white flex flex-col">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-6 h-1.5 bg-red-500 rounded-full"></div>
                    <h3 className="text-slate-900 font-bold text-2xl uppercase tracking-wider">{country.name}</h3>
                  </div>
                  <ul className="space-y-3 overflow-y-auto pr-2 custom-scrollbar">
                    {country.links.map((link, j) => (
                      <li key={j}>
                        <Link href={`/visa/${country.name.toLowerCase()}/${link.toLowerCase().replace(/ /g, '-')}`} className="flex items-center text-base font-medium text-slate-600 hover:text-primary-600 transition-colors">
                          <ChevronRight size={18} className="text-slate-400 mr-3 flex-shrink-0" />
                          {link}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Standard Section */}
      <section className="py-8 bg-white">
        <div className="reveal max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4" ref={addToRefs}>
          <div className="flex flex-col md:flex-row min-h-[350px] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
            {/* Left Side (Pillar representation) */}
            <div className="w-full md:w-1/2 bg-slate-50 bg-dot-pattern flex items-center justify-center p-8 md:p-12 relative">
              <div className="absolute left-0 top-1/4 bottom-1/4 w-4 bg-red-500 rounded-r-lg"></div>
              <div className="flex items-center gap-10 max-w-lg mx-auto">
                <div className="flex flex-col items-center gap-8 text-center text-slate-700 font-bold text-base">
                  <div className="border-b-2 border-slate-300 pb-3 w-full uppercase tracking-widest hover:text-red-500 transition-colors cursor-default">Ethical Counselling</div>
                  <div className="border-b-2 border-slate-300 pb-3 w-full uppercase tracking-widest hover:text-red-500 transition-colors cursor-default">Disciplined Execution</div>
                  <div className="border-b-2 border-slate-300 pb-3 w-full uppercase tracking-widest hover:text-red-500 transition-colors cursor-default">Clear Value</div>
                </div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-slate-900 leading-tight text-center">
                  The SamEducation <br/>Trust Standard
                </div>
              </div>
            </div>
            
            {/* Right Side */}
            <div className="w-full md:w-1/2 bg-purple-700 p-8 md:p-16 flex flex-col justify-center text-white relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-600 rounded-full blur-[80px]"></div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 normal-case relative z-10">The SamEducation Trust Standard</h2>
              <p className="text-purple-100 mb-8 text-xl relative z-10">Ethical counselling | Disciplined execution | Clear value.</p>
              <div className="flex flex-wrap gap-4 relative z-10">
                <Link href="/consultation" className="border-2 border-white text-white hover:bg-white hover:text-purple-700 font-bold py-3 px-8 rounded-xl text-lg transition-colors shadow-lg hover:shadow-xl">
                  Free Consultation
                </Link>
                <Link href="/about" className="border-2 border-white/30 text-white hover:border-white font-bold py-3 px-8 rounded-xl text-lg transition-colors">
                  Learn more...
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Migrate Section */}
      <section className="py-8 bg-slate-50 bg-grid-pattern">
        <div className="reveal max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4" ref={addToRefs}>
          <div className="flex flex-col md:flex-row min-h-[350px] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
            {/* Left Side */}
            <div className="w-full md:w-1/2 bg-purple-800 p-8 md:p-16 flex flex-col justify-center text-white relative overflow-hidden">
              <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-purple-600 rounded-full blur-[80px]"></div>
              <div className="absolute right-0 top-1/4 bottom-1/4 w-4 bg-red-500 rounded-l-lg z-10"></div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 normal-case relative z-10">Migrate</h2>
              <p className="text-purple-100 mb-8 text-xl relative z-10">Get personalized migration solutions and join the millions. Sign-up today!</p>
              <div className="flex flex-wrap gap-4 relative z-10">
                <Link href="/migrate/canada" className="border-2 border-white/50 text-white hover:border-white hover:bg-white/10 font-bold py-3 px-10 rounded-xl text-lg transition-colors">
                  Canada
                </Link>
                <Link href="/migrate/australia" className="border-2 border-white/50 text-white hover:border-white hover:bg-white/10 font-bold py-3 px-10 rounded-xl text-lg transition-colors">
                  Australia
                </Link>
              </div>
            </div>
            
            {/* Right Side */}
            <div className="w-full md:w-1/2 relative group overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Happy migrant" 
                className="w-full h-full object-cover min-h-[350px] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Study Section */}
      <section className="py-8 bg-white">
        <div className="reveal max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4" ref={addToRefs}>
          <div className="flex flex-col md:flex-row-reverse min-h-[350px] rounded-2xl overflow-hidden shadow-lg border border-slate-100">
            {/* Right Side */}
            <div className="w-full md:w-1/2 bg-amber-500 p-8 md:p-16 flex flex-col justify-center text-slate-900 relative overflow-hidden">
              <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-amber-400 rounded-full blur-[80px]"></div>
              <div className="absolute left-0 top-1/4 bottom-1/4 w-4 bg-red-500 rounded-r-lg z-10"></div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4 normal-case relative z-10">Study</h2>
              <p className="text-slate-800 mb-8 text-xl font-bold relative z-10">Discover your career opportunities</p>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <Link href="/study/school" className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold py-3 px-4 text-center rounded-xl text-lg transition-colors">
                  School students
                </Link>
                <Link href="/study/graduates" className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold py-3 px-4 text-center rounded-xl text-lg transition-colors">
                  Graduates
                </Link>
                <Link href="/study/professional" className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold py-3 px-4 text-center rounded-xl text-lg transition-colors">
                  Professional
                </Link>
                <Link href="/study/parent" className="border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white font-bold py-3 px-4 text-center rounded-xl text-lg transition-colors">
                  Parent
                </Link>
              </div>
            </div>
            
            {/* Left Side */}
            <div className="w-full md:w-1/2 relative group overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Student studying" 
                className="w-full h-full object-cover min-h-[350px] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Update Section */}
      <section className="py-12 bg-slate-50 border-t border-slate-200 bg-dot-pattern">
        <div className="reveal max-w-[98%] xl:max-w-350 mx-auto px-2 sm:px-4" ref={addToRefs}>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-10 text-center normal-case">Latest from SamEducation</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* News Column */}
            <div className="group border border-slate-200 rounded-2xl overflow-hidden flex flex-col h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white">
              <div className="relative h-64 overflow-hidden">
                <img src="https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=800" alt="SamEducation News" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-5 left-5 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wider shadow-lg">Press Release</div>
              </div>
              <div className="p-8 flex flex-col grow">
                <h3 className="font-bold text-2xl text-slate-900 mb-4 leading-snug group-hover:text-red-500 transition-colors">
                  SamEducation Launches AI-Driven Scholarship Matching Platform
                </h3>
                <p className="text-base text-slate-600 mb-8 line-clamp-3">
                  We are thrilled to announce our new AI-based platform that instantly matches students with over 10,000 global scholarships based on their academic profiles and preferences.
                </p>
                <div className="mt-auto pt-6 border-t border-slate-100 text-center">
                  <Link href="/news" className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-xl text-lg transition-colors w-full shadow-md hover:shadow-lg">
                    See All News
                  </Link>
                </div>
              </div>
            </div>

            {/* Blogs Column */}
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="group relative border border-slate-200 rounded-2xl overflow-hidden h-[calc(50%-1rem)] hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <img src="https://images.pexels.com/photos/3184328/pexels-photo-3184328.jpeg?auto=compress&cs=tinysrgb&w=800" alt="SamEducation Success" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-linear-to-t from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-end p-8">
                  <span className="text-red-400 text-xs font-bold uppercase tracking-wider mb-2">Student Success</span>
                  <h3 className="text-white font-bold text-xl leading-snug group-hover:text-red-300 transition-colors">
                    Why 10,000+ Students Chose SamEducation for Their Study Abroad Journey
                  </h3>
                </div>
              </div>
              <div className="group relative border border-slate-200 rounded-2xl overflow-hidden h-[calc(50%-1rem)] hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <img src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Ivy League Guide" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-end p-8">
                  <span className="text-red-400 text-xs font-bold uppercase tracking-wider mb-2">Expert Guide</span>
                  <h3 className="text-white font-bold text-xl leading-snug group-hover:text-red-300 transition-colors">
                    SamEducation's Ultimate Guide to Ivy League Admissions in 2026
                  </h3>
                </div>
              </div>
              <div className="text-center mt-1">
                <Link href="/blogs" className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-xl text-lg transition-colors shadow-md hover:shadow-lg">
                  See All Blogs
                </Link>
              </div>
            </div>

            {/* Jobs/Events Column */}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="flex items-center justify-between mb-8">
                <span className="text-lg font-bold text-slate-800 uppercase tracking-wider">Upcoming Events</span>
                <div className="w-10 h-1.5 bg-red-500 rounded-full"></div>
              </div>
              
              <div className="space-y-6 flex-grow">
                <div className="group/item border-b border-slate-200 pb-6 last:border-0 cursor-pointer">
                  <div className="text-sm font-bold text-red-500 mb-2">MAY 24, 2026</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3 leading-snug group-hover/item:text-red-500 transition-colors">
                    SamEducation Global Career Fair: Connect with Top Employers in Europe
                  </h3>
                  <Link href="#" className="text-slate-500 text-sm font-bold group-hover/item:text-red-500 transition-colors flex items-center gap-1">
                    Register Now <ChevronRight size={16} />
                  </Link>
                </div>
                
                <div className="group/item border-b border-slate-200 pb-6 last:border-0 cursor-pointer">
                  <div className="text-sm font-bold text-red-500 mb-2">MAY 18, 2026</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3 leading-snug group-hover/item:text-red-500 transition-colors">
                    Webinar: Navigating Post-Study Work Visas in Australia & Canada
                  </h3>
                  <Link href="#" className="text-slate-500 text-sm font-bold group-hover/item:text-red-500 transition-colors flex items-center gap-1">
                    Join Webinar <ChevronRight size={16} />
                  </Link>
                </div>
                
                <div className="group/item border-b border-slate-200 pb-6 last:border-0 cursor-pointer">
                  <div className="text-sm font-bold text-red-500 mb-2">MAY 10, 2026</div>
                  <h3 className="font-bold text-slate-900 text-lg mb-3 leading-snug group-hover/item:text-red-500 transition-colors">
                    Alumni Spotlight: How Rahul Landed a Tech Lead Role in Berlin
                  </h3>
                  <Link href="#" className="text-slate-500 text-sm font-bold group-hover/item:text-red-500 transition-colors flex items-center gap-1">
                    Read Story <ChevronRight size={16} />
                  </Link>
                </div>
              </div>
              
              <div className="mt-8 pt-6 text-center border-t border-slate-200">
                <Link href="/events" className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-xl text-lg transition-colors w-full shadow-md hover:shadow-lg">
                  See All Events
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Paragraph Section */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="reveal max-w-[98%] xl:max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={addToRefs}>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-8 normal-case">India's No.1 Immigration & Study Visa Consultant</h2>
          <div className="text-slate-600 text-lg leading-relaxed text-justify space-y-6">
            <p>
              SamEducation is India's No.1 Overseas Career and Immigration Consultant, and presumably the world's largest B2C immigration consulting firm, established in 1999. With 40+ company-owned and managed offices across India, the United Arab Emirates, the United Kingdom, Australia, and Canada, and a team of 1500+ employees, SamEducation has served over 1 million customers as a trusted immigration consultant.
            </p>
            <p>
              The firm provides end-to-end guidance for Canada PR (Express Entry, PNP), Australia PR (Subclass 189/190), UK Skilled Worker Visa, Germany Opportunity Card, and study visas, having counselled over 10 million applicants.
            </p>
            <p>
              SamEducation is a Licensed Recruitment Agent in India and also an IATA travel agent, offering personalized one-on-one immigration consulting and counselling to over 1,00,000 individual inquiries every month. Over 50% of its customers come through word-of-mouth, reflecting strong client trust in our immigration consultant services. No other immigration consultant understands overseas careers as SamEducation does.
            </p>
          </div>
        </div>
      </section>

      {/* Global Indian Section */}
      <section className="py-12 bg-slate-50 border-t border-slate-200 bg-grid-pattern">
        <div className="reveal max-w-[98%] xl:max-w-[1400px] mx-auto px-2 sm:px-4" ref={addToRefs}>
          <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-xl border border-slate-100">
            {/* Left Side */}
            <div className="w-full md:w-1/2 bg-white p-10 md:p-20 flex flex-col justify-center items-center text-center">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-slate-900 mb-6 normal-case">Global Indian</h2>
              <p className="text-slate-600 text-xl leading-relaxed max-w-lg">
                We highlight Indians and stakeholders who shape the identity and perception of India and Indians abroad, while showcasing cross-border journeys of Indians who found their purpose and chose to give back.
              </p>
            </div>
            
            {/* Right Side */}
            <div className="w-full md:w-1/2 bg-slate-900 relative min-h-[400px] group overflow-hidden">
              <div className="absolute left-0 bottom-0 top-0 w-4 bg-red-500 z-10"></div>
              {/* World Map Background Placeholder */}
              <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Global Indians" 
                className="w-full h-full object-cover opacity-60 mix-blend-luminosity group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
