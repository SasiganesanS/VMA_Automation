import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => (
  <section
    id="home"
    className="relative min-h-[85vh] flex items-center justify-center overflow-hidden"
  >
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    />
    <div className="absolute inset-0 bg-industrial/80" />

    <div className="relative z-10 container mx-auto px-4 text-center max-w-3xl animate-fade-in-up">
      <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-industrial-foreground leading-tight mb-6">
        Industrial Automation &amp; Electrical Components Supplier
      </h1>
      <p className="text-lg sm:text-xl text-industrial-foreground/80 mb-10 leading-relaxed">
        Trusted supplier of PLC, VFD Drives, HMI Panels and Automation Equipment
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="#products"
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shadow-lg"
        >
          View Products
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-colors shadow-lg"
        >
          Contact Us
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
