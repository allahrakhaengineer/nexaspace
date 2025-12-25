import { MessageCircleMore, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    "About Us",
    "Sustainability",
    "Communities",
    "Offers"
  ];

  const services = [
    "Buy Property",
    "Sell Property",
    "Rent Property",
    "Property Management"
  ];

  const companyLinks = [
    "Our Story",
    "Careers",
    "Press",
    "Contact"
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 py-8 sm:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h2 className="text-blue-500 text-2xl sm:text-3xl font-bold font-['Playfair_Display'] mb-4">
              NexaSpace
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
              Your trusted partner in luxury real estate. We deliver extraordinary experiences by defying mediocrity and always giving you 121% of what you expect.
            </p>
            {/* Social Media Links */}
            <div className="flex gap-3 sm:gap-4 pt-4">
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#2596be] hover:text-[#2596be] transition-colors">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#2596be] hover:text-[#2596be] transition-colors">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#2596be] hover:text-[#2596be] transition-colors">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:border-[#2596be] hover:text-[#2596be] transition-colors">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-gray-900 font-semibold text-base mb-4">Navigation</h3>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 text-sm hover:text-[#2596be] transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-gray-900 font-semibold text-base mb-4">Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 text-sm hover:text-[#2596be] transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gray-900 font-semibold text-base mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#2596be] mt-0.5 flex-shrink-0" />
                <span className="text-gray-600 text-sm">
                  123 Real Estate Avenue,<br />
                  Greensboro, NC 27401
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#2596be] flex-shrink-0" />
                <a href="tel:+1234567890" className="text-gray-600 text-sm hover:text-[#2596be] transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#2596be] flex-shrink-0" />
                <a href="mailto:info@nexaspace.com" className="text-gray-600 text-sm hover:text-[#2596be] transition-colors">
                  info@nexaspace.com
                </a>
              </li>
              <li className="flex items-center gap-3 pt-2">
                <MessageCircleMore className="w-5 h-5 text-[#2596be] flex-shrink-0" />
                <a href="#" className="text-gray-600 text-sm hover:text-[#2596be] transition-colors">
                  WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-6 sm:pt-8 mt-6 sm:mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6">
            <p className="text-gray-600 text-xs sm:text-sm text-center sm:text-left">
              © {currentYear} NexaSpace. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <a href="#" className="text-gray-600 text-xs sm:text-sm hover:text-[#2596be] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-600 text-xs sm:text-sm hover:text-[#2596be] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-600 text-xs sm:text-sm hover:text-[#2596be] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;