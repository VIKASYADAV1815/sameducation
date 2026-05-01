import Link from "next/link";
import { ArrowRight, GraduationCap, Briefcase, FileText, Landmark } from "lucide-react";

export const metadata = {
  title: "Study Abroad Services | SamEducation",
  description: "Comprehensive end-to-end overseas education consulting from shortlisting to post-landing support.",
};

const services = [
  {
    title: "University Shortlisting",
    description: "We analyze your academic profile, career goals, and budget to create a tailored list of safe, moderate, and ambitious universities.",
    icon: <Landmark className="w-8 h-8 text-primary-600" />,
  },
  {
    title: "Admissions Support",
    description: "End-to-end application management including form filling, deadline tracking, and document verification to maximize acceptance chances.",
    icon: <FileText className="w-8 h-8 text-primary-600" />,
  },
  {
    title: "SOP & LOR Guidance",
    description: "Expert editing and strategy for Statements of Purpose and Letters of Recommendation to make your profile stand out to admissions committees.",
    icon: <Briefcase className="w-8 h-8 text-primary-600" />,
  },
  {
    title: "Visa Assistance",
    description: "Comprehensive visa support including document checklists, financial planning advice, and mock interviews for a hassle-free approval.",
    icon: <GraduationCap className="w-8 h-8 text-primary-600" />,
  }
];

export default function Services() {
  return (
    <>
      <section className="bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Our Services</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">End-to-end guidance for your international education journey. We take the stress out of the application process.</p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-8">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {service.description}
                </p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                  Get Started <ArrowRight size={20} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">Need a custom plan?</h2>
          <p className="text-lg text-slate-600 mb-10">Every student's journey is unique. Schedule a consultation with our experts to map out your personalized study abroad strategy.</p>
          <Link href="/contact" className="bg-primary-600 hover:bg-primary-700 text-white font-medium px-8 py-4 rounded-full text-center transition-all shadow-lg inline-block">
            Book a Strategy Session
          </Link>
        </div>
      </section>
    </>
  );
}
