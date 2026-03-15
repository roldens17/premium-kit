import { Phone, MapPin } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function TopBar() {
  const { siteContent, ui } = useResolvedVariant();
  const { business } = siteContent;
  const { tw, preset } = ui;

  return (
    <div className={`${tw.bgDark} text-white py-2`}>
      <div className={preset.container}>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <a href={`tel:${business.phone}`} className={`${tw.hoverTextAccent} transition-colors`}>
              {business.phone}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{business.serviceAreaLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
