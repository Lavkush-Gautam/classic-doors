import { motion } from "framer-motion";

const SecondaryButton = ({
  text,
  href,
  onClick,
  icon,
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
      className="group relative overflow-hidden rounded-full border border-white/15 bg-white/5 px-8 py-3 text-sm font-medium text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/10 hover:border-yellow-400/20 shadow-[0_18px_45px_-20px_rgba(255,255,255,0.12)] flex items-center gap-2 w-fit cursor-pointer"
    >
      {/* Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute -top-10 left-10 w-32 h-32 bg-yellow-400/10 blur-3xl rounded-full" />
      </div>

      {/* Shine */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      {/* Content */}
      <span className="relative z-10">
        {text}
      </span>

      {icon && (
        <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </motion.a>
  );
};

export default SecondaryButton;