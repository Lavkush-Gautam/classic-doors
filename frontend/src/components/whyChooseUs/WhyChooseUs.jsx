import { motion } from "framer-motion";

import FeatureCard from "./FeatureCard";
import StatsCard from "./StatsCard";
import { features, stats } from "./whyChooseData";
import SectionHeading from "../gallery/SectionHeading";

const WhyChooseUs = () => {
  return (
    <section className="relative py-28 overflow-hidden bg-(--bg-dark))">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-100 h-100 bg-yellow-400/10 blur-[140px]" />

      <div className="absolute bottom-0 left-0 w-87.5 h-87.5 bg-yellow-500/10 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <SectionHeading
          subtitle="Why Choose Us"
          title="Crafting Premium"
          highlight="Modern Spaces"
          description="We combine innovation, premium materials, and expert craftsmanship to deliver elegant aluminum, furniture, and interior solutions tailored to your needs."
        />

        {/* Features */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4 mb-24">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.id}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              index={index}
            />
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/3 backdrop-blur-2xl p-8 md:p-12"
        >
          {/* Inner Glow */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-50 bg-yellow-400/10 blur-[120px]" />
          </div>

          {/* Stats Grid */}
          <div className="relative z-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <StatsCard
                key={stat.id}
                number={stat.number}
                label={stat.label}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;