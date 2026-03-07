import { Phone, Mail, MapPin } from "lucide-react";

const TopBar = () => (
  <div className="bg-topbar text-topbar-foreground text-sm py-2 hidden md:block">
    <div className="container mx-auto flex justify-between items-center px-4">
      <div className="flex items-center gap-6">
        <span className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5" /> +91 98765 43210
        </span>
        <span className="flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5" /> info@electricacontrol.in
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <MapPin className="w-3.5 h-3.5" /> Mumbai, Maharashtra, India
      </div>
    </div>
  </div>
);

export default TopBar;
