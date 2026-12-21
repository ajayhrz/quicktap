import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function ContactSection() {
  const { enquiryPreset, showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState(enquiryPreset);
  const [message, setMessage] = useState('');
  const [submittedLinks, setSubmittedLinks] = useState<{
    waUrl: string;
    mailtoUrl: string;
  } | null>(null);

  useEffect(() => {
    setType(enquiryPreset);
  }, [enquiryPreset]);

  const buildText = () =>
    [
      `Enquiry Type: ${type}`,
      `Name: ${name.trim() || 'Not provided'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Email: ${email.trim() || 'Not provided'}`,
      `Message: ${message.trim() || 'Not provided'}`,
    ].join('\n');

  const getUrls = () => {
    const text = buildText();
    const waUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    const subject = encodeURIComponent(`Website Enquiry — ${type}`);
    const body = encodeURIComponent(text);
    const mailtoUrl = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    return { waUrl, mailtoUrl };
  };

  const handleSubmitBoth = (e: FormEvent) => {
    e.preventDefault();
    const urls = getUrls();
    setSubmittedLinks(urls);
    window.open(urls.waUrl, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => {
      window.location.href = urls.mailtoUrl;
    }, 150);
    showToast(
      `Opening WhatsApp (+${BRAND.whatsappNumber}) & Email (${BRAND.email})`,
      'success'
    );
  };

  const handleEmailOnly = () => {
    const urls = getUrls();
    setSubmittedLinks(urls);
    window.location.href = urls.mailtoUrl;
    showToast(`Email enquiry prepared for ${BRAND.email}`, 'success');
  };

  const handleWhatsAppOnly = () => {
    const urls = getUrls();
    setSubmittedLinks(urls);
    window.open(urls.waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your enquiry details', 'success');
  };

  const directWa = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hello Ajay, I have an enquiry about smart NFC cards.'
  )}`;

  const inputClass =
    'w-full rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus-visible:ring-1 focus-visible:ring-primary outline-none transition-colors';

  return (
    <section id="contact" className="scroll-mt-16 py-section-sm md:py-section-lg">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
        {/* Direct Contact Details */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
              07 / CONTACT &amp; ENQUIRY
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Let’s craft your smart card.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Reach out directly for single orders, custom team branding, or bulk
              quotations in Varanasi and across India.
            </p>
          </div>

          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div>
              <p className="font-mono text-mono-sm text-on-surface-variant uppercase">
                FOUNDER &amp; STUDIO
              </p>
              <p className="font-title text-title-md text-on-surface mt-1">
                {BRAND.founder}
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                {BRAND.address}
              </p>
            </div>
            <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-xs">
              <p className="font-body text-body-md text-on-surface">
                <span className="text-on-surface-variant">WhatsApp: </span>
                <a
                  href={`tel:+${BRAND.whatsappNumber}`}
                  className="hover:text-primary transition-colors tabular-nums"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </p>
              <p className="font-body text-body-md text-on-surface">
                <span className="text-on-surface-variant">Email: </span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {BRAND.email}
                </a>
              </p>
              <p className="font-body text-body-md text-on-surface">
                <span className="text-on-surface-variant">Instagram: </span>
                <span>{BRAND.instagram}</span>
              </p>
            </div>
            <a
              href={directWa}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-label text-label-lg hover:opacity-90 active:scale-[0.98] transition-all duration-state-change"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg md:p-gutter-xl">
          <form onSubmit={handleSubmitBoth} className="flex flex-col gap-gutter-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rohan Verma"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Phone / WhatsApp Number
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 63942 54064"
                  className={inputClass}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Email Address
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@business.in"
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-on-surface">
                  Enquiry Type
                </span>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className={inputClass}
                >
                  <option value="Single Order">Single Order</option>
                  <option value="Bulk/Corporate Quote">
                    Bulk / Corporate Quote
                  </option>
                  <option value="Customization Help">Customization Help</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-on-surface">
                Message / Links to include
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your business name, quantity, or social/Google review links..."
                className={inputClass}
              />
            </label>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3.5 font-label text-label-lg hover:opacity-90 active:scale-[0.99] transition-all duration-state-change"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Submit Enquiry (WhatsApp &amp; Email)</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleWhatsAppOnly}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border border-outline-variant px-5 py-2.5 font-label text-label-md hover:border-primary transition-colors duration-state-change"
                >
                  <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>WhatsApp Only</span>
                </button>
                <button
                  type="button"
                  onClick={handleEmailOnly}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border border-outline-variant px-5 py-2.5 font-label text-label-md hover:border-primary transition-colors duration-state-change"
                >
                  <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Email Only</span>
                </button>
              </div>

              <p className="font-mono text-[11px] text-on-surface-variant text-center">
                Sends to +{BRAND.whatsappNumber} &amp; {BRAND.email}
              </p>
            </div>

            {submittedLinks && (
              <div className="rounded-md bg-surface border border-success/40 p-gutter-md flex flex-col gap-2">
                <p className="font-body text-body-sm text-success inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Ready to send via WhatsApp ({BRAND.whatsappDisplay}) &amp; Email ({BRAND.email}).
                  </span>
                </p>
                <div className="flex flex-wrap gap-3 pl-6 font-label text-label-md">
                  <a
                    href={submittedLinks.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Open WhatsApp ↗
                  </a>
                  <a
                    href={submittedLinks.mailtoUrl}
                    className="text-primary hover:underline"
                  >
                    Open Email ↗
                  </a>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
