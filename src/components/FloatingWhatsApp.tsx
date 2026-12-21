import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function FloatingWhatsApp() {
  const { route, isDrawerOpen } = useStore();
  if (route === 'checkout' || isDrawerOpen) return null;

  const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    'Hello Ajay, I would like to order smart NFC cards.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-on-primary shadow-xl hover:opacity-90 transition-transform duration-state-change hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
    >
      <MessageCircle className="w-6 h-6" aria-hidden="true" />
    </a>
  );
}
