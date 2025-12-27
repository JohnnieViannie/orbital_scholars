import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

const footerLinks = {
  platform: [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ],
  explore: [
    { name: "Destinations", section: "destinations" },
    { name: "Universities", section: "universities" },
    { name: "Programs", section: "programs" },
    { name: "How It Works", section: "how-it-works" },
  ],
  resources: [
    { name: "Student Dashboard", path: "/dashboard" },
    { name: "Institution Portal", path: "/dashboard" }, // Adjust if different
  ],
};

export const Footer = () => {
  const navigate = useNavigate();

  const handleSectionClick = (section: string) => {
    navigate(`/services`);
    setTimeout(() => {
      const element = document.querySelector(`#${section}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 300);
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6 inline-block">
             
              <div className="flex flex-col">
               <img src = "w_logo.png" width ="250"/>
              </div>
            </Link>
            <p className="text-background/70 mb-6 max-w-sm">
              Connecting African students with world-class universities abroad. Your journey to international education starts here.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Linkedin, label: "LinkedIn" },
                { Icon: Instagram, label: "Instagram" },
              ].map(({ Icon, label }, i) => (
                <a
                  key={i}
                  href="#" // Replace with real URLs later: https://facebook.com/orbitscholars etc.
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Platform</h4>
            <ul className="space-y-3">
              {footerLinks.platform.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-background/70 hover:text-secondary transition-colors block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

      

       
          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@lanetechnologies.com"
                  className="text-background/70 hover:text-secondary transition-colors"
                >
                  info@lanetechnologies.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                <a
                  href="tel:+2348000000000"
                  className="text-background/70 hover:text-secondary transition-colors"
                >
                  +256 800 000 0000
                </a>
              </li>
          
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-background/50">
            © {new Date().getFullYear()} Orbit Scholars LTD. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-background/50 hover:text-secondary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-background/50 hover:text-secondary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};