import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  icon: string;
}

const CategoryCard = ({ name, icon }: CategoryCardProps) => (
  <div className="bg-card rounded-lg shadow-md border border-border p-6 text-center group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="font-heading text-lg font-semibold text-card-foreground mb-3">{name}</h3>
    <a
      href="#products"
      className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
    >
      View Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
    </a>
  </div>
);

export default CategoryCard;
