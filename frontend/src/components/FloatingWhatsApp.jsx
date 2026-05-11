import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/919870719505?text=Hello%20Classic%20Doors%20%26%20Aluminium,%20I%20want%20to%20know%20more%20about%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{
        scale: 1.08,
        y: -3,
      }}
      whileTap={{
        scale: 0.95,
      }}
      className="group fixed bottom-6 right-6 z-50"
    >
      {/* Pulse Ring */}
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />

      {/* Main Button */}
      <div className="relative flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-2 shadow-[0_15px_40px_rgba(37,211,102,0.35)] border border-white/10 overflow-hidden">
        {/* Shine */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </div>

        {/* Icon */}
        <div className="relative z-10 w-11 h-11 rounded-full bg-white/15 flex items-center justify-center backdrop-blur-md">
          <MessageCircle
            size={22}
            className="text-white"
          />
        </div>

        {/* Text */}
        <div className="relative z-10 hidden sm:block">
          <p className="text-white font-semibold text-sm leading-none">
            WhatsApp
          </p>

          <span className="text-white/80 text-xs">
            Chat With Us
          </span>
        </div>
      </div>
    </motion.a>
  );
};

export default FloatingWhatsApp;