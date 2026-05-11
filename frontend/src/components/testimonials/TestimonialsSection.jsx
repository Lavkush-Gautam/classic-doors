import { motion } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import TestimonialCard from "./TestimonialCard";
import SectionHeading from "../gallery/SectionHeading";
import testimonials from "./testimonialsData";

const TestimonialsSection = () => {
    return (
        <section className="relative py-28 overflow-hidden bg-(--bg-dark))">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-100 h-100 bg-yellow-400/10 blur-[140px]" />

            <div className="absolute bottom-0 right-0 w-87.5 h-87.5 bg-yellow-500/10 blur-[140px]" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
                {/* Heading */}
                <SectionHeading
                    subtitle="Testimonials"
                    title="Trusted By"
                    highlight="Happy Clients"
                    description="We take pride in delivering premium aluminum, furniture, plywood, and interior solutions with exceptional craftsmanship and customer satisfaction."
                />

                {/* Top Review Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 rounded-[30px] border border-white/10 bg-white/3 backdrop-blur-2xl p-6 md:p-8"
                >
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                            500+ Happy Customers
                        </h3>

                        <p className="text-gray-400 leading-relaxed">
                            Trusted by homeowners and
                            businesses for premium interior and
                            aluminum solutions.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="w-14 h-14 rounded-full border-2 border-[#111111] bg-linear-to-br from-yellow-300 to-yellow-500 flex items-center justify-center text-black font-bold"
                                >
                                    {item}
                                </div>
                            ))}
                        </div>

                        <div>
                            <h4 className="text-yellow-400 text-2xl font-black">
                                4.9/5
                            </h4>

                            <p className="text-gray-400 text-sm">
                                Average Rating
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Slider */}
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    loop={true}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1280: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    {testimonials.map(
                        (testimonial, index) => (
                            <SwiperSlide key={testimonial.id}>
                                <TestimonialCard
                                    testimonial={testimonial}
                                    index={index}
                                />
                            </SwiperSlide>
                        )
                    )}
                </Swiper>
            </div>
        </section>
    );
};

export default TestimonialsSection;