import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";

export const metadata = {
  title: "Top Study Abroad Destinations | SamEducation",
  description: "Explore the best countries for international students including Canada, UK, USA, and Australia.",
};

const destinations = [
  {
    id: "canada",
    name: "Canada",
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=2011&auto=format&fit=crop",
    description: "World-class education with clear pathways to permanent residency and post-study work opportunities.",
    universities: "90+",
    students: "400k+"
  },
  {
    id: "uk",
    name: "United Kingdom",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2070&auto=format&fit=crop",
    description: "Home to some of the world's oldest and most prestigious universities with 2-year post-study work visas.",
    universities: "130+",
    students: "600k+"
  },
  {
    id: "usa",
    name: "United States",
    image: "https://images.unsplash.com/photo-1498462440456-0dba182e775b?q=80&w=2070&auto=format&fit=crop",
    description: "The premier destination for technology, business, and research with OPT opportunities up to 3 years.",
    universities: "4000+",
    students: "1M+"
  },
  {
    id: "australia",
    name: "Australia",
    image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2130&auto=format&fit=crop",
    description: "High quality of life, excellent educational standards, and generous post-study work rights.",
    universities: "40+",
    students: "700k+"
  }
];

export default function Destinations() {
  return (
    <>
      <section className="bg-slate-900 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Choose Your Destination</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">Discover world-class education systems and find the perfect country for your academic and career aspirations.</p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {destinations.map((dest) => (
              <Link href={`/destinations/${dest.id}`} key={dest.id} className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-all z-10"></div>
                  <img 
                    src={dest.image} 
                    alt={`Study in ${dest.name}`} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <MapPin size={16} className="text-primary-600" />
                    <span className="font-semibold text-slate-900">{dest.name}</span>
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <p className="text-slate-600 mb-6 flex-grow">{dest.description}</p>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                    <div className="flex gap-6">
                      <div>
                        <div className="text-sm text-slate-500 mb-1">Universities</div>
                        <div className="font-semibold text-slate-900">{dest.universities}</div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-500 mb-1">Intl. Students</div>
                        <div className="font-semibold text-slate-900">{dest.students}</div>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
