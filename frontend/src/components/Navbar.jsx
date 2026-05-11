import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  Menu,
  X,
  MessageCircle,
} from "lucide-react";

import Logo from "./Logo";

const navLinks = [
  {
    name: "Home",
    href: "#home",
  },

  {
    name: "Services",
    href: "#services",
  },

  {
    name: "Gallery",
    href: "#gallery",
  },

  {
    name: "About",
    href: "#about",
  },

  {
    name: "Testimonials",
    href: "#testimonials",
  },

  {
    name: "Contact",
    href: "#contact",
  },
];

const Navbar = () => {
  const [mobileMenu, setMobileMenu] =
    useState(false);

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 ">
        <div className="max-w-7xl mx-auto">
          {/* Navbar Container */}
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/40 backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
            {/* Glow */}
            <div className="absolute inset-0">
              <div className="absolute -top-10 left-20 w-40 h-40 bg-yellow-400/10 blur-3xl rounded-full" />
            </div>

            <div className="relative z-10 h-20 px-5 lg:px-8 flex items-center justify-between">
              {/* Logo */}
              <motion.div
                initial={{
                  opacity: 0,
                  x: -30,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
              >
                <Logo />
              </motion.div>

              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center gap-10">
                {/* Links */}
                <div className="flex items-center gap-8">
                  {navLinks.map(
                    (link, index) => (
                      <a
                        key={index}
                        href={link.href}
                        className="group relative text-sm font-medium tracking-wide text-gray-300 transition-all duration-300 hover:text-white"
                      >
                        {link.name}

                        {/* Underline */}
                        <span className="absolute left-0 -bottom-2 h-0.5 w-0 bg-linear-to-r from-yellow-300 to-yellow-500 transition-all duration-500 group-hover:w-full" />
                      </a>
                    )
                  )}
                </div>

                {/* WhatsApp Button */}
                <motion.a
                  href="https://wa.me/919870719505"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className="group relative overflow-hidden h-13 px-6 rounded-2xl bg-linear-to-r from-yellow-400 to-yellow-500 text-black font-semibold shadow-[0_10px_35px_rgba(255,215,0,0.25)]"
                >
                  {/* Shine */}
                  <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </div>

                  <div className="relative z-10 flex items-center gap-3 h-full">
                    <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center">
                      <MessageCircle
                        size={16}
                      />
                    </div>

                    <span className="text-sm tracking-wide uppercase">
                      WhatsApp
                    </span>
                  </div>
                </motion.a>
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{
                  scale: 0.92,
                }}
                onClick={() =>
                  setMobileMenu(!mobileMenu)
                }
                className="lg:hidden w-12 h-12 rounded-2xl border border-white/10 bg-white/4 backdrop-blur-xl flex items-center justify-center text-white"
              >
                {mobileMenu ? (
                  <X size={22} />
                ) : (
                  <Menu size={22} />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setMobileMenu(false)
              }
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Mobile Menu */}
            <motion.div
              initial={{
                opacity: 0,
                y: -30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -30,
              }}
              transition={{
                duration: 0.35,
              }}
              className="fixed top-28 left-4 right-4 z-50 lg:hidden"
            >
              <div className="relative overflow-hidden rounded-8 border border-white/10 bg-[#111111]/95 backdrop-blur-2xl p-6 shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
                {/* Glow */}
                <div className="absolute -top-10 right-0 w-40 h-40 bg-yellow-400/10 blur-3xl rounded-full" />

                <div className="relative z-10 flex flex-col">
                  {/* Mobile Links */}
                  {navLinks.map(
                    (link, index) => (
                      <motion.a
                        key={index}
                        href={link.href}
                        initial={{
                          opacity: 0,
                          x: -20,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay:
                            index * 0.08,
                        }}
                        className="group flex items-center justify-between border-b border-white/5 py-5 text-white hover:text-yellow-400 transition-all duration-300"
                        onClick={() =>
                          setMobileMenu(false)
                        }
                      >
                        <span className="text-lg font-medium">
                          {link.name}
                        </span>

                        <span className="text-yellow-400 opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1">
                          →
                        </span>
                      </motion.a>
                    )
                  )}

                  {/* WhatsApp CTA */}
                  <motion.a
                    href="https://wa.me/919870719505"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileTap={{
                      scale: 0.96,
                    }}
                    className="mt-6 flex items-center justify-center gap-3 rounded-2xl bg-linear-to-r from-yellow-400 to-yellow-500 py-4 font-bold text-black shadow-[0_12px_35px_rgba(255,215,0,0.25)]"
                  >
                    <MessageCircle
                      size={20}
                    />

                    <span className="uppercase tracking-wide text-sm">
                      Chat On WhatsApp
                    </span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;