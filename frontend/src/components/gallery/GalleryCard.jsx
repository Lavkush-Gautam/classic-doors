import { motion } from "framer-motion";

const GalleryCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
      }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/3 backdrop-blur-xl"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 z-10">
        <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-yellow-400/10 blur-3xl rounded-full" />
      </div>

      {/* Image */}
      <div className="relative overflow-hidden h-105">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent z-10" />

        {/* Category Badge */}
        <div className="absolute top-5 left-5 z-20">
          <span className="px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[11px] tracking-[3px] uppercase text-yellow-400 font-semibold">
            {item.category}
          </span>
        </div>

        {/* Bottom Content */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-3">
              {item.title}
            </h3>

            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              {item.description}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Border Glow */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-yellow-400 transition-all duration-500 group-hover:w-full" />
    </motion.div>
  );
};

export default GalleryCard;