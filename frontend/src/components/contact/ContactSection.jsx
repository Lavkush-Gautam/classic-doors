import { motion } from "framer-motion";

import SectionHeading from "../gallery/SectionHeading";

import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";

import { contactInfo } from "./contactData";

const ContactSection = () => {
  return (
    <section className="relative py-28 overflow-hidden bg-[#111111]">
      {/* Glow */}
      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-yellow-400/10 blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-yellow-500/10 blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Heading */}
        <SectionHeading
          subtitle="Contact Us"
          title="Let's Build Your"
          highlight="Dream Space"
          description="Get in touch with Classic Doors & Aluminium for premium aluminum doors, UPVC windows, modular furniture, and interior solutions."
        />

        {/* Layout */}
        <div className="grid gap-10 lg:grid-cols-2 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {contactInfo.map((item, index) => (
              <ContactInfoCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-[#161616]/90 backdrop-blur-2xl p-8 md:p-10"
          >
            

            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;