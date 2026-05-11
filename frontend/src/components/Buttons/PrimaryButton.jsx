import { motion } from "framer-motion";

const PrimaryButton = ({
  text,
  icon,
  href,
  onClick,
  target = "_self",
}) => {
  return (
    <motion.a
      href={href}
      target={target}
      rel={
        target === "_blank"
          ? "noopener noreferrer"
          : ""
      }
      onClick={onClick}
      whileHover={{
        scale: 1.03,
        y: -2,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="group relative overflow-hidden rounded-full bg-linear-to-r from-amber-300 via-yellow-400 to-amber-300 px-8 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_50px_-30px_rgba(251,191,36,0.9)] border border-white/10 transition duration-300 ease-out hover:shadow-[0_24px_100px_-40px_rgba(251,191,36,0.85)] flex items-center gap-2 w-fit cursor-pointer"
    >
      {/* Shine Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      {/* Content */}
      <span className="relative z-10">
        {text}
      </span>

      <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
        {icon}
      </span>
    </motion.a>
  );
};

export default PrimaryButton;