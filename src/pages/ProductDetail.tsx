import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Send, ChevronRight } from "lucide-react";
import { getProductById, getRelatedProducts } from "@/data/products";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ProductCard from "@/components/ProductCard";
import { AnimateOnScroll } from "@/components/AnimateOnScroll";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <TopBar />
        <Navbar />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground mb-4">Product Not Found</h1>
          <Link to="/" className="text-primary hover:underline inline-flex items-center gap-1">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const related = getRelatedProducts(product.id);

  return (
    <div className="min-h-screen bg-background">
      <TopBar />
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/#products" className="hover:text-primary transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-foreground font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Hero */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            {/* Images */}
            <div className="space-y-4">
              <div className="bg-secondary rounded-lg flex items-center justify-center h-80 sm:h-96 text-9xl border border-border">
                {product.emoji}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="bg-secondary rounded-lg flex items-center justify-center h-24 text-4xl border border-border hover:border-primary transition-colors cursor-pointer"
                  >
                    {product.emoji}
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <span className="inline-block text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                {product.brand}
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-2">
                {product.name}
              </h1>
              <p className="text-sm text-muted-foreground mb-1">Category: {product.category}</p>
              <p className="text-3xl font-bold text-primary mt-4 mb-6">{product.price}</p>
              <p className="text-muted-foreground leading-relaxed mb-8">{product.longDescription}</p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors shadow-md"
                >
                  <Send className="w-4 h-4" /> Get Quote
                </a>
                <a
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md border border-primary text-primary font-semibold text-sm hover:bg-primary/5 transition-colors"
                >
                  Contact Us
                </a>
              </div>

              {/* Key Features */}
              <div className="mt-10">
                <h3 className="font-heading text-lg font-bold text-foreground mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <AnimateOnScroll>
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
              Technical Specifications
            </h2>
            <div className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
              {product.specs.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex justify-between items-center px-6 py-4 ${i % 2 === 0 ? "bg-card" : "bg-muted/50"} ${i < product.specs.length - 1 ? "border-b border-border" : ""}`}
                >
                  <span className="text-sm font-medium text-muted-foreground">{s.label}</span>
                  <span className="text-sm font-semibold text-card-foreground">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimateOnScroll>

      {/* Related Products */}
      <AnimateOnScroll>
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-8 text-center">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} description={p.description} emoji={p.emoji} />
              ))}
            </div>
          </div>
        </section>
      </AnimateOnScroll>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default ProductDetail;
