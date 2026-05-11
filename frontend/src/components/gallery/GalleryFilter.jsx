import { motion } from "framer-motion";

const filters = [
  { id: "all", label: "All Projects" },
  { id: "doors", label: "Doors" },
  { id: "windows", label: "Windows" },
  { id: "plywood", label: "Plywood" },
  { id: "kitchen", label: "Kitchen" },
  { id: "partitions", label: "Partitions" },
  { id: "furniture", label: "Furniture" },
  { id: "carpentry", label: "Carpentry" },
];

const GalleryFilter = ({
  activeFilter,
  onFilterChange,
}) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-16">
      {filters.map((filter) => {
        const isActive =
          activeFilter === filter.id;

        return (
          <motion.button
            key={filter.id}
            onClick={() =>
              onFilterChange(filter.id)
            }
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className={`relative overflow-hidden px-7 py-3 rounded-2xl border text-sm font-semibold tracking-wide transition-all duration-300 backdrop-blur-xl
              
              ${
                isActive
                  ? "bg-linear-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400 shadow-[0_10px_40px_rgba(255,215,0,0.25)]"
                  : "bg-white/4 text-gray-300 border-white/10 hover:bg-white/8 hover:border-yellow-400/30 hover:text-white"
              }
            `}
          >
            {/* Glow Effect */}
            {isActive && (
              <div className="absolute inset-0">
                <div className="absolute inset-0 bg-white/10 blur-xl" />
              </div>
            )}

            {/* Text */}
            <span className="relative z-10">
              {filter.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default GalleryFilter;