import Link from "next/link";
import { MapPin, GraduationCap, DollarSign, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Study in Canada | SamEducation",
  description: "Comprehensive guide to studying in Canada: top universities, visa requirements, costs, and scholarships.",
};

export default function DestinationCanada() {
  return (
    <>
      <section className="bg-slate-900 pt-20 pb-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-linear-to-t from-slate-900 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-white font-medium mb-6 text-sm border border-white/30">
            <MapPin size={16} /> North America
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6">Study in Canada</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">Experience world-class education, multicultural diversity, and excellent post-study work opportunities in one of the safest countries globally.</p>
          <Link href="/contact" className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-4 rounded-full text-center transition-all shadow-lg hover:shadow-primary-600/25 inline-flex items-center gap-2">
            Get Free Assessment <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-slate-100 -mt-16 relative z-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 text-center">
            <div>
              <div className="flex justify-center text-primary-600 mb-4"><GraduationCap size={32} /></div>
              <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Top Universities</h4>
              <div className="text-2xl font-bold font-heading text-slate-900">90+</div>
            </div>
            <div>
              <div className="flex justify-center text-primary-600 mb-4"><DollarSign size={32} /></div>
              <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Avg. Tuition/Yr</h4>
              <div className="text-2xl font-bold font-heading text-slate-900">$15k - $35k</div>
            </div>
            <div>
              <div className="flex justify-center text-primary-600 mb-4"><Clock size={32} /></div>
              <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Post-Study Work</h4>
              <div className="text-2xl font-bold font-heading text-slate-900">Up to 3 Years</div>
            </div>
            <div>
              <div className="flex justify-center text-primary-600 mb-4"><CheckCircle2 size={32} /></div>
              <h4 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">Visa Success</h4>
              <div className="text-2xl font-bold font-heading text-slate-900">High</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">Why Choose Canada?</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0 mt-1">1</div>
                  <div>
                    <h4 className="text-xl font-heading font-bold text-slate-900 mb-2">Quality of Education</h4>
                    <p className="text-slate-600 leading-relaxed">Canadian degrees are globally recognized. The country boasts 8 universities in the top 200 QS World University Rankings.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0 mt-1">2</div>
                  <div>
                    <h4 className="text-xl font-heading font-bold text-slate-900 mb-2">Affordability</h4>
                    <p className="text-slate-600 leading-relaxed">Compared to the US and UK, Canada offers lower tuition fees while maintaining excellent academic standards.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center shrink-0 mt-1">3</div>
                  <div>
                    <h4 className="text-xl font-heading font-bold text-slate-900 mb-2">Work While Studying</h4>
                    <p className="text-slate-600 leading-relaxed">International students can work up to 24 hours per week during semesters and full-time during scheduled breaks.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" 
                alt="Students studying together" 
                className="rounded-3xl shadow-xl w-full object-cover aspect-[4/5]"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 mb-20">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-slate-900 mb-8 text-center">Admission Requirements</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Undergraduate (Bachelors)</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> 12th Grade with minimum 65-70%</li>
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> IELTS (6.0 - 6.5) or TOEFL (80+)</li>
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> Statement of Purpose (SOP)</li>
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> Letter of Recommendation (LOR)</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-xl font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Postgraduate (Masters)</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> 3 or 4-year Bachelor's Degree (65%+)</li>
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> IELTS (6.5 - 7.0) or equivalent</li>
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> GRE/GMAT for specific programs</li>
                  <li className="flex items-center gap-3 text-slate-600"><CheckCircle2 className="text-primary-600 shrink-0" size={20} /> 2-3 Letters of Recommendation</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-6">Ready to apply to Canadian Universities?</h3>
            <Link href="/contact" className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-4 rounded-full text-center transition-all shadow-lg inline-flex items-center gap-2">
              Start Your Application Process <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
