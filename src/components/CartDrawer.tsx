import { useEffect, useState, type ChangeEvent } from 'react';
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Minus,
  Move,
  Plus,
  Send,
  ShoppingBag,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CARD_FONTS, CARD_TEMPLATES } from '../data/cardDesign';
import { BRAND, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { CardFontStyle, CardSide, CardTemplate } from '../types/store';
import { MiniCardPreview, getInitialsFromFullName } from './CardPreview';

export function CartDrawer() {
  const {
    isDrawerOpen,
    closeDrawer,
    cart,
    subtotal,
    totalItems,
    updateQty,
    removeItem,
    customisation,
    updateCustomisation,
    submitViaWhatsApp,
    submitViaEmail,
    submitOrderBoth,
    navigate,
  } = useStore();

  const [previewSide, setPreviewSide] = useState<CardSide>('front');

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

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

  const handleOwnDesignUpload =
    (targetSide: CardSide) => (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      updateCustomisation('designMode', 'upload');
      updateCustomisation(
        targetSide === 'front' ? 'customFrontName' : 'customBackName',
        file.name
      );
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            updateCustomisation(
              targetSide === 'front'
                ? 'customFrontDataUrl'
                : 'customBackDataUrl',
              reader.result
            );
          }
        };
        reader.readAsDataURL(file);
      } else {
        updateCustomisation(
          targetSide === 'front' ? 'customFrontDataUrl' : 'customBackDataUrl',
          ''
        );
      }
      setPreviewSide(targetSide);
    };

  const inputClass =
    'w-full rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:border-primary focus-visible:ring-1 focus-visible:ring-primary outline-none transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart drawer"
        onClick={closeDrawer}
        className="fixed inset-0 bg-black/60 backdrop-blur-[2px] cursor-default"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 h-full w-full max-w-md bg-surface text-on-surface border-l border-outline-variant shadow-2xl flex flex-col justify-between animate-drawer-in">
        {/* Header */}
        <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-outline-variant bg-surface-container-low shrink-0">
          <div className="flex items-center gap-2.5">
            <h2
              id="cart-drawer-title"
              className="font-title text-title-md text-on-surface"
            >
              Your Order &amp; Customisation
            </h2>
            {totalItems > 0 && (
              <span className="font-mono text-[11px] text-primary bg-primary/10 border border-primary/30 rounded-full px-2 py-0.5 tabular-nums">
                {totalItems}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {/* Scrollable Content */}
        <div className="p-gutter-lg flex-1 flex flex-col gap-gutter-lg overflow-y-auto">
          {/* Items */}
          <div className="flex flex-col gap-gutter-sm">
            {cart.length === 0 ? (
              <div className="rounded-lg border border-dashed border-outline-variant bg-surface-container-low/50 py-8 px-4 text-center flex flex-col items-center gap-3">
                <ShoppingBag
                  className="w-7 h-7 text-on-surface-variant"
                  aria-hidden="true"
                />
                <p className="font-body text-body-md text-on-surface-variant">
                  Your cart is empty. Add a smart card, stand, or bundle to
                  begin.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('home', 'products')}
                  className="rounded-full bg-surface-container border border-outline-variant px-4 py-1.5 font-label text-label-md text-on-surface hover:border-primary transition-colors"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.id}-${item.channel ?? 'std'}`}
                  className="rounded-md bg-surface-container-low border border-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm"
                >
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-on-surface truncate">
                      {item.name}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {item.channel ? `${item.channel} • ` : ''}
                      {formatINR(item.price)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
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
                    <button
                      type="button"
                      onClick={() => removeItem(item.id, item.channel)}
                      aria-label={`Remove ${item.name}`}
                      className="ml-1 w-7 h-7 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:text-error transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Inline Customisation */}
          <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <p className="font-mono text-mono-sm text-on-surface-variant uppercase">
                CARD CUSTOMISATION
              </p>
              <div className="inline-flex rounded-full bg-surface-container-low border border-outline-variant p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewSide('front')}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase transition-colors ${
                    previewSide === 'front'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewSide('back')}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase transition-colors ${
                    previewSide === 'back'
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant'
                  }`}
                >
                  Back
                </button>
              </div>
            </div>

            {/* Live Mini Card Preview */}
            <div className="rounded-lg bg-surface-variant/60 border border-outline-variant p-3 flex flex-col gap-2.5">
              <MiniCardPreview side={previewSide} />
              <button
                type="button"
                onClick={() => navigate('checkout', 'card-design-studio')}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-surface border border-champagne-gold/60 px-3 py-1.5 font-label text-label-md text-primary hover:border-primary transition-colors"
              >
                <Move className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Drag &amp; Reposition Elements (Front &amp; Back)</span>
              </button>
            </div>

            {/* Quick Mode: Studio vs Upload Own Design */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => updateCustomisation('designMode', 'studio')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 border font-label text-label-md transition-colors ${
                  customisation.designMode === 'studio'
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Use Studio</span>
              </button>
              <button
                type="button"
                onClick={() => updateCustomisation('designMode', 'upload')}
                className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 border font-label text-label-md transition-colors ${
                  customisation.designMode === 'upload'
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Own Design</span>
              </button>
            </div>

            {customisation.designMode === 'upload' ? (
              <div className="grid grid-cols-2 gap-2">
                {(['front', 'back'] as const).map((targetSide) => {
                  const fname =
                    targetSide === 'front'
                      ? customisation.customFrontName
                      : customisation.customBackName;
                  return (
                    <label
                      key={targetSide}
                      className="cursor-pointer flex flex-col gap-1 rounded-md bg-surface-container-low border border-dashed border-outline px-2.5 py-2.5 hover:border-primary transition-colors text-center"
                    >
                      <span className="font-mono text-[10px] text-primary uppercase">
                        {targetSide} Side
                      </span>
                      <span className="font-body text-[11px] text-on-surface-variant truncate">
                        {fname || 'Upload file'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,.svg,.pdf"
                        onChange={handleOwnDesignUpload(targetSide)}
                        className="sr-only"
                      />
                    </label>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Font Style
                  </span>
                  <select
                    value={customisation.fontStyle}
                    onChange={(e) =>
                      updateCustomisation(
                        'fontStyle',
                        e.target.value as CardFontStyle
                      )
                    }
                    className={inputClass}
                  >
                    {CARD_FONTS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-on-surface">
                    Card Design
                  </span>
                  <select
                    value={customisation.cardTemplate}
                    onChange={(e) =>
                      updateCustomisation(
                        'cardTemplate',
                        e.target.value as CardTemplate
                      )
                    }
                    className={inputClass}
                  >
                    {CARD_TEMPLATES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Your Name
              </span>
              <input
                type="text"
                value={customisation.fullName}
                onChange={(e) =>
                  updateCustomisation('fullName', e.target.value)
                }
                placeholder="Name to print / engrave"
                className={inputClass}
              />
            </label>
            <div className="grid grid-cols-2 gap-gutter-sm">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Monogram
                </span>
                <input
                  type="text"
                  maxLength={4}
                  value={customisation.monogramText}
                  onChange={(e) =>
                    updateCustomisation('monogramText', e.target.value)
                  }
                  placeholder={`Auto: ${getInitialsFromFullName(
                    customisation.fullName || 'Ajay Mishra'
                  )}`}
                  className={`${inputClass} uppercase placeholder:normal-case`}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-on-surface">
                  Title / Role
                </span>
                <input
                  type="text"
                  value={customisation.role}
                  onChange={(e) => updateCustomisation('role', e.target.value)}
                  placeholder="e.g., Founder"
                  className={inputClass}
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Business / Brand Name
              </span>
              <input
                type="text"
                value={customisation.businessName}
                onChange={(e) =>
                  updateCustomisation('businessName', e.target.value)
                }
                placeholder="Shown below title"
                className={inputClass}
              />
            </label>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Logo Upload (Optional)
              </span>
              <label className="cursor-pointer inline-flex items-center justify-between gap-2 rounded-md bg-surface-container-low border border-dashed border-outline px-3 py-2.5 hover:border-primary transition-colors">
                <span className="inline-flex items-center gap-2 font-body text-body-sm text-on-surface-variant truncate">
                  <Upload className="w-4 h-4 text-primary shrink-0" />
                  <span className="truncate">
                    {customisation.logoName || 'Choose image, SVG, or PDF'}
                  </span>
                </span>
                <input
                  type="file"
                  accept="image/*,.svg,.pdf"
                  onChange={handleLogoChange}
                  className="sr-only"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                Links to Encode
              </span>
              <textarea
                rows={2}
                value={customisation.links}
                onChange={(e) => updateCustomisation('links', e.target.value)}
                placeholder="Google Review link, Instagram, Facebook, WhatsApp..."
                className={inputClass}
              />
            </label>
          </div>
        </div>

        {/* Sticky Footer */}
        <footer className="border-t border-outline-variant bg-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm shrink-0">
          <div className="flex items-center justify-between mb-1">
            <span className="font-body text-body-md text-on-surface-variant">
              Estimated Subtotal
            </span>
            <span className="font-headline text-headline-sm text-on-surface tabular-nums">
              {formatINR(subtotal)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-surface-container text-on-surface border border-champagne-gold/60 px-5 py-2.5 font-label text-label-lg hover:border-primary hover:bg-surface-variant transition-colors"
          >
            <span>Open Full Checkout &amp; Card Preview</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={submitOrderBoth}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-3 font-label text-label-lg hover:opacity-90 active:scale-[0.99] transition-all"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Submit Order (WhatsApp &amp; Email)</span>
          </button>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={submitViaWhatsApp}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface text-on-surface border border-outline-variant px-3 py-2 font-label text-label-md hover:border-primary transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>WhatsApp</span>
            </button>
            <button
              type="button"
              onClick={submitViaEmail}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface text-on-surface border border-outline-variant px-3 py-2 font-label text-label-md hover:border-primary transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
              <span>Email</span>
            </button>
          </div>
          <p className="font-mono text-[10px] text-on-surface-variant text-center">
            +{BRAND.whatsappNumber} • {BRAND.email}
          </p>
        </footer>
      </div>
    </div>
  );
}
