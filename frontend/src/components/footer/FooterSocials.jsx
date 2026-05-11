import { motion } from "framer-motion";
import {
  ArrowUpRight,
} from "lucide-react";

const FooterSocials = ({
  socialLinks,
}) => {
  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <p className="text-[11px] uppercase tracking-[4px] text-yellow-400 font-medium mb-3">
          Social Media
        </p>

        <h3 className="text-2xl font-bold text-white">
          Follow Us
        </h3>
      </div>

      {/* Social Buttons */}
      <div className="flex flex-wrap gap-4">
        {socialLinks.map(
          (social, index) => {
            const Icon = social.icon;

            return (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{
                  opacity: 0,
                  scale: 0.8,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -4,
                }}
                whileTap={{
                  scale: 0.95,
                }}
                className="group relative overflow-hidden"
              >
                {/* Main Button */}
                <div className="relative flex items-center gap-4 rounded-2xl border border-white/10 bg-white/3 px-5 py-4 backdrop-blur-xl transition-all duration-500 hover:border-yellow-400/20 hover:bg-yellow-400/5 hover:shadow-[0_10px_40px_rgba(255,215,0,0.08)]">
                  {/* Glow */}
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-400/10 blur-2xl rounded-full" />
                  </div>

                  {/* Icon */}
                  <div className="relative z-10 w-11 h-11 rounded-xl border border-white/10 bg-[#161616] flex items-center justify-center text-yellow-400 transition-all duration-300 group-hover:border-yellow-400/20 group-hover:bg-yellow-400/10">
                    <Icon size={18} />
                  </div>

                  {/* Text */}
                  <div className="relative z-10">
                    <p className="text-white text-sm font-semibold">
                      {social.name}
                    </p>

                    <p className="text-gray-500 text-xs">
                      Connect With Us
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="relative z-10 w-8 h-8 rounded-full bg-white/3 border border-white/10 flex items-center justify-center text-gray-500 transition-all duration-300 group-hover:text-yellow-400 group-hover:translate-x-1">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-yellow-300 to-yellow-500 transition-all duration-700 group-hover:w-full" />
              </motion.a>
            );
          }
        )}
      </div>
    </div>
  );
};

export default FooterSocials;