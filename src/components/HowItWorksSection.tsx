import { useState } from 'react';
import {
  Camera,
  Download,
  Globe,
  MessageCircle,
  Play,
  Share2,
  Star,
  UserPlus,
} from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const STEPS = [
  {
    id: 1,
    tag: 'STEP 01',
    title: 'Tap or Scan',
    description: 'NFC-enabled phone tap or backup QR scan — no app required.',
  },
  {
    id: 2,
    tag: 'STEP 02',
    title: 'Open Page',
    description:
      'Branded mobile landing page showing Google Reviews, Instagram, Facebook, and WhatsApp.',
  },
  {
    id: 3,
    tag: 'STEP 03',
    title: 'Take Action',
    description:
      'Leave a review, follow, start a WhatsApp enquiry, or save contact.',
  },
];

function downloadDemoVCard() {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${BRAND.founder} — ${BRAND.name}`,
    `ORG:${BRAND.name} Studio`,
    `TEL;TYPE=CELL:+${BRAND.whatsappNumber}`,
    `EMAIL:${BRAND.email}`,
    `ADR;TYPE=WORK:;;Soyepur Pandeypur;Varanasi;Uttar Pradesh;221002;India`,
    'NOTE:Smart NFC Visiting Cards & Digital Business Solutions',
    'END:VCARD',
  ].join('\n');
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'QuickTap-Ajay-Mishra.vcf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const { showToast, navigate, setActiveCollection } = useStore();

  const openCollection = (tab: 'business' | 'visiting' | 'stands') => {
    setActiveCollection(tab);
    navigate('home', 'products');
  };

  const handleSaveContact = () => {
    downloadDemoVCard();
    showToast('Downloaded sample QuickTap contact (.vcf)', 'success');
  };

  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 py-section-sm md:py-section-lg bg-surface-variant border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-2xl">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
            02 / HOW IT WORKS
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Tap. Open. Connect.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Interactive Step Tabs */}
          <div
            className="lg:col-span-5 flex flex-col gap-gutter-md"
            role="tablist"
            aria-label="How it works steps"
          >
            {STEPS.map((step) => {
              const isActive = activeStep === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(step.id)}
                  className={`text-left rounded-lg p-gutter-lg flex flex-col gap-gutter-xs border transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? 'bg-surface-container-low border-primary'
                      : 'bg-surface-container-low/70 border-outline-variant hover:border-primary/60'
                  }`}
                >
                  <span
                    className={`font-mono text-mono-sm ${
                      isActive ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {step.tag}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface">
                    {step.title}
                  </span>
                  <span className="font-body text-body-md text-on-surface-variant">
                    {step.description}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Stage */}
          <div className="lg:col-span-7 rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg min-h-[340px] flex flex-col justify-center">
            {activeStep === 1 && (
              <div className="flex flex-col gap-gutter-md animate-fade-up">
                <img
                  src={`${import.meta.env.BASE_URL}images/image_2.png`}
                  alt="Hand tapping a brushed metal smart NFC visiting card against a smartphone"
                  className="w-full h-64 sm:h-80 object-cover rounded-lg"
                />
                <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    WORKS ON IOS &amp; ANDROID
                  </span>
                  <span className="font-label text-label-md text-on-surface">
                    Instant NFC + Backup QR
                  </span>
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="flex flex-col gap-gutter-md animate-fade-up py-2">
                <div className="rounded-xl bg-surface border border-outline-variant p-gutter-lg max-w-sm mx-auto w-full flex flex-col gap-gutter-md shadow-xl">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-on-surface-variant uppercase">
                      quicktap.in/ajay
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-success">
                      <span className="w-1.5 h-1.5 rounded-full bg-success" />
                      LIVE PREVIEW
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-md">
                    <span className="w-12 h-12 rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-headline text-headline-sm shrink-0">
                      AM
                    </span>
                    <div>
                      <p className="font-title text-title-md text-on-surface">
                        Ajay Mishra Studio
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Varanasi, Uttar Pradesh
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() =>
                        showToast('Opens your direct Google Reviews link')
                      }
                      className="w-full rounded-full bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 flex items-center justify-between hover:border-primary transition-colors"
                    >
                      <span className="font-label text-label-lg text-on-surface">
                        Google Reviews
                      </span>
                      <Star className="w-4 h-4 text-primary" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(`Links to ${BRAND.instagram} on Instagram`)
                      }
                      className="w-full rounded-full bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 flex items-center justify-between hover:border-primary transition-colors"
                    >
                      <span className="font-label text-label-lg text-on-surface">
                        Instagram
                      </span>
                      <Camera
                        className="w-4 h-4 text-on-surface-variant"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => showToast('Opens your Facebook business page')}
                      className="w-full rounded-full bg-surface-container-low border border-outline-variant px-gutter-md py-2.5 flex items-center justify-between hover:border-primary transition-colors"
                    >
                      <span className="font-label text-label-lg text-on-surface">
                        Facebook
                      </span>
                      <Globe
                        className="w-4 h-4 text-on-surface-variant"
                        aria-hidden="true"
                      />
                    </button>
                    <a
                      href={`https://wa.me/${BRAND.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full rounded-full bg-primary text-on-primary px-gutter-md py-2.5 flex items-center justify-between hover:opacity-90 transition-opacity"
                    >
                      <span className="font-label text-label-lg">
                        Chat on WhatsApp
                      </span>
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="flex flex-col gap-gutter-lg py-gutter-sm animate-fade-up">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex items-center gap-gutter-md">
                    <span className="w-10 h-10 rounded-full bg-surface-variant inline-flex items-center justify-center shrink-0">
                      <Star className="w-4 h-4 text-primary" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-title text-title-md text-on-surface">
                        Leave a Review
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        1-tap Google rating
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveContact}
                    className="text-left rounded-lg bg-surface border border-primary/50 p-gutter-md flex items-center justify-between gap-gutter-sm hover:border-primary transition-colors"
                  >
                    <div className="flex items-center gap-gutter-md">
                      <span className="w-10 h-10 rounded-full bg-primary/15 inline-flex items-center justify-center shrink-0">
                        <UserPlus
                          className="w-4 h-4 text-primary"
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <p className="font-title text-title-md text-on-surface">
                          Save Contact
                        </p>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Try sample .vcf download
                        </p>
                      </div>
                    </div>
                    <Download
                      className="w-4 h-4 text-primary shrink-0"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex items-center gap-gutter-md">
                    <span className="w-10 h-10 rounded-full bg-surface-variant inline-flex items-center justify-center shrink-0">
                      <MessageCircle
                        className="w-4 h-4 text-primary"
                        aria-hidden="true"
                      />
                    </span>
                    <div>
                      <p className="font-title text-title-md text-on-surface">
                        WhatsApp Enquiry
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Direct customer chat
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex items-center gap-gutter-md">
                    <span className="w-10 h-10 rounded-full bg-surface-variant inline-flex items-center justify-center shrink-0">
                      <Share2 className="w-4 h-4 text-primary" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-title text-title-md text-on-surface">
                        Follow Socials
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        Instagram &amp; Facebook
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Dual Silent Demo Videos Showcase */}
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-mono-sm text-primary uppercase">
              <Play className="w-3.5 h-3.5 fill-primary" aria-hidden="true" />
              <span>WATCH IN ACTION • SILENT DEMOS</span>
            </span>
            <h3 className="font-headline text-headline-md md:text-headline-lg text-on-surface text-balance">
              See QuickTap in the real world.
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Video 1: Smart Visiting Card Sharing */}
            <article className="h-full rounded-xl bg-surface-container-low border border-outline-variant hover:border-champagne-gold/50 transition-colors duration-300 p-gutter-md flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="relative rounded-lg overflow-hidden border border-outline-variant bg-obsidian aspect-video">
                  <video
                    src={`${import.meta.env.BASE_URL}videos/card-share-demo.mp4`}
                    poster={`${import.meta.env.BASE_URL}videos/card-share-poster.jpg`}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Demo video showing how to share a QuickTap smart NFC business card"
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support embedded video playback.
                  </video>
                </div>
                <div className="flex flex-col gap-1 pt-1">
                  <span className="font-mono text-[11px] text-primary uppercase">
                    01 • SMART VISITING CARD
                  </span>
                  <h4 className="font-headline text-headline-sm text-on-surface">
                    Share your business card in one tap.
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Tap your card to any smartphone to share contact details, role,
                    and social links instantly — no app required.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openCollection('visiting')}
                className="self-start inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface border border-outline-variant px-5 py-2 font-label text-label-md hover:bg-primary hover:text-on-primary hover:border-primary transition-colors duration-state-change"
              >
                Shop Smart Cards
              </button>
            </article>

            {/* Video 2: Review Stand Demo */}
            <article className="h-full rounded-xl bg-surface-container-low border border-outline-variant hover:border-champagne-gold/50 transition-colors duration-300 p-gutter-md flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="relative rounded-lg overflow-hidden border border-outline-variant bg-obsidian aspect-video">
                  <video
                    src={`${import.meta.env.BASE_URL}videos/review-demo.mp4`}
                    poster={`${import.meta.env.BASE_URL}videos/review-demo-poster.jpg`}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="Demo video showing how QuickTap NFC review stands work"
                    className="w-full h-full object-cover"
                  >
                    Your browser does not support embedded video playback.
                  </video>
                </div>
                <div className="flex flex-col gap-1 pt-1">
                  <span className="font-mono text-[11px] text-primary uppercase">
                    02 • GOOGLE REVIEW STAND
                  </span>
                  <h4 className="font-headline text-headline-sm text-on-surface">
                    One tap from counter to 5-star review.
                  </h4>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Customers tap or scan your stand to open Google Reviews,
                    Instagram, WhatsApp, or payments right at your desk.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openCollection('stands')}
                className="self-start inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-md hover:opacity-90 transition-opacity duration-state-change"
              >
                Shop Review Stands
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
