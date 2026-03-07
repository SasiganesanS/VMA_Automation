import ProductCard from "./ProductCard";
import { products } from "@/data/products";

const ProductGrid = () => (
  <section id="products" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Featured Products
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Quality industrial automation products at competitive prices
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} description={p.description} emoji={p.emoji} />
        ))}
      </div>
    </div>
  </section>
);

export default ProductGrid;
