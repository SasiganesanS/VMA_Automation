import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CategorySection from "@/components/CategorySection";
import ProductGrid from "@/components/ProductGrid";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const Index = () => (
  <div className="min-h-screen bg-background">
    <TopBar />
    <Navbar />
    <Hero />
    <AnimateOnScroll>
      <CategorySection />
    </AnimateOnScroll>
    <AnimateOnScroll>
      <ProductGrid />
    </AnimateOnScroll>
    <AnimateOnScroll>
      <About />
    </AnimateOnScroll>
    <AnimateOnScroll>
      <Contact />
    </AnimateOnScroll>
    <Footer />
    <ScrollToTop />
  </div>
);

export default Index;
