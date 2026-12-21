import { useState } from 'react';
import { Menu, Nfc, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { id: 'products', label: 'Products' },
  { id: 'bundles', label: 'Bundles' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const { totalItems, openDrawer, navigate } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (sectionId: string) => {
    setMobileOpen(false);
    navigate('home', sectionId);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl h-16 flex items-center justify-between gap-gutter-md">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNav('top')}
          className="inline-flex items-center gap-gutter-sm shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-2"
        >
          <span className="w-8 h-8 rounded-full bg-primary text-on-primary inline-flex items-center justify-center transition-transform duration-state-change ease-state-change group-hover:scale-105">
            <Nfc className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
          </span>
          <span className="font-title text-title-md text-on-surface tracking-tight">
            QuickTap
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change focus:outline-none focus-visible:text-primary"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping cart${totalItems > 0 ? `, ${totalItems} items` : ''}`}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-outline-variant transition-colors duration-state-change ease-state-change hover:bg-surface-variant hover:border-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-primary text-on-primary font-mono text-[11px] font-semibold tabular-nums">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2 font-label text-label-lg transition-all duration-state-change ease-state-change hover:opacity-90 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            Order Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-variant transition-colors duration-state-change"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-surface px-gutter-lg py-gutter-md animate-fade-up">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className="text-left py-2.5 px-2 rounded-md font-label text-label-lg text-on-surface hover:bg-surface-container-low transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('checkout');
              }}
              className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-label-lg"
            >
              Order Now / Checkout
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
