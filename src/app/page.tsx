import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Work from "@/components/sections/Work";
import Testimonials from "@/components/sections/Testimonials";
import HoursLocation from "@/components/sections/HoursLocation";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Work />
        <Testimonials />
        <HoursLocation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
