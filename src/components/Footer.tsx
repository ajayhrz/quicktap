import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

const FOOTER_LINKS = [
  { id: 'products', label: 'Products' },
  { id: 'bundles', label: 'Bundles' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="border-t border-outline-variant bg-surface-container-low pt-gutter-2xl pb-24">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <span className="font-title text-title-md text-on-surface">
              {BRAND.name}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Founded by {BRAND.founder} • Soyepur Pandeypur, Varanasi 221002
            </span>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-gutter-lg"
          >
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigate('home', link.id)}
                className="font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="border-t border-outline-variant pt-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <p className="font-body text-body-sm text-on-surface-variant max-w-3xl">
            Hosting, profile editing, warranty, taxes, delivery, and production
            timelines confirmed before order acceptance. Metal finishes do not
            imply precious-metal content. Illustrations are design concepts, not
            product photographs.
          </p>
          <span className="font-mono text-mono-sm text-on-surface-variant shrink-0">
            © {BRAND.year} {BRAND.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
