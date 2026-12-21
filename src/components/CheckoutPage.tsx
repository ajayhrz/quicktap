import { useState, type ChangeEvent } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Minus,
  Nfc,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BRAND, QUICK_ADD_ITEMS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { CardPreview } from './CardPreview';

export function CheckoutPage() {
  const {
    navigate,
    cart,
    totalItems,
    subtotal,
    addItem,
    updateQty,
    removeItem,
    customisation,
    updateCustomisation,
    submitViaWhatsApp,
    submitViaEmail,
    submitOrderBoth,
    copyOrderSummary,
  } = useStore();

  const [submittedLinks, setSubmittedLinks] = useState<{
    waUrl: string;
    mailtoUrl: string;
  } | null>(null);

  const handleOrderSubmitBoth = () => {
    const urls = submitOrderBoth();
    setSubmittedLinks(urls);
  };

  const itemLabel = `${totalItems} ${totalItems === 1 ? 'ITEM' : 'ITEMS'}`;

  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    updateCustomisation('logoName', file.name);
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          updateCustomisation('logoDataUrl', reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      updateCustomisation('logoDataUrl', '');
    }
  };

  const clearLogo = () => {
    updateCustomisation('logoName', '');
    updateCustomisation('logoDataUrl', '');
  };

  const inputClass =
    'w-full rounded-md bg-surface border border-outline-variant px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus-visible:ring-2 focus-visible:ring-primary outline-none transition-colors';

  return (
    <div className="min-h-screen flex flex-col">
      {/* Task Flow Header */}
      <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-low px-3.5 sm:px-4 py-1.5 font-label text-label-md text-on-surface hover:border-primary transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Collection</span>
            <span className="sm:hidden">Back</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('home')}
            className="inline-flex items-center gap-2.5 text-on-surface"
          >
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary inline-flex items-center justify-center">
              <Nfc className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
            </span>
            <span className="font-title text-title-md tracking-tight">
              {BRAND.name}
            </span>
          </button>

          <div className="inline-flex items-center gap-2 rounded-full bg-surface-container-low border border-outline-variant px-3.5 sm:px-4 py-1.5">
            <ShoppingBag className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="font-mono text-mono-sm text-on-surface tabular-nums">
              {itemLabel}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 py-section-sm">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          {/* Heading */}
          <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-lg">
            <span className="font-mono text-mono-sm text-primary uppercase">
              CHECKOUT • VARANASI &amp; PAN-INDIA
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Your Cart &amp; Customisation.
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Review your selected NFC cards, add engraving or encode links, and
              confirm via WhatsApp or Email.
            </p>
          </div>

          {/* Two-Column Checkout Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
              {/* Selected Cart Items */}
              <section className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    Selected Hardware
                  </h2>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {itemLabel}
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {cart.length === 0 ? (
                    <p className="font-body text-body-md text-on-surface-variant py-gutter-md text-center">
                      Your cart is empty. Use the quick-add buttons below to add
                      hardware.
                    </p>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={`${item.id}-${item.channel ?? 'std'}`}
                        className="rounded-md bg-surface border border-outline-variant p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
                      >
                        <div className="min-w-0">
                          <p className="font-title text-title-md text-on-surface">
                            {item.name}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-variant">
                            {item.channel ? `${item.channel} • ` : ''}
                            {item.spec}
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-gutter-md shrink-0">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, item.channel, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-7 h-7 rounded-full border border-outline-variant inline-flex items-center justify-center hover:border-primary transition-colors"
                            >
                              <Minus className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <span className="font-mono text-mono-sm tabular-nums w-5 text-center">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, item.channel, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-7 h-7 rounded-full border border-outline-variant inline-flex items-center justify-center hover:border-primary transition-colors"
                            >
                              <Plus className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-title text-title-md text-on-surface tabular-nums w-20 text-right">
                              {formatINR(item.price * item.qty)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id, item.channel)}
                              aria-label={`Remove ${item.name}`}
                              className="w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-error transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Quick Add */}
                <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                    ADD MORE TO YOUR ORDER
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_ADD_ITEMS.map((quick) => (
                      <button
                        key={quick.id}
                        type="button"
                        onClick={() => addItem(quick, false)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-surface-container border border-outline-variant px-3.5 py-1.5 font-label text-label-md text-on-surface hover:border-primary transition-colors duration-state-change"
                      >
                        <Plus
                          className="w-3.5 h-3.5 text-primary"
                          aria-hidden="true"
                        />
                        <span>
                          {quick.shortLabel} ({formatINR(quick.price)})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Step 02: Personalisation */}
              <section className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-lg">
                <div className="border-b border-outline-variant pb-gutter-sm flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-primary uppercase">
                    STEP 02 • PERSONALISATION
                  </span>
                  <h2 className="font-headline text-headline-sm text-on-surface">
                    Card Customisation &amp; Delivery
                  </h2>
                </div>

                {/* Live Card Preview & Interactive Design Studio */}
                <div
                  id="card-design-studio"
                  className="scroll-mt-20 rounded-lg bg-surface-variant/60 border border-outline-variant p-gutter-md sm:p-gutter-lg"
                >
                  <CardPreview />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Full Name (for Card)
                    </span>
                    <input
                      type="text"
                      value={customisation.fullName}
                      onChange={(e) =>
                        updateCustomisation('fullName', e.target.value)
                      }
                      placeholder="Name to print or engrave"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Role / Title (Optional)
                    </span>
                    <input
                      type="text"
                      value={customisation.role}
                      onChange={(e) =>
                        updateCustomisation('role', e.target.value)
                      }
                      placeholder="e.g., Founder & Creative Director"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Business / Brand Name
                    </span>
                    <input
                      type="text"
                      value={customisation.businessName}
                      onChange={(e) =>
                        updateCustomisation('businessName', e.target.value)
                      }
                      placeholder="Shop, studio, or company"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      WhatsApp / Contact Number
                    </span>
                    <input
                      type="tel"
                      value={customisation.phone}
                      onChange={(e) =>
                        updateCustomisation('phone', e.target.value)
                      }
                      placeholder="+91 63942 54064"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Email Address (for Card)
                    </span>
                    <input
                      type="email"
                      value={customisation.email}
                      onChange={(e) =>
                        updateCustomisation('email', e.target.value)
                      }
                      placeholder="am618035@gmail.com"
                      className={inputClass}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-on-surface">
                      Address / City (for Card &amp; Delivery)
                    </span>
                    <input
                      type="text"
                      value={customisation.city}
                      onChange={(e) =>
                        updateCustomisation('city', e.target.value)
                      }
                      placeholder="Soyepur Pandeypur, Varanasi 221002"
                      className={inputClass}
                    />
                  </label>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Logo Upload (Optional)
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="flex-1 cursor-pointer inline-flex items-center gap-2 rounded-md bg-surface border border-dashed border-outline px-3.5 py-2.5 hover:border-primary transition-colors">
                      <Upload
                        className="w-4 h-4 text-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-body text-body-sm text-on-surface-variant truncate">
                        {customisation.logoName ||
                          'Upload PNG, JPG, SVG, or PDF logo'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.svg,.pdf"
                        onChange={handleLogoChange}
                        className="sr-only"
                      />
                    </label>
                    {customisation.logoName && (
                      <button
                        type="button"
                        onClick={clearLogo}
                        aria-label="Remove uploaded logo"
                        className="w-10 h-10 rounded-md border border-outline-variant bg-surface inline-flex items-center justify-center hover:border-error hover:text-error transition-colors"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-on-surface">
                    Links to Encode on Chip &amp; QR
                  </span>
                  <textarea
                    rows={3}
                    value={customisation.links}
                    onChange={(e) =>
                      updateCustomisation('links', e.target.value)
                    }
                    placeholder="Google Review link, Instagram handle, Facebook page, WhatsApp number..."
                    className={inputClass}
                  />
                </label>
              </section>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg bg-surface-container border border-champagne-gold p-gutter-lg flex flex-col gap-gutter-lg">
              <div className="border-b border-outline-variant pb-gutter-sm flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-headline text-headline-sm text-on-surface">
                  Order Summary
                </h2>
                <span className="font-mono text-mono-sm text-primary uppercase">
                  DIGITAL PROOF INCLUDED
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm font-body text-body-md">
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">
                    Hardware Subtotal
                  </span>
                  <span className="text-on-surface tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">
                    NFC Encoding &amp; QR Setup
                  </span>
                  <span className="text-primary font-label text-label-md">
                    Included
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-on-surface-variant">
                    Delivery (Varanasi Local)
                  </span>
                  <span className="text-on-surface text-body-sm">
                    Confirmed at acceptance
                  </span>
                </div>
                <div className="border-t border-outline-variant pt-gutter-md mt-gutter-xs flex items-center justify-between">
                  <span className="font-title text-title-md text-on-surface">
                    Estimated Total
                  </span>
                  <span className="font-headline text-headline-md text-primary tabular-nums">
                    {formatINR(subtotal)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <button
                  type="button"
                  onClick={handleOrderSubmitBoth}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-3.5 font-label text-label-lg hover:opacity-90 active:scale-[0.99] transition-all duration-state-change"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Submit Order (WhatsApp &amp; Email)</span>
                </button>
                <div className="grid grid-cols-2 gap-gutter-sm">
                  <button
                    type="button"
                    onClick={submitViaWhatsApp}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface border border-outline-variant px-4 py-2.5 font-label text-label-md hover:border-primary transition-colors duration-state-change"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>WhatsApp Only</span>
                  </button>
                  <button
                    type="button"
                    onClick={submitViaEmail}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-surface-container-low text-on-surface border border-outline-variant px-4 py-2.5 font-label text-label-md hover:border-primary transition-colors duration-state-change"
                  >
                    <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Email Only</span>
                  </button>
                </div>
                <p className="font-mono text-[11px] text-on-surface-variant text-center">
                  Sends to +{BRAND.whatsappNumber} &amp; {BRAND.email}
                </p>
                {submittedLinks && (
                  <div className="rounded-md bg-surface border border-success/40 p-3 flex flex-col gap-1.5">
                    <p className="font-body text-body-sm text-success inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Order prepared for WhatsApp &amp; Email.</span>
                    </p>
                    <div className="flex flex-wrap gap-3 pl-5 font-label text-label-md">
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
                <button
                  type="button"
                  onClick={copyOrderSummary}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-transparent text-on-surface-variant px-5 py-2 font-label text-label-md hover:text-on-surface transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Order Summary</span>
                </button>
              </div>

              <div className="rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex items-start gap-gutter-sm">
                <ShieldCheck
                  className="w-5 h-5 text-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="font-body text-body-sm text-on-surface-variant">
                  Digital proof sent for approval before production. Hosting,
                  profile editing, warranty, taxes, delivery, and timelines
                  confirmed prior to order acceptance.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-low px-gutter-lg md:px-gutter-xl pt-gutter-lg pb-24">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-variant">
            {BRAND.name} • Founded by {BRAND.founder}, Varanasi, Uttar Pradesh.
            Metal finishes do not imply precious-metal content.
          </p>
          <span className="font-mono text-mono-sm text-on-surface-variant">
            © {BRAND.year} {BRAND.name}
          </span>
        </div>
      </footer>
    </div>
  );
}
