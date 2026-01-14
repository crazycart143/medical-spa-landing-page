import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Gallery } from "@/components/gallery"; // Added Gallery
import { About } from "@/components/about";
import { Process } from "@/components/process";
import { Booking } from "@/components/booking";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq"; // Added FAQ
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-primary/30">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
      <About />
      <Process />
      <Booking />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
