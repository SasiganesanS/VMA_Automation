import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="bg-industrial text-industrial-foreground pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
           <img src="src/assets/Vma-logo.png" alt="VMA Automation Logo" className="w-30 h-auto border border-industrial-foreground/20 rounded" />
          </div>
          <p className="text-sm text-industrial-foreground/70 leading-relaxed">
            Your trusted partner for industrial automation products and electrical control equipment since 2017.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-bold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-industrial-foreground/70">
            <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
            <li><a href="#products" className="hover:text-accent transition-colors">Products</a></li>
            <li><a href="#categories" className="hover:text-accent transition-colors">Categories</a></li>
            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold mb-4">Products</h4>
          <ul className="space-y-2 text-sm text-industrial-foreground/70">
            <li>PLC Controllers</li>
            <li>VFD Drives</li>
            <li>HMI Panels</li>
            <li>Power Supplies</li>
            <li>Panel Meters</li>
            <li>Panel boxes</li>
            <li>Servo stabilizers</li>
            <li>Electrical Control Equipment</li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold mb-4">Contact Info</h4>
          <ul className="space-y-2 text-sm text-industrial-foreground/70">
            <li>+91 73731 22980</li>
            <li>vmaautomation@gmail.com</li>
            <li>51/5, Annamar Street Main Road, Perundurai, Erode-638057, Tamil Nadu !!</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-industrial-foreground/10 pt-6 text-center text-sm text-industrial-foreground/50">
        © {new Date().getFullYear()} Electrica Control Systems & Services. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
