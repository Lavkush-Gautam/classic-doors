import { motion } from "framer-motion";

const FeatureCard = ({
  title,
  description,
  icon: Icon,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/3 p-8 backdrop-blur-xl transition-all duration-500 hover:border-yellow-400/30 hover:shadow-[0_10px_50px_rgba(255,215,0,0.08)]"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute -top-20 -right-20 w-52 h-52 bg-yellow-400/10 blur-3xl rounded-full" />
      </div>

      {/* Icon */}
      <div className="relative z-10 mb-7">
        <div className="w-18 h-18 rounded-2xl bg-linear-to-br from-yellow-400/20 to-yellow-500/10 border border-yellow-400/20 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-400 group-hover:text-black transition-all duration-500">
          <Icon size={34} strokeWidth={2.2} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-4">
          {title}
        </h3>

        <p className="text-gray-400 leading-relaxed text-base">
          {description}
        </p>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-0.75 w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

export default FeatureCard;