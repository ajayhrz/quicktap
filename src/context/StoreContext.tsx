import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_LAYOUT,
  ELEMENT_LABELS,
  getFinishOption,
  getFontOption,
  getSideElementIds,
  getTemplateOption,
} from '../data/cardDesign';
import { BRAND, formatINR } from '../data/catalog';
import type {
  AppRoute,
  CardElementId,
  CardSide,
  CartItem,
  CollectionTab,
  CustomisationDetails,
  ElementTransform,
  SingleChannel,
  ToastMessage,
} from '../types/store';

const CART_KEY = 'quicktap_cart_v1';
const CUSTOM_KEY = 'quicktap_custom_v7';

const DEFAULT_CUSTOMISATION: CustomisationDetails = {
  fullName: 'Abhishek',
  businessName: '',
  role: '',
  phone: '',
  email: 'abhi@gmail.com',
  city: 'Soyepur Pandeypur,\nVaranasi 221002',
  links: '',
  previewFinish: 'black-metal',
  designMode: 'studio',
  frontCenterStyle: 'crest',
  fontStyle: 'roman',
  cardTemplate: 'minimal',
  accentOverride: '',
  backFontStyle: 'modern',
  backCardTemplate: 'signature',
  backAccentOverride: null,
  monogramText: '',
  monogramFont: '',
  qrStyle: 'black',
  logoName: '',
  logoDataUrl: '',
  customFrontName: '',
  customFrontDataUrl: '',
  customBackName: '',
  customBackDataUrl: '',
  customDesignFit: 'cover',
  layout: DEFAULT_LAYOUT,
};

interface AddItemInput {
  id: string;
  name: string;
  spec: string;
  price: number;
  channel?: SingleChannel;
}

interface StoreContextValue {
  route: AppRoute;
  navigate: (route: AppRoute, sectionId?: string) => void;
  activeCollection: CollectionTab;
  setActiveCollection: (tab: CollectionTab) => void;
  cart: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: AddItemInput, openCart?: boolean) => void;
  updateQty: (id: string, channel: SingleChannel | undefined, delta: number) => void;
  removeItem: (id: string, channel: SingleChannel | undefined) => void;
  clearCart: () => void;
  customisation: CustomisationDetails;
  updateCustomisation: <K extends keyof CustomisationDetails>(
    key: K,
    value: CustomisationDetails[K]
  ) => void;
  updateElementTransform: (
    elementId: CardElementId,
    patch: Partial<ElementTransform>
  ) => void;
  resetSideLayout: (side: CardSide) => void;
  resetAllLayout: () => void;
  enquiryPreset: string;
  requestBulkQuote: () => void;
  buildOrderSummary: () => string;
  submitViaWhatsApp: () => void;
  submitViaEmail: () => void;
  submitOrderBoth: () => { waUrl: string; mailtoUrl: string };
  copyOrderSummary: () => Promise<void>;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'gold' | 'success') => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const readStoredCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const readStoredCustomisation = (): CustomisationDetails => {
  try {
    const raw = localStorage.getItem(CUSTOM_KEY);
    if (!raw) return DEFAULT_CUSTOMISATION;
    const parsed = JSON.parse(raw) as Partial<CustomisationDetails>;
    return {
      ...DEFAULT_CUSTOMISATION,
      ...parsed,
      layout: {
        ...DEFAULT_LAYOUT,
        ...(parsed.layout ?? {}),
      },
    };
  } catch {
    return DEFAULT_CUSTOMISATION;
  }
};

const matchesLine = (item: CartItem, id: string, channel?: SingleChannel) =>
  item.id === id && (item.channel ?? '') === (channel ?? '');

