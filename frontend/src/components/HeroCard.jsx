import { Phone } from "lucide-react";
import { motion } from "framer-motion";

const HeroCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="hidden lg:flex justify-center"
    >
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-8 rounded-3xl w-105 shadow-2xl">
        <img
          src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2070&auto=format&fit=crop"
          alt=""
          className="rounded-2xl mb-6 h-62.5 w-full object-cover"
        />

        <div className="space-y-4">
          <div className="flex justify-between border-b border-white/10 pb-3">
            <span className="text-gray-400">
              Aluminum Doors
            </span>
            <span className="text-yellow-400">
              Premium
            </span>
          </div>

          <div className="flex justify-between border-b border-white/10 pb-3">
            <span className="text-gray-400">
              Sliding Windows
            </span>
            <span className="text-yellow-400">
              Modern
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-400">
              Modular Furniture
            </span>
            <span className="text-yellow-400">
              Custom
            </span>
          </div>
        </div>

        <button className="w-full mt-8 bg-yellow-400 text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2">
          <Phone size={18} />
          Contact Now
        </button>
      </div>
    </motion.div>
  );
};

export default HeroCard;