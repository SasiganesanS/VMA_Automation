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
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              required
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-md border border-input bg-card text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-md border border-input bg-card text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-md border border-input bg-card text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              required
              rows={4}
              placeholder="Your Requirement"
              className="w-full px-4 py-3 rounded-md border border-input bg-card text-card-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              <Send className="w-4 h-4" />
              {submitted ? "Inquiry Sent!" : "Send Inquiry"}
            </button>
          </form>

          <div className="space-y-8">
            <div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                Get In Touch
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <p>Shop No. 12, Industrial Estate, Andheri East, Mumbai, Maharashtra 400069</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <p>+91 98765 43210</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <p>info@electricacontrol.in</p>
                </div>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-6 border border-border">
              <h4 className="font-heading font-bold text-foreground mb-2">Business Hours</h4>
              <p className="text-sm text-muted-foreground">Monday – Saturday: 9:00 AM – 7:00 PM</p>
              <p className="text-sm text-muted-foreground">Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
