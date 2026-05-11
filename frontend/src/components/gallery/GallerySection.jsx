import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import SectionHeading from "./SectionHeading";
import GalleryFilter from "./GalleryFilter";
import GalleryCard from "./GalleryCard";
import galleryData from "./galleryData";

const GallerySection = () => {
  const [activeFilter, setActiveFilter] =
    useState("all");

  const filteredItems =
    activeFilter === "all"
      ? galleryData
      : galleryData.filter(
          (item) =>
            item.category.toLowerCase() ===
            activeFilter
        );

  return (
    <section className="relative py-28 px-6 sm:px-10 lg:px-14 overflow-hidden bg-(--(--bg-dark))">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-100 h-100 bg-yellow-400/10 blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-87.5 h-87.5 bg-yellow-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Heading */}
        <SectionHeading
          subtitle="Our Gallery"
          title="Featured Projects"
          highlight="& Premium Work"
          description="Explore our portfolio of premium aluminum, modular furniture, plywood, kitchen, and carpentry projects crafted with modern luxury aesthetics."
        />

        {/* Filters */}
        <GalleryFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredItems.map((item, index) => (
              <GalleryCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="inline-flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/3 px-10 py-12 backdrop-blur-xl">
              <h3 className="text-2xl font-bold text-white">
                No Projects Found
              </h3>

              <p className="max-w-md text-gray-400">
                There are currently no projects
                available in this category.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GallerySection;