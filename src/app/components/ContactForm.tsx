import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { useResolvedVariant } from '../variantContext';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const { siteContent, ui, styleVariant } = useResolvedVariant();
  const { contactForm: content } = siteContent;
  const { tw, preset } = ui;
  const inputClass = `w-full ${styleVariant.contactForm.input} focus:ring-2 ${tw.focusRingPrimary} focus:border-transparent outline-none`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const labelClass = `block text-sm font-semibold ${tw.textDark} mb-2`;

  if (submitted) {
    return (
      <section id="contact" className={preset.sectionWhite}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center ${tw.bgAccentTint} ${styleVariant.contactForm.successShell} ${tw.borderAccentTint}`}>
            <CheckCircle2 className={`w-16 h-16 ${tw.textAccent} mx-auto mb-4`} />
            <h3 className={`text-2xl font-bold ${tw.textDark} mb-2`}>{content.successTitle}</h3>
            <p className="text-gray-600">{content.successMessage}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className={preset.sectionWhite}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={preset.heading}>{content.heading}</h2>
          <p className="text-xl text-gray-600">{content.subheading}</p>
        </div>

        <form onSubmit={handleSubmit} className={styleVariant.contactForm.shell}>
          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label htmlFor="name" className={labelClass}>Full Name *</label>
              <input type="text" id="name" name="name" required value={formData.name}
                onChange={handleChange} className={inputClass} placeholder="John Smith" />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>Phone Number *</label>
              <input type="tel" id="phone" name="phone" required value={formData.phone}
                onChange={handleChange} className={inputClass} placeholder="(555) 123-4567" />
            </div>
          </div>

          {/* Email */}
          <div className="mb-6">
            <label htmlFor="email" className={labelClass}>Email Address *</label>
            <input type="email" id="email" name="email" required value={formData.email}
              onChange={handleChange} className={inputClass} placeholder="john@example.com" />
          </div>

          {/* Service */}
          <div className="mb-6">
            <label htmlFor="service" className={labelClass}>Service Needed *</label>
            <select id="service" name="service" required value={formData.service}
              onChange={handleChange} className={inputClass}>
              <option value="">Select a service...</option>
              {content.serviceOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div className="mb-6">
            <label htmlFor="message" className={labelClass}>Project Details *</label>
            <textarea id="message" name="message" required value={formData.message}
              onChange={handleChange} rows={5} className={`${inputClass} resize-none`}
              placeholder="Please describe your project or service needs..." />
          </div>

          <button type="submit"
            className={`w-full ${preset.btnPrimary} rounded-xl`}>
            {content.submitLabel}
            <Send className="w-5 h-5" />
          </button>

          <p className="text-sm text-gray-600 text-center mt-4">{content.privacyNote}</p>
        </form>
      </div>
    </section>
  );
}
