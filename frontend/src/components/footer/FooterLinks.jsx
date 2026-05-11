import { motion } from "framer-motion";
import {
  ArrowUpRight,
} from "lucide-react";

const FooterLinks = ({
  title,
  links,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative"
    >
      {/* Heading */}
      <div className="mb-7">
        <p className="text-[11px] uppercase tracking-[4px] text-yellow-400 font-medium mb-3">
          Navigation
        </p>

        <h3 className="text-2xl font-bold text-white">
          {title}
        </h3>
      </div>

      {/* Links */}
      <ul className="space-y-4">
        {links.map((link, index) => (
          <motion.li
            key={index}
            initial={{
              opacity: 0,
              x: -20,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.4,
              delay: index * 0.08,
            }}
            viewport={{ once: true }}
          >
            <a
              href={link.href}
              className="group flex items-center justify-between border-b border-white/5 pb-3 text-gray-400 transition-all duration-300 hover:border-yellow-400/20 hover:text-white"
            >
              {/* Text */}
              <span className="text-sm md:text-[15px] font-medium transition-all duration-300 group-hover:translate-x-1">
                {link.name}
              </span>

              {/* Arrow */}
              <div className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-500 transition-all duration-300 group-hover:border-yellow-400/20 group-hover:bg-yellow-400/10 group-hover:text-yellow-400 group-hover:translate-x-1">
                <ArrowUpRight size={14} />
              </div>
            </a>
          </motion.li>
        ))}
      </ul>

      {/* Bottom Glow */}
      <div className="absolute -bottom-10 left-0 w-32 h-20 bg-yellow-400/5 blur-3xl rounded-full" />
    </motion.div>
  );
};

export default FooterLinks;