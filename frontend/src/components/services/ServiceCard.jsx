import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
      }}
      viewport={{ once: true }}
      whileHover={{ y: -12 }}
      className="group relative overflow-hidden  border border-white/10 bg-white/3 backdrop-blur-2xl transition-all duration-500 hover:border-yellow-400/40 hover:shadow-[0_20px_80px_rgba(255,215,0,0.08)]"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-yellow-400/10 blur-3xl rounded-full" />
      </div>

      {/* Image */}
      <div className="relative h-80 overflow-hidden">
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent z-10" />

        {/* Image */}
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Top Badge */}
        <div className="absolute top-5 left-5 z-20">
          <span className="px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-xs tracking-[3px] uppercase text-yellow-400 font-semibold">
            Premium Service
          </span>
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-6 left-6 right-6 z-20">
          <h3 className="text-3xl font-bold text-white mb-3">
            {service.title}
          </h3>

          <p className="text-gray-300 leading-relaxed text-sm md:text-base max-w-sm">
            {service.desc}
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex items-center justify-between px-6 py-5 border-t border-white/10">
        <div>
          <p className="text-gray-500 text-sm">
            Modern • Durable • Elegant
          </p>
        </div>

        <motion.button
  whileHover={{
    scale: 1.05,
    rotate: 6,
  }}
  whileTap={{ scale: 0.92 }}
  transition={{
    type: "spring",
    stiffness: 260,
    damping: 18,
  }}
  className="relative group/button overflow-hidden w-10 h-10 rounded-2xl border border-yellow-400/30 bg-linear-to-br from-yellow-400 to-yellow-500 text-black flex items-center justify-center shadow-[0_10px_40px_rgba(255,215,0,0.25)]"
>
  {/* Glow */}
  <div className="absolute inset-0 opacity-0 group-hover/button:opacity-100 transition duration-500">
    <div className="absolute inset-0 bg-white/20 blur-xl" />
  </div>

  {/* Shine Effect */}
  <div className="absolute -left-10 top-0 h-full w-8 rotate-12 bg-white/40 blur-md transition-all duration-700 group-hover/button:left-20" />

  {/* Icon */}
  <ArrowUpRight
    size={24}
    className="relative z-10 transition-transform duration-300 group-hover/button:-translate-y-1 group-hover/button:translate-x-1"
  />
</motion.button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;