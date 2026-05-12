import Image from "next/image";

const experiences = [
  {
    title: "Virtual Showroom",
    description: "Explore every detail in 360°",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop",
    offset: false,
  },
  {
    title: "Test Drive",
    description: "Book your exclusive session",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop",
    offset: true,
  },
  {
    title: "Configurator",
    description: "Design your perfect vehicle",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
    offset: false,
  },
  {
    title: "Concierge",
    description: "White glove service",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop",
    offset: true,
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-32 px-8 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-sm tracking-[0.3em] text-gray-500 mb-4">THE EXPERIENCE</p>
          <h2 className="text-4xl md:text-6xl font-light">
            Beyond <span className="font-serif italic">Driving</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <div
              key={exp.title}
              className={`group relative h-96 overflow-hidden cursor-pointer ${exp.offset ? "lg:mt-12" : ""}`}
              data-cursor="hover"
            >
              <Image
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 25vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 p-6">
                <h3 className="text-xl font-light mb-2">{exp.title}</h3>
                <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}