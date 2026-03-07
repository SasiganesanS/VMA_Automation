import aboutImg from "@/assets/about-img.jpg";
import { Building2, Users, Calendar, TrendingUp } from "lucide-react";

const stats = [
  { icon: Building2, label: "Nature of Business", value: "Trader / Distributor" },
  { icon: Users, label: "Employees", value: "10+ Employees" },
  { icon: Calendar, label: "Established", value: "2017" },
  { icon: TrendingUp, label: "Annual Turnover", value: "₹1.5 – 5 Crore" },
];

const About = () => (
  <section id="about" className="py-20 bg-muted">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
          About Our Company
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <p className="text-muted-foreground leading-relaxed text-lg mb-6">
            Established in 2017, <strong className="text-foreground">Electrica Control Systems &amp; Services</strong> is a trusted supplier of industrial automation products including PLCs, VFD drives, HMIs and electrical control equipment.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We are committed to providing high-quality automation solutions from leading brands like ABB, Siemens, Schneider Electric, Allen Bradley, and Delta. Our experienced team helps businesses optimize their industrial processes with reliable and cost-effective automation components.
          </p>
        </div>
        <div className="rounded-lg overflow-hidden shadow-lg">
          <img src={aboutImg} alt="Industrial control panel equipment" className="w-full h-80 object-cover" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-card rounded-lg shadow-md border border-border p-6 text-center">
            <s.icon className="w-10 h-10 text-primary mx-auto mb-3" />
            <p className="text-sm text-muted-foreground mb-1">{s.label}</p>
            <p className="font-heading text-lg font-bold text-card-foreground">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
