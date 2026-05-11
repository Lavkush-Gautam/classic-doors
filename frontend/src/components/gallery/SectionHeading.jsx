import { motion } from "framer-motion";

const SectionHeading = ({
  subtitle,
  title,
  highlight,
  description,
  align = "center",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className={`mb-16 ${
        align === "center"
          ? "text-center"
          : "text-left"
      }`}
    >
      {/* Subtitle */}
      <div
        className={`flex items-center gap-3 mb-5 ${
          align === "center"
            ? "justify-center"
            : "justify-start"
        }`}
      >
        <div className="w-12 h-px bg-yellow-400" />

        <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-yellow-400 font-semibold">
          {subtitle}
        </p>

        <div className="w-12 h-px bg-yellow-400" />
      </div>

      {/* Title */}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight text-white">
        {title}

        {highlight && (
          <span className="text-yellow-400">
            {" "}
            {highlight}
          </span>
        )}
      </h2>

      {/* Description */}
      {description && (
        <p
          className={`mt-6 text-base md:text-lg leading-relaxed text-gray-400 max-w-3xl ${
            align === "center"
              ? "mx-auto"
              : ""
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeading;