import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const urls = getUrls();
    setSubmittedLinks(urls);
    window.open(urls.waUrl, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your enquiry');
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 py-section-sm md:py-section-lg border-b border-outline-variant"
    >
      <div className="max-w-2xl mx-auto px-gutter-lg md:px-gutter-xl">
        <form
          onSubmit={handleSubmit}
          className="panel-3d rounded-xl bg-[#111114] border border-white/10 shadow-[0_24px_50px_-12px_rgba(0,0,0,0.9)] p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
              <h3 className="font-display text-headline-sm tracking-[0.12em] uppercase text-on-surface text-center">
                CONTACT FORM
              </h3>

              <div className="flex flex-col gap-gutter-md">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full bg-transparent border-b border-white/15 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary transition-colors"
                />

                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone"
                  className="w-full bg-transparent border-b border-white/15 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary transition-colors"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your e-mail"
                  className="w-full bg-transparent border-b border-white/15 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary transition-colors"
                />

                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  className="w-full bg-transparent border-b border-white/15 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:border-primary transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col items-center gap-3 pt-gutter-xs">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1c1c22] border border-white/15 px-8 py-3 font-mono text-mono-sm uppercase tracking-widest text-on-surface shadow-lg hover:border-primary hover:text-primary transition-all duration-300"
                >
                  <span>SEND MESSAGE</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                {submittedLinks && (
                  <div className="flex items-center gap-2 text-body-sm text-primary">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Enquiry ready on WhatsApp</span>
                  </div>
                )}
              </div>
        </form>
      </div>
    </section>
  );
}
