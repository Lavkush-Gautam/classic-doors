import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  ArrowUp,
} from "lucide-react";

import FooterLinks from "./FooterLinks";
import FooterSocials from "./FooterSocials";

import {
  footerLinks,
  socialLinks,
  contactInfo,
  footerData,
} from "./footerData";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-linear-to-b from-[#0d0d0d] via-[#090909] to-black">
      {/* Premium Glow */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-yellow-400/5 blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-87.5 h-87.5 bg-yellow-500/5 blur-[140px]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-size-60px_60px" />

      {/* Huge Brand Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="text-[90px] md:text-[220px] font-black uppercase tracking-[20px] text-white/2">
          Classic
        </h1>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-10">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[40px] border border-white/10 bg-linear-to-br from-yellow-400/10 via-[#161616] to-[#111111] backdrop-blur-2xl p-8 md:p-12 mb-20"
        >
          {/* Glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-yellow-400/10 blur-3xl rounded-full" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            {/* Left */}
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-yellow-400 mb-5">
                <Sparkles size={18} />

                <span className="uppercase tracking-[4px] text-xs font-medium">
                  Premium Interior Solutions
                </span>
              </div>

              <h2 className="text-4xl md:text-2xl font-black text-white leading-tight mb-6">
                Luxury Interiors Crafted
                <br />
                For Modern Living
              </h2>

              <p className="text-gray-400 text-lg leading-relaxed">
                From premium aluminum doors
                to elegant modular kitchens,
                we create sophisticated spaces
                with precision craftsmanship
                and timeless modern aesthetics.
              </p>
            </div>

            {/* Right */}
<motion.a
  href="#contact"
  whileHover={{
    y: -3,
  }}
  whileTap={{
    scale: 0.98,
  }}
  className="group relative overflow-hidden shrink-0 h-15 px-8 rounded-2xl border border-yellow-400/20 bg-[#d4af37] text-black shadow-[0_12px_35px_rgba(212,175,55,0.28)] transition-all duration-500 hover:shadow-[0_18px_50px_rgba(212,175,55,0.4)] flex items-center"
>
  {/* Overlay */}
  <div className="absolute inset-0 bg-linear-to-b from-white/20 via-transparent to-black/10 opacity-80" />

  {/* Shine */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-0 left-[-120%] h-full w-20 rotate-12 bg-white/20 blur-md transition-all duration-1000 group-hover:left-[120%]" />
  </div>

  {/* Content */}
  <div className="relative z-10 flex items-center gap-3">
    <span className="text-sm font-semibold tracking-[2px] uppercase">
      Get Free Consultation
    </span>

    <div className="w-9 h-9 rounded-full bg-black/10 flex items-center justify-center transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
      <ArrowUpRight size={16} />
    </div>
  </div>
</motion.a>
          </div>
        </motion.div>

        {/* Main Footer */}
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4 pb-16 border-b border-white/10">
          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-7"
          >
            {/* Logo */}
            <div>
              <h2 className="text-4xl font-black text-white leading-none">
                Classic
                <span className="text-yellow-400">
                  {" "}
                  Doors
                </span>
              </h2>

              <p className="text-gray-500 text-sm mt-3 tracking-wide">
                Premium Aluminum &
                Interior Solutions
              </p>
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed text-sm">
              {footerData.description}
            </p>

            {/* Contact */}
            <div className="space-y-5">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-start gap-4"
                  >
                    <div className="w-11 h-11 rounded-2xl border border-white/10 bg-white/3 flex items-center justify-center text-yellow-400 shrink-0">
                      <Icon size={18} />
                    </div>

                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-[2px] mb-1">
                        {item.label}
                      </p>

                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          <FooterLinks
            title="Company"
            links={footerLinks.company}
          />

          <FooterLinks
            title="Services"
            links={footerLinks.services}
          />

          <FooterLinks
            title="Support"
            links={footerLinks.support}
          />
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-sm text-gray-500">
            <span>
              © 2026 Classic Doors &
              Aluminium
            </span>

            <span className="hidden md:block w-1 h-1 rounded-full bg-gray-700" />

            <span>
              Crafted With Premium Quality
            </span>
          </div>

          {/* Social */}
          <FooterSocials
            socialLinks={socialLinks}
          />

          {/* Right */}
          <div className="flex items-center gap-6 text-sm">
            <a
              href="#"
              className="text-gray-500 hover:text-yellow-400 transition-colors"
            >
              Privacy
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-yellow-400 transition-colors"
            >
              Terms
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-yellow-400 transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>

        {/* Back To Top */}
        <motion.a
          href="#home"
          whileHover={{
            y: -4,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-2xl border border-white/10 bg-white/4 backdrop-blur-xl flex items-center justify-center text-yellow-400 hover:border-yellow-400/20 transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
        >
          <ArrowUp size={20} />
        </motion.a>
      </div>
    </footer>
  );
};

export default Footer;