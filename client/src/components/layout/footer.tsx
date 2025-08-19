import { Link } from "wouter";

const quickLinks = [
  { name: "Dashboard", href: "/" },
  { name: "Browser", href: "/browser" },
  { name: "Forms", href: "/forms" },
  { name: "Productivity", href: "/productivity" },
  { name: "About", href: "/about" },
];

const supportLinks = [
  { 
    name: "Email Support", 
    href: "mailto:oladoyeheritage445@gmail.com",
    icon: "fas fa-envelope"
  },
  { 
    name: "WhatsApp", 
    href: "https://wa.me/2348075614248",
    icon: "fab fa-whatsapp"
  },
  { 
    name: "Telegram", 
    href: "https://t.me/2348075614248",
    icon: "fab fa-telegram"
  },
];

const socialLinks = [
  { href: "#", icon: "fab fa-twitter", label: "Twitter" },
  { href: "#", icon: "fab fa-linkedin", label: "LinkedIn" },
  { href: "#", icon: "fab fa-github", label: "GitHub" },
  { href: "mailto:oladoyeheritage445@gmail.com", icon: "fas fa-envelope", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src="https://files.catbox.moe/kablo5.jpg" 
                alt="Cool Shot Systems Logo" 
                className="h-10 w-auto"
                data-testid="img-footer-logo"
              />
              <h3 className="text-xl font-bold" data-testid="text-company-name">
                Cool Shot Systems
              </h3>
            </div>
            <p className="text-gray-400 mb-4" data-testid="text-company-description">
              Empowering businesses and individuals through innovative technology solutions. 
              PAIR combines productivity, security, and user experience in one platform.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.label}
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <i className={`${social.icon} text-xl`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-quick-links-title">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}>
                    <span 
                      className="text-gray-400 hover:text-white transition-colors"
                      data-testid={`link-footer-${link.name.toLowerCase()}`}
                    >
                      {link.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4" data-testid="text-support-title">
              Contact & Support
            </h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors flex items-center space-x-2"
                    data-testid={`link-support-${link.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <i className={link.icon}></i>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  data-testid="link-help-center"
                >
                  Help Center
                </a>
              </li>
              <li>
                <a 
                  href="#" 
                  className="text-gray-400 hover:text-white transition-colors"
                  data-testid="link-documentation"
                >
                  Documentation
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400" data-testid="text-copyright">
            &copy; 2024 Cool Shot Systems. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a 
              href="#" 
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="link-privacy-policy"
            >
              Privacy Policy
            </a>
            <a 
              href="#" 
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="link-terms-of-service"
            >
              Terms of Service
            </a>
            <a 
              href="#" 
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="link-cookies"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
