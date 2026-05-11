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
      className={`relative mb-20 ${
        align === "center"
          ? "text-center"
          : "text-left"
      }`}
    >
      {/* Subtitle */}
      <div
        className={`flex items-center gap-4 mb-6 ${
          align === "center"
            ? "justify-center"
            : "justify-start"
        }`}
      >
        <div className="w-12 h-px bg-yellow-400" />

        <p className="uppercase tracking-[0.35em] text-yellow-400 text-xs md:text-sm font-semibold">
          {subtitle}
        </p>

        <div className="w-12 h-px bg-yellow-400" />
      </div>

      {/* Heading */}
      <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.1] tracking-tight text-white">
        {title}

        {highlight && (
          <span className="relative inline-block text-yellow-400 ml-3">
            {highlight}

            {/* Underline Glow */}
            <span className="absolute left-0 bottom-1 w-full h-3 bg-yellow-400/20 blur-xl -z-10" />
          </span>
        )}
      </h2>

      {/* Description */}
      {description && (
        <p
          className={`mt-7 text-base md:text-lg lg:text-xl leading-relaxed text-gray-400 max-w-3xl ${
            align === "center"
              ? "mx-auto"
              : ""
          }`}
        >
          {description}
        </p>
      )}

      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-75 h-30 bg-yellow-400/10 blur-[100px] pointer-events-none" />
    </motion.div>
  );
};

export default SectionHeading;