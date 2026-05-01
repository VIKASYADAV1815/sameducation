import { CheckCircle2, Users, Award, Target } from "lucide-react";

export const metadata = {
  title: "About Us | SamEducation",
  description: "Learn about SamEducation's mission to architect global careers with transparency and expertise.",
};

export default function About() {
  return (
    <>
      <section className="bg-slate-900 py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Our Story</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">We don't just process applications. We architect global careers.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">Mission & Vision</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Founded with a singular vision to make global education accessible, transparent, and outcome-oriented. At SamEducation, we believe every ambitious student deserves the right guidance to reach their full potential on the world stage.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Over the past decade, we have grown from a small counseling desk to India's most trusted overseas education consultancy, placing over 10,000 students in 500+ partner universities globally.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="bg-primary-50 p-6 rounded-2xl">
                  <Target className="w-10 h-10 text-primary-600 mb-4" />
                  <h4 className="font-heading font-bold text-slate-900 mb-2">Our Mission</h4>
                  <p className="text-sm text-slate-600">To simplify global education through unbiased, data-driven counseling.</p>
                </div>
                <div className="bg-primary-50 p-6 rounded-2xl">
                  <Award className="w-10 h-10 text-primary-600 mb-4" />
                  <h4 className="font-heading font-bold text-slate-900 mb-2">Our Vision</h4>
                  <p className="text-sm text-slate-600">To be the most trusted architect of international careers worldwide.</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                  alt="Team collaborating" 
                  className="w-full object-cover aspect-4/3"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={24} />
              </div>
              <h4 className="font-heading font-bold text-slate-900 mb-3 text-xl">Integrity</h4>
              <p className="text-slate-600 text-sm">We provide honest, unbiased advice. Your success is our primary metric, not university commissions.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h4 className="font-heading font-bold text-slate-900 mb-3 text-xl">Student-First</h4>
              <p className="text-slate-600 text-sm">Every recommendation is tailored to the student's unique profile, budget, and long-term career aspirations.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h4 className="font-heading font-bold text-slate-900 mb-3 text-xl">Excellence</h4>
              <p className="text-slate-600 text-sm">We demand the highest standards in our documentation, visa preparation, and counseling quality.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
