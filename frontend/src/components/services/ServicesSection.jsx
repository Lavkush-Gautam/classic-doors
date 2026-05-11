import ServiceCard from "./ServiceCard";
import SectionHeading from "./SectionHeading";
import services from "./servicesData";

const ServicesSection = () => {
  return (
    <section className="relative py-24 bg-[#111111] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-yellow-500/10 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <SectionHeading
          subtitle="Our Services"
          title="Premium Solutions"
          highlight="For Modern Spaces"
          description="We provide high-quality aluminum works, UPVC windows, modular furniture, plywood work, and interior solutions for homes, offices, and commercial projects."
        />

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;