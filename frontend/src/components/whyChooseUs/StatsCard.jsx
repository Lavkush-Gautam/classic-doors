import { motion } from "framer-motion";

const StatsCard = ({
  number,
  label,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#161616] p-8 md:p-10 transition-all duration-500 hover:border-yellow-400/20"
    >
      {/* Top Accent */}
      <div className="absolute top-0 left-0 h-1 w-full bg-linear-to-r from-yellow-400 to-yellow-600 opacity-80" />

      {/* Background Glow */}
      <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-yellow-400/5 blur-3xl group-hover:bg-yellow-400/10 transition-all duration-500" />

      {/* Number */}
      <div className="relative z-10">
        <h3 className="text-5xl md:text-6xl font-black text-white tracking-tight">
          <span className="text-yellow-400">
            {number}
          </span>
        </h3>

        {/* Small Divider */}
        <div className="w-14 h-0.5 bg-yellow-400/70 rounded-full mt-5 mb-5" />

        {/* Label */}
        <p className="text-gray-400 text-lg font-medium leading-relaxed">
          {label}
        </p>
      </div>

      {/* Bottom Hover Line */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

export default StatsCard;