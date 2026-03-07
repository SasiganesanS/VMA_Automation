import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Contact Us
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Get in touch for product inquiries and quotations
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                Get In Touch
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p>51/5, Annamar Street Main Road, Perundurai, Erode-638057, Tamil Nadu</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <p>+91 73731 22980</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <p>vmaautomation@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-6 border border-border">
              <h4 className="font-heading font-bold text-foreground mb-2">Business Hours</h4>
              <p className="text-sm text-muted-foreground">Monday – Saturday: 06:00 AM – 10:00 PM</p>
              <p className="text-sm text-muted-foreground">Sunday: 10:00 AM – 2:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
