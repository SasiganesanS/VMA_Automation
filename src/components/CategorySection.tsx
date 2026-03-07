import CategoryCard from "./CategoryCard";

const categories = [
  { name: "AC Drives", icon: "⚡" },
  { name: "ABB PLC", icon: "🔧" },
  { name: "ABB VFD", icon: "🔌" },
  { name: "HMI Panel", icon: "🖥️" },
  { name: "Allen Bradley VFD", icon: "⚙️" },
  { name: "Electrical Fuse", icon: "🔒" },
  { name: "Switch Mode Power Supply", icon: "🔋" },
  { name: "PLC Panels", icon: "🏭" },
];

const CategorySection = () => (
  <section id="categories" className="py-20 bg-muted">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
          Product Categories
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Explore our wide range of industrial automation and electrical components
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((c) => (
          <CategoryCard key={c.name} {...c} />
        ))}
      </div>
    </div>
  </section>
);

export default CategorySection;
