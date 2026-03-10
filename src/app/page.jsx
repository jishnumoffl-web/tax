import About from "@/components/About";
import ContactSection from "@/components/Contact";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home";
import Process from "@/components/Process";
import Services from "@/components/Service";
import Testimonials from "@/components/Testimonial";
import WhyChooseUs from "@/components/Whychoose";
import { Contact } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div id="hero">
        <HeroSection />
      </div>

      <div id="about">
        <About />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="whychoose">
        <WhyChooseUs />
      </div>

      <div id="process">
        <Process />
      </div>

      <div id="testimonials">
        <Testimonials />
      </div>

      <div id="contact">
        <ContactSection />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
}
