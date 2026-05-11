import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TestimonialCard = ({
  testimonial,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
      }}
      className="group relative overflow-hidden rounded-8 border border-white/10 bg-[#151515]/90 backdrop-blur-2xl p-8 transition-all duration-500 hover:border-yellow-400/20"
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-yellow-400/10 blur-3xl rounded-full" />
      </div>

      {/* Top */}
      <div className="relative z-10 flex items-start justify-between mb-8">
        {/* Profile */}
        <div className="flex items-center gap-4">
          {/* Avatar */}
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-linear-to-br from-yellow-300 to-yellow-500 flex items-center justify-center text-black font-bold text-lg shadow-[0_10px_30px_rgba(255,215,0,0.2)]">
              {testimonial.name.charAt(0)}
            </div>

            {/* Online Dot */}
            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-[#151515]" />
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white font-semibold text-lg">
              {testimonial.name}
            </h4>

            <p className="text-gray-500 text-sm">
              {testimonial.role}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          {[...Array(testimonial.rating)].map(
            (_, i) => (
              <Star
                key={i}
                size={15}
                className="fill-yellow-400 text-yellow-400"
              />
            )
          )}
        </div>
      </div>

      {/* Review */}
      <div className="relative z-10">
        <p className="text-gray-300 text-[15px] leading-8 font-light mb-10">
          “{testimonial.text}”
        </p>
      </div>

      {/* Bottom */}
      <div className="relative z-10 flex items-center justify-between pt-6 border-t border-white/10">
        {/* Project */}
        <div>
          <p className="text-xs uppercase tracking-[3px] text-yellow-400 mb-2">
            Project
          </p>

          <h5 className="text-white font-medium">
            {testimonial.project}
          </h5>
        </div>

        {/* Location */}
        <div className="text-right">
          <p className="text-xs uppercase tracking-[3px] text-gray-500 mb-2">
            Location
          </p>

          <h5 className="text-gray-300 font-medium">
            {testimonial.location}
          </h5>
        </div>
      </div>

      {/* Bottom Accent */}
      <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-yellow-300 to-yellow-500 transition-all duration-700 group-hover:w-full" />
    </motion.div>
  );
};

export default TestimonialCard;