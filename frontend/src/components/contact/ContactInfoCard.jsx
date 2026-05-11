import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const ContactInfoCard = ({
  item,
  index,
}) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
      }}
      className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-[#141414]/90 backdrop-blur-2xl p-6 md:p-7 transition-all duration-500 hover:border-yellow-400/20 hover:shadow-[0_20px_80px_rgba(255,215,0,0.08)]"
    >
      {/* Premium Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-yellow-400/10 blur-3xl rounded-full" />
      </div>

      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 h-[2px] w-0 bg-gradient-to-r from-yellow-300 to-yellow-500 transition-all duration-700 group-hover:w-full" />

      {/* Content */}
      <div className="relative z-10 flex items-start justify-between gap-5">
        {/* Left */}
        <div className="flex items-start gap-5">
          {/* Icon */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 bg-yellow-400/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition duration-500" />

            <div className="relative w-16 h-16 rounded-2xl border border-yellow-400/20 bg-gradient-to-br from-yellow-400/15 to-yellow-500/5 flex items-center justify-center text-yellow-400 shadow-[0_10px_30px_rgba(255,215,0,0.08)]">
              <Icon size={28} />
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-[11px] uppercase tracking-[3px] text-yellow-400 mb-3 font-medium">
              {item.label}
            </p>

            <h3 className="text-white/90 text-sm md:text-base leading-relaxed font-medium max-w-sm">
              {item.value}
            </h3>
          </div>
        </div>

        {/* Arrow */}
        <motion.div
          whileHover={{
            rotate: 45,
          }}
          className="hidden md:flex w-11 h-11 rounded-xl border border-white/10 bg-white/[0.03] items-center justify-center text-gray-500 group-hover:text-yellow-400 group-hover:border-yellow-400/20 transition-all duration-500"
        >
          <ArrowUpRight size={18} />
        </motion.div>
      </div>

      {/* Bottom Blur */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-20 bg-yellow-400/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-700" />
    </motion.div>
  );
};

export default ContactInfoCard;