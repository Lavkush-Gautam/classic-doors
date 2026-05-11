import { motion } from "framer-motion";
import {
  Send,
  User,
  Phone,
  Layers3,
  MessageSquareText,
} from "lucide-react";

import { services } from "./contactData";

const ContactForm = () => {
  return (
    <motion.form
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-[36px] border border-white/10 bg-[#141414]/90 backdrop-blur-2xl p-7 md:p-9 shadow-[0_30px_120px_rgba(0,0,0,0.35)]"
    >
      {/* Premium Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-yellow-400/10 blur-3xl rounded-full" />

      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-yellow-500/5 blur-3xl rounded-full" />

      {/* Top Accent */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent" />

      {/* Header */}
      <div className="relative z-10 mb-10">
        <p className="uppercase tracking-[4px] text-yellow-400 text-xs mb-4 font-medium">
          Free Consultation
        </p>

        <h3 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
          Start Your
          <span className="text-yellow-400">
            {" "}
            Dream Project
          </span>
        </h3>

        <p className="text-gray-400 leading-relaxed text-sm md:text-base max-w-md">
          Share your project details and our
          team will contact you with premium
          solutions, pricing, and expert guidance.
        </p>
      </div>

      {/* Form */}
      <div className="relative z-10 space-y-6">
        {/* Name */}
        <div className="space-y-3">
          <label className="text-sm text-gray-400 font-medium">
            Full Name
          </label>

          <div className="relative">
            <User
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full h-15 rounded-2xl border border-white/10 bg-white/[0.03] pl-14 pr-5 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-yellow-400/40 focus:bg-white/[0.05]"
            />
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-3">
          <label className="text-sm text-gray-400 font-medium">
            Phone Number
          </label>

          <div className="relative">
            <Phone
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full h-15 rounded-2xl border border-white/10 bg-white/[0.03] pl-14 pr-5 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-yellow-400/40 focus:bg-white/[0.05]"
            />
          </div>
        </div>

        {/* Service */}
        <div className="space-y-3">
          <label className="text-sm text-gray-400 font-medium">
            Select Service
          </label>

          <div className="relative">
            <Layers3
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 z-10"
            />

            <select
              className="w-full h-15 rounded-2xl border border-white/10 bg-[#1a1a1a] pl-14 pr-5 text-gray-400 outline-none transition-all duration-300 focus:border-yellow-400/40 appearance-none"
            >
              <option>
                Choose a service
              </option>

              {services.map((service, index) => (
                <option
                  key={index}
                  value={service}
                >
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-3">
          <label className="text-sm text-gray-400 font-medium">
            Project Details
          </label>

          <div className="relative">
            <MessageSquareText
              size={18}
              className="absolute left-5 top-5 text-gray-500"
            />

            <textarea
              rows="5"
              placeholder="Tell us about your project requirements..."
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] pl-14 pr-5 py-5 text-white placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-yellow-400/40 focus:bg-white/[0.05]"
            />
          </div>
        </div>

        {/* Button */}
        <motion.button
  whileHover={{
    y: -2,
  }}
  whileTap={{
    scale: 0.98,
  }}
  className="group relative w-full h-15 overflow-hidden rounded-2xl border border-yellow-400/20 bg-[#d4af37] text-black shadow-[0_12px_35px_rgba(212,175,55,0.28)] transition-all duration-500 hover:shadow-[0_18px_50px_rgba(212,175,55,0.4)]"
>
  {/* Inner Gradient */}
  <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-black/10 opacity-80" />

  {/* Hover Overlay */}
  <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
  </div>

  {/* Content */}
  <div className="relative z-10 flex items-center justify-center gap-2 h-full px-4">
    {/* Text */}
    <span className="text-sm md:text-[14px] font-semibold tracking-[2px] uppercase">
  Get Free Consultation
</span>

    {/* Divider */}
    <div className="w-px h-5 bg-black/20" />

  </div>

  {/* Bottom Depth */}
  <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-black/10" />
</motion.button>
      </div>
    </motion.form>
  );
};

export default ContactForm;