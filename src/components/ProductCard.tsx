import { Link } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  description: string;
  emoji: string;
}

const ProductCard = ({ id, name, price, description, emoji }: ProductCardProps) => (
  <div className="bg-card rounded-lg shadow-md border border-border overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="h-48 bg-secondary flex items-center justify-center text-7xl">
      {emoji}
    </div>
    <div className="p-5">
      <h3 className="font-heading text-lg font-semibold text-card-foreground mb-1">{name}</h3>
      <p className="text-primary font-bold text-lg mb-2">{price}</p>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
      <div className="flex gap-2">
        <Link
          to={`/product/${id}`}
          className="flex-1 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors text-center"
        >
          View Details
        </Link>
        <Link
          to={`/product/${id}`}
          className="py-2.5 px-4 rounded-md border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
        >
          Quote
        </Link>
      </div>
    </div>
  </div>
);

export default ProductCard;
