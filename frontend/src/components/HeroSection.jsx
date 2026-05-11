import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import PrimaryButton from "./Buttons/PrimaryButton";
import SecondaryButton from "./Buttons/SecondaryButton";

const HeroSection = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop"
                    alt=""
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/60 to-black/40"></div>
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/30"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-6xl w-full px-6 lg:px-12 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="uppercase tracking-[5px] text-yellow-400 text-sm font-medium"
                    >
                        Classic Doors & Aluminium
                    </motion.p>

                    <motion.h4
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-gray-300 text-lg"
                    >
                        Strong · Durable · Tough
                    </motion.h4>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white"
                    >
                        Doors, Windows
                        <span className="text-yellow-400 block"> & Carpentry</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
                    >
                        Plywood doors, aluminum doors, teakwood doors, modular kitchens, and custom carpentry.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-wrap justify-center gap-6 pt-4"
                    >
                        <PrimaryButton
                            text="Get a Quote"
                            href="#contact"
                            icon={<ArrowRight size={18} />}
                        />
                        <SecondaryButton text="View Gallery"
                        href="#gallery"
                         />
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-1 h-3 bg-white/60 rounded-full mt-2"
                    ></motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;