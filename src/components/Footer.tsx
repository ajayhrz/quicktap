import { Nfc } from 'lucide-react';
import { BRAND } from '../data/catalog';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-gutter-xl flex items-center justify-center">
        <span className="inline-flex items-center gap-2 font-mono text-mono-sm text-on-surface-variant">
          <Nfc className="w-4 h-4 text-primary" aria-hidden="true" />
          <span>
            © {BRAND.year} {BRAND.name}
          </span>
        </span>
      </div>
    </footer>
  );
}
