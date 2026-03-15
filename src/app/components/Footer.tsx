import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { siteContent, ui } = useResolvedVariant();
  const { footer: content, business } = siteContent;
  const { tw, preset } = ui;
  const socialIcons = [
    { icon: Facebook,  href: business.social.facebook },
    { icon: Twitter,   href: business.social.twitter },
    { icon: Instagram, href: business.social.instagram },
    { icon: Linkedin,  href: business.social.linkedin },
  ];

  return (
    <footer className={`${tw.bgDark} text-gray-300`}>
      <div className={`${preset.container} py-12 sm:py-16`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* Company */}
          <div>
            <h3 className="text-white font-bold text-xl mb-4">{business.name}</h3>
            <p className="text-sm mb-4">{content.description}</p>
            <div className="flex gap-3">
              {socialIcons.map(({ icon: Icon, href }, i) => (
                <a key={i} href={href}
                  className={`w-10 h-10 ${tw.bgPrimaryTint} ${tw.hoverBgPrimary} rounded-full flex items-center justify-center transition-colors`}>
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {content.quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${tw.hoverTextAccent} transition-colors`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {content.serviceLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={`${tw.hoverTextAccent} transition-colors`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tw.textAccent}`} />
                <div>
                  <a href={`tel:${business.phone}`} className={`${tw.hoverTextAccent} transition-colors block`}>{business.phone}</a>
                  <span className="text-xs text-gray-400">24/7 Available</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Mail className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tw.textAccent}`} />
                <a href={`mailto:${business.email}`} className={`${tw.hoverTextAccent} transition-colors`}>{business.email}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tw.textAccent}`} />
                <span>{business.address}<br />{business.cityStateZip}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p>&copy; {currentYear} {business.name}. All rights reserved.</p>
            <div className="flex gap-6">
              {content.legalLinks.map((link) => (
                <a key={link.label} href={link.href} className={`${tw.hoverTextAccent} transition-colors`}>{link.label}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
