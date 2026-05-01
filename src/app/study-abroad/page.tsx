import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Briefcase } from "lucide-react";

export const metadata = {
  title: "Study Abroad Programs | SamEducation",
  description: "Find the right study abroad program based on your education level and career aspirations.",
};

const programs = [
  {
    title: "After 12th (Bachelors)",
    description: "Start your global journey early with a 3 or 4-year undergraduate degree in top destinations.",
    icon: <BookOpen className="w-8 h-8 text-primary-600" />,
  },
  {
    title: "Postgraduate (Masters)",
    description: "Accelerate your career with a specialized 1 or 2-year master's program globally.",
    icon: <GraduationCap className="w-8 h-8 text-primary-600" />,
  },
  {
    title: "MBA Programs",
    description: "Transform your leadership potential with globally recognized MBA programs.",
    icon: <Briefcase className="w-8 h-8 text-primary-600" />,
  }
];

export default function StudyAbroad() {
  return (
    <>
      <section className="bg-slate-900 py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Study Abroad Programs</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">Whether you are a high school graduate or a working professional, we have the right pathway to elevate your global career.</p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((prog, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  {prog.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">{prog.title}</h3>
                <p className="text-slate-600 mb-8">{prog.description}</p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                  Explore Options <ArrowRight size={20} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto relative">
            <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-slate-100"></div>
            
            {[
              { step: "01", title: "Profile Evaluation", desc: "We assess your background and goals." },
              { step: "02", title: "Shortlisting", desc: "Find the best fit universities and courses." },
              { step: "03", title: "Application", desc: "Submit strong, error-free applications." },
              { step: "04", title: "Visa & Departure", desc: "Secure your visa and get ready to fly." }
            ].map((item, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white border-4 border-primary-100 text-primary-600 flex items-center justify-center font-bold text-xl mb-6 shadow-sm">
                  {item.step}
                </div>
                <h4 className="text-lg font-heading font-bold text-slate-900 mb-2">{item.title}</h4>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
