import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const { siteContent, ui, styleVariant } = useResolvedVariant();
  const { business, nav } = siteContent;
  const { tw, preset } = ui;

  return (
    <header className={`sticky top-0 z-50 ${styleVariant.nav.header}`}>
      <div className={preset.container}>
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <a href="#" className={`${styleVariant.typographyPreset.navLogo} ${tw.textPrimary} hover:opacity-80 transition-opacity`}>
            {business.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${styleVariant.nav.link} ${tw.textDark} ${tw.hoverTextPrimary} transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop: Phone + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={`tel:${business.phone}`}
              className={`flex items-center gap-1.5 ${styleVariant.nav.phone} ${tw.textDark} ${tw.hoverTextPrimary} transition-colors`}
            >
              <Phone className="w-4 h-4" />
              {business.phone}
            </a>
            <a href="#contact" className={preset.btnPrimarySmall}>
              {nav.ctaLabel}
            </a>
          </div>

          {/* Mobile: Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg ${tw.textDark} hover:bg-gray-100 transition-colors`}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isMobileMenuOpen && (
        <div className={`md:hidden ${styleVariant.nav.mobilePanel}`}>
          <div className={`${preset.container} py-4 space-y-1`}>
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className={`block py-3 px-2 ${tw.textDark} font-medium ${tw.hoverTextPrimary} hover:bg-gray-50 rounded-lg transition-colors`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 space-y-2">
              <a
                href={`tel:${business.phone}`}
                onClick={closeMobileMenu}
                className={`flex items-center gap-2 py-3 px-2 ${tw.textDark} font-semibold ${tw.hoverTextPrimary} transition-colors`}
              >
                <Phone className="w-4 h-4" />
                {business.phone}
              </a>
              <a
                href="#contact"
                onClick={closeMobileMenu}
                className={`block w-full ${preset.btnPrimarySmall} text-center`}
              >
                {nav.ctaLabel}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