const clamp = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, val));

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    window.location.hash === '#checkout' ? 'checkout' : 'home'
  );
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);
  const [customisation, setCustomisation] = useState<CustomisationDetails>(
    readStoredCustomisation
  );
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [enquiryPreset, setEnquiryPreset] = useState('Single Order');
  const [activeCollection, setActiveCollection] = useState<CollectionTab>('visiting');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      const safeDataUrl = (url: string) => (url.length < 220_000 ? url : '');
      const toStore: CustomisationDetails = {
        ...customisation,
        logoDataUrl: safeDataUrl(customisation.logoDataUrl),
        customFrontDataUrl: safeDataUrl(customisation.customFrontDataUrl),
        customBackDataUrl: safeDataUrl(customisation.customBackDataUrl),
      };
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(toStore));
    } catch {
      // ignore storage quota errors
    }
  }, [customisation]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#checkout') {
        setRoute('checkout');
        setIsDrawerOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setRoute('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((text: string, tone: 'gold' | 'success' = 'gold') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3000);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, sectionId?: string) => {
    setIsDrawerOpen(false);
    setRoute(nextRoute);
    if (nextRoute === 'checkout') {
      window.location.hash = 'checkout';
      if (sectionId) {
        window.requestAnimationFrame(() => {
          const el = document.getElementById(sectionId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      window.history.replaceState(null, '', `#${sectionId}`);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const requestBulkQuote = useCallback(() => {
    setEnquiryPreset('Bulk/Corporate Quote');
    navigate('home', 'contact');
    showToast('Switched enquiry type to Bulk / Corporate Quote');
  }, [navigate, showToast]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (input: AddItemInput, openCart = true) => {
      setCart((prev) => {
        const idx = prev.findIndex((i) => matchesLine(i, input.id, input.channel));
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...input, qty: 1 }];
      });
      const label = input.channel ? `${input.name} (${input.channel})` : input.name;
      showToast(`Added ${label} to your cart`, 'success');
      if (openCart) setIsDrawerOpen(true);
    },
    [showToast]
  );

  const updateQty = useCallback(
    (id: string, channel: SingleChannel | undefined, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) =>
            matchesLine(item, id, channel) ? { ...item, qty: item.qty + delta } : item
          )
          .filter((item) => item.qty > 0)
      );
    },
    []
  );

  const removeItem = useCallback((id: string, channel: SingleChannel | undefined) => {
    setCart((prev) => prev.filter((item) => !matchesLine(item, id, channel)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const updateCustomisation = useCallback(
    <K extends keyof CustomisationDetails>(key: K, value: CustomisationDetails[K]) => {
      setCustomisation((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const updateElementTransform = useCallback(
    (elementId: CardElementId, patch: Partial<ElementTransform>) => {
      setCustomisation((prev) => {
        const current = prev.layout[elementId] ?? DEFAULT_LAYOUT[elementId];
        return {
          ...prev,
          layout: {
            ...prev.layout,
            [elementId]: {
              x: patch.x !== undefined ? clamp(Math.round(patch.x), 4, 96) : current.x,
              y: patch.y !== undefined ? clamp(Math.round(patch.y), 6, 94) : current.y,
              scale:
                patch.scale !== undefined
                  ? Math.round(clamp(patch.scale, 0.6, 1.5) * 100) / 100
                  : current.scale,
              visible: patch.visible !== undefined ? patch.visible : current.visible,
            },
          },
        };
      });
    },
    []
  );

  const resetSideLayout = useCallback(
    (side: CardSide) => {
      setCustomisation((prev) => {
        const nextLayout = { ...prev.layout };
        for (const id of getSideElementIds(side)) {
          nextLayout[id] = { ...DEFAULT_LAYOUT[id] };
        }
        return { ...prev, layout: nextLayout };
      });
      showToast(`Reset ${side} side element positions`);
    },
    [showToast]
  );

  const resetAllLayout = useCallback(() => {
    setCustomisation((prev) => ({ ...prev, layout: { ...DEFAULT_LAYOUT } }));
    showToast('Reset front and back positions to default');
  }, [showToast]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const buildOrderSummary = useCallback(() => {
    const itemsText = cart.length
      ? cart
          .map((c) => {
            const channelSuffix = c.channel ? ` [${c.channel}]` : '';
            return `- ${c.name}${channelSuffix} x${c.qty} (${formatINR(c.price * c.qty)})`;
          })
          .join('\n')
      : '- General Enquiry / Custom Order';

    const finishLabel = getFinishOption(customisation.previewFinish).label;
    const fontLabel = getFontOption(customisation.fontStyle).label;
    const templateLabel = getTemplateOption(customisation.cardTemplate).label;

    const designSection: string[] = [];
    if (customisation.designMode === 'upload') {
      designSection.push('Design Mode: Uploaded Own Design');
      designSection.push(
        `Front Artwork: ${
          customisation.customFrontName
            ? `${customisation.customFrontName} (please attach in chat)`
            : 'Not uploaded'
        }`
      );
      designSection.push(
        `Back Artwork: ${
          customisation.customBackName
            ? `${customisation.customBackName} (please attach in chat)`
            : 'Not uploaded'
        }`
      );
      designSection.push(`Artwork Fit: ${customisation.customDesignFit}`);
    } else {
      designSection.push('Design Mode: QuickTap Custom Studio');
      designSection.push(`Finish: ${finishLabel}`);
      designSection.push(
        `Front Centerpiece: ${
          customisation.frontCenterStyle === 'crest'
            ? 'Interlocking Crest Monogram'
            : customisation.frontCenterStyle === 'signature'
            ? 'Signature Script'
            : 'Classic'
        }`
      );
      designSection.push(`Template: ${templateLabel}`);
      designSection.push(`Font Style: ${fontLabel}`);
      if (customisation.monogramText.trim()) {
        designSection.push(`Custom Monogram: ${customisation.monogramText.trim().toUpperCase()}`);
      }
      if (customisation.monogramFont) {
        designSection.push(
          `Monogram Font: ${getFontOption(customisation.monogramFont).label}`
        );
      }
      if (customisation.accentOverride) {
        designSection.push(`Custom Text Color: ${customisation.accentOverride}`);
      }
      if (customisation.backCardTemplate) {
        designSection.push(
          `Back Template: ${getTemplateOption(customisation.backCardTemplate).label}`
        );
      }
      if (customisation.backFontStyle) {
        designSection.push(
          `Back Font Style: ${getFontOption(customisation.backFontStyle).label}`
        );
      }
      if (customisation.backAccentOverride !== null) {
        designSection.push(
          `Back Ink Color: ${customisation.backAccentOverride || 'Auto'}`
        );
      }
      designSection.push(
        `QR Code Color: ${
          customisation.qrStyle === 'white' ? 'White (Inverted)' : 'Black (Classic)'
        }`
      );
      const hidden = (Object.keys(customisation.layout) as CardElementId[]).filter(
        (id) => !customisation.layout[id].visible
      );
      if (hidden.length > 0) {
        designSection.push(
          `Hidden Elements: ${hidden.map((id) => ELEMENT_LABELS[id]).join(', ')}`
        );
      }
      const moved = (Object.keys(customisation.layout) as CardElementId[]).filter((id) => {
        const cur = customisation.layout[id];
        const def = DEFAULT_LAYOUT[id];
        return cur.x !== def.x || cur.y !== def.y || cur.scale !== def.scale;
      });
      if (moved.length > 0) {
        designSection.push(
          `Custom Positioning: ${moved
            .map((id) => {
              const c = customisation.layout[id];
              return `${ELEMENT_LABELS[id]} (${c.x}%, ${c.y}%, ${Math.round(
                c.scale * 100
              )}%)`;
            })
            .join('; ')}`
        );
      }
    }

    const logoNote = customisation.logoName
      ? `Logo file selected: ${customisation.logoName} (please attach/share in chat)`
      : 'None attached';

    return [
      `New Order — ${BRAND.name}`,
      '',
      'Items:',
      itemsText,
      `Estimated Subtotal: ${formatINR(subtotal)}`,
      '',
      'Customisation & Delivery:',
      `Name: ${customisation.fullName.trim() || 'Not provided'}`,
      `Role / Title: ${customisation.role.trim() || 'Not provided'}`,
      `Business: ${customisation.businessName.trim() || 'Not provided'}`,
      `Phone: ${customisation.phone.trim() || 'Not provided'}`,
      `Email: ${customisation.email.trim() || 'Not provided'}`,
      `City: ${customisation.city.trim().replace(/\n/g, ' ') || 'Not provided'}`,
      `Links to Encode: ${customisation.links.trim() || 'Not provided'}`,
      `Logo: ${logoNote}`,
      '',
      'Card Design Spec:',
      ...designSection,
    ].join('\n');
  }, [cart, customisation, subtotal]);

  const submitViaWhatsApp = useCallback(() => {
    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      buildOrderSummary()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your order summary', 'success');
  }, [buildOrderSummary, showToast]);

  const submitViaEmail = useCallback(() => {
    const subject = encodeURIComponent(`New Smart NFC Order — ${BRAND.name}`);
    const body = encodeURIComponent(buildOrderSummary());
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    showToast(`Order draft prepared for ${BRAND.email}`, 'success');
  }, [buildOrderSummary, showToast]);

  const submitOrderBoth = useCallback(() => {
    const summary = buildOrderSummary();
    const waUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
      summary
    )}`;
    const subject = encodeURIComponent(`New Smart NFC Order — ${BRAND.name}`);
    const body = encodeURIComponent(summary);
    const mailtoUrl = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
    window.setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 150);
    showToast(
      `Opening WhatsApp (+${BRAND.whatsappNumber}) & Email (${BRAND.email})`,
      'success'
    );
    return { waUrl, mailtoUrl };
  }, [buildOrderSummary, showToast]);

  const copyOrderSummary = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(buildOrderSummary());
      showToast('Order summary copied to clipboard', 'success');
    } catch {
      showToast('Could not copy automatically — please use WhatsApp or Email');
    }
  }, [buildOrderSummary, showToast]);

  const value: StoreContextValue = {
    route,
    navigate,
    activeCollection,
    setActiveCollection,
    cart,
    totalItems,
    subtotal,
    isDrawerOpen,
    openDrawer,
    closeDrawer,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    customisation,
    updateCustomisation,
    updateElementTransform,
    resetSideLayout,
    resetAllLayout,
    enquiryPreset,
    requestBulkQuote,
    buildOrderSummary,
    submitViaWhatsApp,
    submitViaEmail,
    submitOrderBoth,
    copyOrderSummary,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
