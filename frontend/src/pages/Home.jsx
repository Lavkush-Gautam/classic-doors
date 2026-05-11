import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/services/ServicesSection";
import GallerySection from "../components/gallery/GallerySection";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import WhyChooseUs from "../components/whyChooseUs/WhyChooseUs";
import TestimonialsSection from "../components/testimonials/TestimonialsSection";
import ContactSection from "../components/contact/ContactSection";
import Footer from "../components/footer/Footer";

const Home = () => {
  return (
    <div className="bg-[#0f0f0f] text-white overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section id="home">
        <HeroSection />
      </section>

      {/* Services */}
      <section id="services">
        <ServicesSection />
      </section>

      {/* Gallery */}
      <section id="gallery">
        <GallerySection />
      </section>

      {/* About */}
      <section id="about">
        <WhyChooseUs />
      </section>

      {/* Testimonials */}
      <section id="testimonials">
        <TestimonialsSection />
      </section>

      {/* Contact */}
      <section id="contact">
        <ContactSection />
      </section>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp */}
      <FloatingWhatsApp />
    </div>
  );
};

export default Home;