import {
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignStartHorizontal,
  AlignStartVertical,
  Eye,
  EyeOff,
  FileImage,
  Move,
  Nfc,
  RotateCcw,
  RotateCw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  BACK_ELEMENTS,
  CARD_FINISHES,
  CARD_FONTS,
  CARD_TEMPLATES,
  FRONT_CENTER_STYLES,
  FRONT_ELEMENTS,
  LEFT_ANCHORED_ELEMENTS,
  getFinishOption,
  getFontOption,
} from '../data/cardDesign';
import { useStore } from '../context/StoreContext';
import type {
  CardElementId,
  CardFontStyle,
  CardSide,
  CardTemplate,
  CustomisationDetails,
  ElementTransform,
  CardFinish,
} from '../types/store';

/** Always derives the two-letter monogram from the Full Name (first two words). */
export function getInitialsFromFullName(fullName: string): string {
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return 'AM';
}

function QrMatrix({
  size = 84,
  variant = 'black',
}: {
  size?: number;
  variant?: 'black' | 'white';
}) {
  const N = 21;
  const fg = variant === 'white' ? '#FFFFFF' : '#0B0B0D';
  const bg = variant === 'white' ? '#0B0B0D' : '#FFFFFF';
  const cells: JSX.Element[] = [];
  const inFinder = (r: number, c: number) =>
    (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8);

  const drawFinder = (r0: number, c0: number, key: string) => (
    <g key={key}>
      <rect x={c0} y={r0} width={7} height={7} fill={fg} />
      <rect x={c0 + 1} y={r0 + 1} width={5} height={5} fill={bg} />
      <rect x={c0 + 2} y={r0 + 2} width={3} height={3} fill={fg} />
    </g>
  );

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (inFinder(r, c)) continue;
      // Timing patterns + deterministic luxury data density
      const isTiming = (r === 6 && c % 2 === 0) || (c === 6 && r % 2 === 0);
      const hash = ((r * 37 + c * 17 + r * c * 13 + 7) % 11) < 5;
      if (isTiming || hash) {
        cells.push(
          <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill={fg} />
        );
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${N} ${N}`}
      shapeRendering="crispEdges"
      aria-label={`QR code preview (${variant})`}
      className="block"
    >
      <rect x={0} y={0} width={N} height={N} fill={bg} />
      {drawFinder(0, 0, 'tl')}
      {drawFinder(0, N - 7, 'tr')}
      {drawFinder(N - 7, 0, 'bl')}
      {cells}
    </svg>
  );
}

function TemplateBackdrop({
  template,
  inkColor,
  side,
}: {
  template: CardTemplate;
  inkColor: string;
  side: CardSide;
}) {
  if (template === 'signature') {
  return (
      <svg
        aria-hidden="true"
        viewBox="0 0 400 252"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {/* Double parallel diagonal accent lines — top-left corner */}
        <line x1="0" y1="62" x2="62" y2="0" stroke={inkColor} strokeWidth="1.4" opacity="0.88" />
        <line x1="0" y1="74" x2="74" y2="0" stroke={inkColor} strokeWidth="1.4" opacity="0.88" />

        {/* Double parallel diagonal accent lines — bottom-right corner */}
        <line x1="326" y1="252" x2="400" y2="178" stroke={inkColor} strokeWidth="1.4" opacity="0.88" />
        <line x1="338" y1="252" x2="400" y2="190" stroke={inkColor} strokeWidth="1.4" opacity="0.88" />

        {/* Vertical divider line separating details column from QR column on Back */}
        {side === 'back' && (
          <line
            x1="242"
            y1="44"
            x2="242"
            y2="208"
            stroke={inkColor}
            strokeWidth="1.15"
            opacity="0.72"
          />
        )}
      </svg>
    );
  }

  if (template === 'geometric') {
  return (
      <svg
        aria-hidden="true"
        viewBox="0 0 400 252"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.22]"
        preserveAspectRatio="none"
      >
        <line x1="250" y1="0" x2="400" y2="110" stroke={inkColor} strokeWidth="0.9" />
        <line x1="300" y1="0" x2="400" y2="165" stroke={inkColor} strokeWidth="0.9" />
        <line x1="190" y1="0" x2="360" y2="252" stroke={inkColor} strokeWidth="0.6" />
        <line x1="0" y1="150" x2="170" y2="252" stroke={inkColor} strokeWidth="0.8" />
        <line x1="0" y1="205" x2="115" y2="252" stroke={inkColor} strokeWidth="0.6" />
        <line x1="320" y1="0" x2="215" y2="130" stroke={inkColor} strokeWidth="0.5" />
      </svg>
    );
  }

  if (template === 'framed') {
  return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-lg opacity-35"
        style={{ border: `1px solid ${inkColor}` }}
      />
    );
  }

  if (template === 'split') {
  return (
      <>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[10%] opacity-20"
          style={{ backgroundColor: inkColor }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-[13%] w-px opacity-30"
          style={{ backgroundColor: inkColor }}
        />
      </>
    );
  }

  if (template === 'wave') {
  return (
      <svg
        aria-hidden="true"
        viewBox="0 0 400 252"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
      >
        <circle cx="360" cy="40" r="55" fill="none" stroke={inkColor} strokeWidth="1" />
        <circle cx="360" cy="40" r="95" fill="none" stroke={inkColor} strokeWidth="0.8" />
        <circle cx="360" cy="40" r="140" fill="none" stroke={inkColor} strokeWidth="0.6" />
        <circle cx="360" cy="40" r="190" fill="none" stroke={inkColor} strokeWidth="0.4" />
      </svg>
    );
  }

  return null;
}

function CardCanvasContent({
  side,
  customisation,
  interactive,
  selectedId,
  onElementPointerDown,
  snapX,
  snapY,
}: {
  side: CardSide;
  customisation: CustomisationDetails;
  interactive: boolean;
  selectedId: CardElementId | null;
  onElementPointerDown?: (id: CardElementId, e: ReactPointerEvent) => void;
  snapX?: boolean;
  snapY?: boolean;
}) {
  const finish = getFinishOption(customisation.previewFinish);
  const effectiveTemplate =
    side === 'back' && customisation.backCardTemplate
      ? customisation.backCardTemplate
      : customisation.cardTemplate;
  const effectiveFontId =
    side === 'back' && customisation.backFontStyle
      ? customisation.backFontStyle
      : customisation.fontStyle;
  const effectiveAccent =
    side === 'back' && customisation.backAccentOverride !== null
      ? customisation.backAccentOverride
      : customisation.accentOverride;

  const font = getFontOption(effectiveFontId);
  const monogramFontOpt = customisation.monogramFont
    ? getFontOption(customisation.monogramFont)
    : font;
  const primaryColor = effectiveAccent || finish.textColor;
  const subColor = effectiveAccent
    ? `${effectiveAccent}CC`
    : finish.subTextColor;

  const displayName = customisation.fullName.trim() || 'Ajay Mishra';
  const displayRole = customisation.role.trim();
  const displayBiz = customisation.businessName.trim() || 'QuickTap Studio';
  const displayPhone = customisation.phone.trim() || '+91 6394254064';
  const displayEmail = customisation.email.trim() || 'am618035@gmail.com';
  const displayAddressLines = (
    customisation.city.trim() || 'Soyepur Pandeypur,\nVaranasi 221002'
  )
    .split(/\n|,/)
    .map((s) => s.trim())
    .filter(Boolean);
  const autoInitials = getInitialsFromFullName(displayName);
  const displayMonogram =
    customisation.monogramText.trim().slice(0, 4).toUpperCase() || autoInitials;

  const fontStyleObj = {
    fontFamily: font.family,
    fontStyle: font.italic ? ('italic' as const) : ('normal' as const),
    fontWeight: font.weight ?? 600,
  };

  const monogramFontStyleObj = {
    fontFamily: monogramFontOpt.family,
    fontStyle: monogramFontOpt.italic ? ('italic' as const) : ('normal' as const),
    fontWeight: monogramFontOpt.weight ?? 600,
  };

  // Upload own design mode
  if (customisation.designMode === 'upload') {
    const artworkUrl =
      side === 'front'
        ? customisation.customFrontDataUrl
        : customisation.customBackDataUrl;
    const artworkName =
      side === 'front'
        ? customisation.customFrontName
        : customisation.customBackName;

  return (
      <div
        className={`relative w-full aspect-[1.586/1] rounded-xl border ${finish.borderClass} ${finish.surfaceClass} shadow-2xl overflow-hidden select-none`}
      >
        {artworkUrl ? (
          <img
            src={artworkUrl}
            alt={`Custom ${side} card artwork`}
            className={`w-full h-full ${
              customisation.customDesignFit === 'contain'
                ? 'object-contain p-2'
                : 'object-cover'
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 text-center">
            <FileImage
              className="w-8 h-8 opacity-60"
              style={{ color: primaryColor }}
              aria-hidden="true"
            />
            <p
              className="font-title text-sm font-semibold"
              style={{ color: primaryColor }}
            >
              {artworkName
                ? `${artworkName} selected`
                : `Upload ${side === 'front' ? 'Front' : 'Back'} Design`}
            </p>
            <p
              className="font-body text-xs max-w-[240px]"
              style={{ color: subColor }}
            >
              {artworkName
                ? 'PDF/vector file attached — we will send a digital proof before printing.'
                : 'Supports PNG, JPG, SVG, or PDF (CR80 ratio 85.6 × 54 mm).'}
            </p>
          </div>
        )}
      </div>
    );
  }

  const wrapElement = (
    id: CardElementId,
    transform: ElementTransform,
    children: React.ReactNode
  ) => {
    if (!transform.visible) return null;
    const isSelected = interactive && selectedId === id;
    const isLeftAnchored = LEFT_ANCHORED_ELEMENTS.has(id);

  return (
      <div
        key={id}
        onPointerDown={
          interactive && onElementPointerDown
            ? (e) => onElementPointerDown(id, e)
            : undefined
        }
        style={{
          left: `${transform.x}%`,
          top: `${transform.y}%`,
          transform: `${isLeftAnchored ? 'translate(0%, -50%)' : 'translate(-50%, -50%)'} scale(${transform.scale})`,
          transformOrigin: isLeftAnchored ? 'left center' : 'center center',
          touchAction: interactive ? 'none' : undefined,
        }}
        className={`absolute transition-shadow ${
          interactive
            ? 'cursor-grab active:cursor-grabbing rounded-md px-1 py-0.5'
            : 'pointer-events-none'
        } ${
          isSelected
            ? 'ring-1 ring-dashed ring-primary bg-black/15 shadow-sm z-20'
            : interactive
            ? 'hover:ring-1 hover:ring-white/30 z-10'
            : 'z-10'
        }`}
      >
        {children}
      </div>
    );
  };

  const isDarkFoil =
    finish.id === 'black-metal' &&
    (!effectiveAccent || effectiveAccent === '#D4AF37' || effectiveAccent === '#D4B26A');

  const centerRoleText = displayRole || 'FOUNDER & PARTNER';
  const monogramLetters = displayMonogram.slice(0, 2);

  return (
    <div
      className={`relative w-full aspect-[1.586/1] rounded-xl border ${finish.borderClass} ${finish.surfaceClass} shadow-2xl overflow-hidden select-none`}
    >
      <TemplateBackdrop
        template={effectiveTemplate}
        inkColor={primaryColor}
        side={side}
      />

      {/* Permanent fixed QuickTap brand mark: upper-left on Front, lower-left on Back (matching reference) */}
      <div
        aria-label="QuickTap permanent brand mark"
        className={`pointer-events-none absolute left-[6%] z-10 select-none ${
          side === 'front' ? 'top-[11%]' : 'bottom-[10%]'
        }`}
      >
        <span
          className={
            side === 'front'
              ? 'font-title text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase opacity-90'
              : 'font-title text-[15px] sm:text-[16px] font-bold tracking-tight opacity-95'
          }
          style={{ color: primaryColor }}
        >
          {side === 'front' ? 'QUICKTAP' : 'QuickTap'}
        </span>
      </div>

      {/* Smart snap guidelines while dragging */}
      {interactive && snapX && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-primary/80 z-30"
        />
      )}
      {interactive && snapY && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-primary/80 z-30"
        />
      )}

      {side === 'front' ? (
        <>
          {wrapElement(
            'frontNfc',
            customisation.layout.frontNfc,
            <Nfc
              className="w-5 h-5 sm:w-6 sm:h-6 opacity-90"
              style={{ color: primaryColor }}
              aria-hidden="true"
            />
          )}

          {(customisation.logoDataUrl ||
            customisation.frontCenterStyle !== 'signature') &&
            wrapElement(
              'frontLogo',
              customisation.layout.frontLogo,
              customisation.logoDataUrl ? (
                <img
                  src={customisation.logoDataUrl}
                  alt="Brand logo"
                  draggable={false}
                  className="max-h-14 sm:max-h-16 max-w-[130px] object-contain pointer-events-none"
                />
              ) : customisation.frontCenterStyle === 'crest' &&
                displayMonogram.length === 2 ? (
                <div
                  className="relative inline-flex items-baseline justify-center leading-none whitespace-nowrap select-none"
                  style={{ fontFamily: '"Cinzel", Georgia, serif', fontWeight: 500 }}
                >
                  <span
                    className={`text-[54px] sm:text-[62px] leading-none ${
                      isDarkFoil ? 'text-gold-foil' : ''
                    }`}
                    style={isDarkFoil ? undefined : { color: primaryColor }}
                  >
                    {monogramLetters[0]}
                  </span>
                  <span
                    className={`text-[50px] sm:text-[58px] leading-none -ml-5 translate-y-2.5 ${
                      isDarkFoil ? 'text-gold-foil' : ''
                    }`}
                    style={isDarkFoil ? undefined : { color: primaryColor }}
                  >
                    {monogramLetters[1]}
                  </span>
                </div>
              ) : (
                <span
                  className={`text-4xl sm:text-5xl tracking-tight leading-none whitespace-nowrap ${
                    isDarkFoil ? 'text-gold-foil' : ''
                  }`}
                  style={
                    isDarkFoil
                      ? monogramFontStyleObj
                      : { color: primaryColor, ...monogramFontStyleObj }
                  }
                >
                  {displayMonogram}
                </span>
              )
            )}

          {wrapElement(
            'frontName',
            customisation.layout.frontName,
            customisation.frontCenterStyle === 'crest' ? (
              <div className="whitespace-nowrap flex flex-col items-center text-center leading-none">
                <p
                  className={`text-[15px] sm:text-[18px] tracking-[0.26em] uppercase ${
                    isDarkFoil ? 'text-gold-foil' : ''
                  }`}
                  style={
                    isDarkFoil
                      ? { ...fontStyleObj, fontFamily: font.family }
                      : { color: primaryColor, ...fontStyleObj }
                  }
                >
                  {displayName}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-2.5 mb-2 h-px w-14 opacity-75"
                  style={{ backgroundColor: primaryColor }}
                />
                <p
                  className="font-body text-[8.5px] sm:text-[9.5px] tracking-[0.28em] uppercase opacity-90"
                  style={{ color: subColor }}
                >
                  {centerRoleText}
                </p>
              </div>
            ) : customisation.frontCenterStyle === 'signature' ? (
              <div className="whitespace-nowrap flex flex-col items-center text-center leading-none -mt-6">
                <p
                  className={`text-[44px] sm:text-[52px] leading-[1.05] ${
                    isDarkFoil ? 'text-gold-foil' : ''
                  }`}
                  style={{
                    fontFamily: '"Alex Brush", cursive',
                    fontWeight: 400,
                    ...(isDarkFoil ? {} : { color: primaryColor }),
                  }}
                >
                  {displayName}
                </p>
                <div className="mt-1.5 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-px w-6 opacity-70"
                    style={{ backgroundColor: primaryColor }}
                  />
                  <span
                    className="font-body text-[8.5px] sm:text-[9.5px] tracking-[0.28em] uppercase opacity-90"
                    style={{ color: subColor }}
                  >
                    {centerRoleText}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-6 opacity-70"
                    style={{ backgroundColor: primaryColor }}
                  />
                </div>
              </div>
            ) : (
              <div className="whitespace-nowrap flex flex-col items-center text-center leading-tight">
                <p
                  className="text-[14px] sm:text-[16px]"
                  style={{ color: primaryColor, ...fontStyleObj }}
                >
                  {displayName}
                </p>
                {displayRole && (
                  <p
                    className="font-mono text-[9px] sm:text-[10px] tracking-[0.12em] uppercase opacity-90 mt-0.5"
                    style={{ color: subColor }}
                  >
                    {displayRole}
                  </p>
                )}
              </div>
            )
          )}

          {wrapElement(
            'frontBusiness',
            customisation.layout.frontBusiness,
            <p
              className="whitespace-nowrap text-[10px] sm:text-[11px] tracking-[0.22em] uppercase opacity-90 text-center"
              style={{ color: subColor, ...fontStyleObj }}
            >
              {displayBiz}
            </p>
          )}
        </>
      ) : (
        <>
          {wrapElement(
            'backNfc',
            customisation.layout.backNfc,
            <Nfc
              className="w-5 h-5 sm:w-6 sm:h-6 opacity-90"
              style={{ color: primaryColor }}
              aria-hidden="true"
            />
          )}

          {wrapElement(
            'backLogo',
            customisation.layout.backLogo,
            customisation.logoDataUrl ? (
              <img
                src={customisation.logoDataUrl}
                alt="Brand logo"
                draggable={false}
                className="max-h-14 sm:max-h-16 max-w-[130px] object-contain pointer-events-none"
              />
            ) : (
              <span
                className="text-4xl sm:text-5xl tracking-tight leading-none whitespace-nowrap"
                style={{ color: primaryColor, ...monogramFontStyleObj }}
              >
                {displayMonogram}
              </span>
            )
          )}

          {wrapElement(
            'backName',
            customisation.layout.backName,
            <div className="whitespace-nowrap leading-tight text-left min-w-[195px]">
              <p
                className="text-[19px] sm:text-[21px] font-bold tracking-[0.03em] uppercase leading-none"
                style={{ color: primaryColor, ...fontStyleObj }}
              >
                {displayName}
              </p>
              {displayRole && (
                <p
                  className="font-mono text-[9px] sm:text-[10px] tracking-[0.08em] uppercase opacity-90 mt-1"
                  style={{ color: subColor }}
                >
                  {displayRole}
                </p>
              )}
              <div
                aria-hidden="true"
                className="mt-2.5 h-px w-full opacity-70"
                style={{ backgroundColor: primaryColor }}
              />
            </div>
          )}

          {wrapElement(
            'backBusiness',
            customisation.layout.backBusiness,
            <p
              className="whitespace-nowrap text-[10px] sm:text-[11px] tracking-[0.18em] uppercase opacity-95 text-left"
              style={{ color: subColor, ...fontStyleObj }}
            >
              {displayBiz}
            </p>
          )}

          {wrapElement(
            'backContact',
            customisation.layout.backContact,
            <div
              className="flex flex-col gap-1 text-[11px] sm:text-[12px] leading-snug whitespace-nowrap text-left font-medium"
              style={{ color: subColor, fontFamily: font.family }}
            >
              <span>{displayPhone}</span>
              <span>{displayEmail}</span>
              {displayAddressLines.slice(0, 2).map((line, i) => (
                <span key={i}>
                  {line}
                  {i === 0 && displayAddressLines.length > 1 ? ',' : ''}
                </span>
              ))}
            </div>
          )}

          {wrapElement(
            'backQr',
            customisation.layout.backQr,
            <div className="flex flex-col items-center gap-2">
              <div
                className={`p-1.5 shadow-md ${
                  customisation.qrStyle === 'white'
                    ? 'bg-[#0B0B0D] border border-white/25'
                    : 'bg-white'
                }`}
              >
                <QrMatrix size={84} variant={customisation.qrStyle} />
              </div>
              <span
                className="font-title text-[8.5px] sm:text-[9px] font-bold tracking-[0.12em] uppercase whitespace-nowrap"
                style={{ color: primaryColor }}
              >
                SCAN TO SAVE
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/** Compact live preview used inside the Cart Drawer — scaled faithfully from canonical 440px width */
export function MiniCardPreview({
  side = 'front',
  finishOverride,
}: {
  side?: CardSide;
  finishOverride?: CardFinish;
}) {
  const { customisation } = useStore();
  const effectiveCustomisation = finishOverride
    ? { ...customisation, previewFinish: finishOverride, accentColor: '' }
    : customisation;
  const CANONICAL_W = 440;
  const CANONICAL_H = Math.round(CANONICAL_W / 1.586);
  const DISPLAY_W = 286;
  const scale = DISPLAY_W / CANONICAL_W;
  const DISPLAY_H = Math.round(CANONICAL_H * scale);

  return (
    <div
      className="relative mx-auto overflow-hidden rounded-lg pointer-events-none"
      style={{ width: DISPLAY_W, height: DISPLAY_H }}
    >
      <div
        style={{
          width: CANONICAL_W,
          height: CANONICAL_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        <CardCanvasContent
          side={side}
          customisation={effectiveCustomisation}
          interactive={false}
          selectedId={null}
        />
      </div>
    </div>
  );
}

/** Full interactive Card Design Studio (Font, Template, Positioning, Upload Own Design) */
export function CardPreview() {
  const {
    customisation,
    updateCustomisation,
    updateElementTransform,
    resetSideLayout,
    resetAllLayout,
  } = useStore();

  const [side, setSide] = useState<CardSide>('front');
  const [selectedId, setSelectedId] = useState<CardElementId>('frontLogo');
  const [snapX, setSnapX] = useState(false);
  const [snapY, setSnapY] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    id: CardElementId;
    pointerId: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const elementsForSide = side === 'front' ? FRONT_ELEMENTS : BACK_ELEMENTS;
  const activeElementId: CardElementId = elementsForSide.some(
    (e) => e.id === selectedId
  )
    ? selectedId
    : elementsForSide[0].id;
  const activeTransform = customisation.layout[activeElementId];

  const handleSideSwitch = (nextSide: CardSide) => {
    setSide(nextSide);
    setSelectedId(nextSide === 'front' ? 'frontLogo' : 'backLogo');
  };

  const handleElementPointerDown = (
    id: CardElementId,
    e: ReactPointerEvent
  ) => {
    e.stopPropagation();
    const container = canvasRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const cur = customisation.layout[id];
    const elCenterPxX = rect.left + (cur.x / 100) * rect.width;
    const elCenterPxY = rect.top + (cur.y / 100) * rect.height;

    dragRef.current = {
      id,
      pointerId: e.pointerId,
      offsetX: e.clientX - elCenterPxX,
      offsetY: e.clientY - elCenterPxY,
    };
    setSelectedId(id);
    container.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: ReactPointerEvent) => {
    const drag = dragRef.current;
    const container = canvasRef.current;
    if (!drag || !container) return;

    const rect = container.getBoundingClientRect();
    let xPct = ((e.clientX - drag.offsetX - rect.left) / rect.width) * 100;
    let yPct = ((e.clientY - drag.offsetY - rect.top) / rect.height) * 100;

    // Gentle snap guides (left edge 6% for text blocks, center 50% for icons/monogram)
    const isLeftAnchored = LEFT_ANCHORED_ELEMENTS.has(drag.id);
    const nearCenterX = !isLeftAnchored && Math.abs(xPct - 50) < 2.5;
    const nearLeftMargin = isLeftAnchored && Math.abs(xPct - 6) < 2.5;
    const nearCenterY = Math.abs(yPct - 50) < 2.5;
    if (nearCenterX) xPct = 50;
    if (nearLeftMargin) xPct = 6;
    if (nearCenterY) yPct = 50;
    setSnapX(nearCenterX);
    setSnapY(nearCenterY);

    updateElementTransform(drag.id, { x: xPct, y: yPct });
  };

  const handleCanvasPointerUp = () => {
    dragRef.current = null;
    setSnapX(false);
    setSnapY(false);
  };

  const handleCustomDesignUpload =
    (targetSide: CardSide) => (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const nameKey =
        targetSide === 'front' ? 'customFrontName' : 'customBackName';
      const dataKey =
        targetSide === 'front' ? 'customFrontDataUrl' : 'customBackDataUrl';

      updateCustomisation(nameKey, file.name);
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            updateCustomisation(dataKey, reader.result);
          }
        };
        reader.readAsDataURL(file);
      } else {
        updateCustomisation(dataKey, '');
      }
      setSide(targetSide);
    };

  const clearCustomDesign = (targetSide: CardSide) => {
    if (targetSide === 'front') {
      updateCustomisation('customFrontName', '');
      updateCustomisation('customFrontDataUrl', '');
    } else {
      updateCustomisation('customBackName', '');
      updateCustomisation('customBackDataUrl', '');
    }
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Mode Switcher: Design Studio vs Upload Own Design */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div
          role="tablist"
          aria-label="Card design mode"
          className="inline-flex p-1 rounded-full bg-surface border border-outline-variant"
        >
          <button
            type="button"
            role="tab"
            aria-selected={customisation.designMode === 'studio'}
            onClick={() => updateCustomisation('designMode', 'studio')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-label-md transition-colors ${
              customisation.designMode === 'studio'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Design Studio</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={customisation.designMode === 'upload'}
            onClick={() => updateCustomisation('designMode', 'upload')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-label text-label-md transition-colors ${
              customisation.designMode === 'upload'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Upload Your Own Design</span>
          </button>
        </div>

        {/* Front / Back Toggle */}
        <div className="inline-flex items-center gap-1.5">
          <div className="inline-flex p-1 rounded-full bg-surface border border-outline-variant">
            <button
              type="button"
              onClick={() => handleSideSwitch('front')}
              className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                side === 'front'
                  ? 'bg-surface-container text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Front
            </button>
            <button
              type="button"
              onClick={() => handleSideSwitch('back')}
              className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase transition-colors ${
                side === 'back'
                  ? 'bg-surface-container text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Back
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              handleSideSwitch(side === 'front' ? 'back' : 'front')
            }
            aria-label="Flip card side"
            className="w-8 h-8 rounded-full border border-outline-variant bg-surface inline-flex items-center justify-center hover:border-primary transition-colors"
          >
            <RotateCw className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Interactive Card Canvas (sticky so it stays visible while customizing) */}
      <div className="lg:sticky lg:top-20 z-30 bg-surface/95 backdrop-blur-md py-3 rounded-xl perspective-1000 flex flex-col gap-2">
        <div
          ref={canvasRef}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerCancel={handleCanvasPointerUp}
          className="w-full max-w-[440px] mx-auto"
        >
          <CardCanvasContent
            side={side}
            customisation={customisation}
            interactive={customisation.designMode === 'studio'}
            selectedId={activeElementId}
            onElementPointerDown={handleElementPointerDown}
            snapX={snapX}
            snapY={snapY}
          />
        </div>
        {customisation.designMode === 'studio' && (
          <p className="text-center font-mono text-[11px] text-on-surface-variant flex items-center justify-center gap-1.5">
            <Move className="w-3 h-3 text-primary" aria-hidden="true" />
            <span>
              Drag any element directly on the {side} side, or fine-tune below
            </span>
          </p>
        )}
      </div>

      {/* UPLOAD OWN DESIGN CONTROLS */}
      {customisation.designMode === 'upload' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md border-t border-outline-variant pt-gutter-md">
          {(['front', 'back'] as const).map((targetSide) => {
            const fileName =
              targetSide === 'front'
                ? customisation.customFrontName
                : customisation.customBackName;
  return (
              <div
                key={targetSide}
                className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-primary uppercase">
                    {targetSide} Artwork
                  </span>
                  {fileName && (
                    <button
                      type="button"
                      onClick={() => clearCustomDesign(targetSide)}
                      className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant hover:text-error"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                      Remove
                    </button>
                  )}
                </div>
                <label className="cursor-pointer inline-flex items-center gap-2 rounded-md bg-surface-container-low border border-dashed border-outline px-3 py-3 hover:border-primary transition-colors">
                  <Upload
                    className="w-4 h-4 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-body text-body-sm text-on-surface-variant truncate">
                    {fileName || `Choose ${targetSide} file (PNG/SVG/PDF)`}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.svg,.pdf"
                    onChange={handleCustomDesignUpload(targetSide)}
                    className="sr-only"
                  />
                </label>
              </div>
            );
          })}

          <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="font-mono text-[11px] text-on-surface-variant uppercase">
              Artwork Fit
            </span>
            <div className="inline-flex gap-1.5">
              {(['cover', 'contain'] as const).map((fit) => (
                <button
                  key={fit}
                  type="button"
                  onClick={() => updateCustomisation('customDesignFit', fit)}
                  className={`rounded-full px-3.5 py-1 border font-label text-label-md capitalize transition-colors ${
                    customisation.customDesignFit === fit
                      ? 'border-primary bg-primary/15 text-primary'
                      : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {fit === 'cover' ? 'Fill Card (Cover)' : 'Fit Entire Image'}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* DESIGN STUDIO CONTROLS */
        <div className="flex flex-col gap-gutter-md border-t border-outline-variant pt-gutter-md">
          {/* 1. Finish */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] text-on-surface-variant uppercase">
              Card Finish
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CARD_FINISHES.map((f) => {
                const active = customisation.previewFinish === f.id;
  return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => updateCustomisation('previewFinish', f.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border font-label text-label-md transition-colors ${
                      active
                        ? 'border-primary bg-primary/10 text-on-surface'
                        : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${f.swatch}`} />
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1b. Front Centerpiece Style (Interlocking Crest / Signature Script / Classic) */}
          {side === 'front' && (
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                Front Centerpiece Style
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {FRONT_CENTER_STYLES.map((cs) => {
                  const active = customisation.frontCenterStyle === cs.id;
                  return (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() =>
                        updateCustomisation('frontCenterStyle', cs.id)
                      }
                      className={`rounded-md border px-2.5 py-2 text-left transition-colors ${
                        active
                          ? 'border-primary bg-primary/10 text-on-surface'
                          : 'border-outline-variant bg-surface text-on-surface-variant hover:border-outline hover:text-on-surface'
                      }`}
                    >
                      <span className="block font-label text-label-md leading-tight">
                        {cs.label}
                      </span>
                      <span className="block font-body text-[10px] text-on-surface-variant truncate mt-0.5">
                        {cs.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. Card Design Template (Active Side) */}
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                Card Design Style ({side} side)
              </span>
              {side === 'back' &&
                (customisation.backCardTemplate ||
                  customisation.backFontStyle ||
                  customisation.backAccentOverride !== null) && (
                  <button
                    type="button"
                    onClick={() => {
                      updateCustomisation('backCardTemplate', '');
                      updateCustomisation('backFontStyle', '');
                      updateCustomisation('backAccentOverride', null);
                    }}
                    className="font-label text-[11px] text-primary hover:underline"
                  >
                    Match Front Style
                  </button>
                )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {CARD_TEMPLATES.map((tpl) => {
                const activeTemplate =
                  side === 'back' && customisation.backCardTemplate
                    ? customisation.backCardTemplate
                    : customisation.cardTemplate;
                const active = activeTemplate === tpl.id;
  return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() =>
                      side === 'back'
                        ? updateCustomisation('backCardTemplate', tpl.id)
                        : updateCustomisation('cardTemplate', tpl.id)
                    }
                    className={`rounded-md border px-2.5 py-2 text-left transition-colors ${
                      active
                        ? 'border-primary bg-primary/10 text-on-surface'
                        : 'border-outline-variant bg-surface text-on-surface-variant hover:border-outline hover:text-on-surface'
                    }`}
                  >
                    <span className="block font-label text-label-md leading-tight">
                      {tpl.label}
                    </span>
                    <span className="block font-body text-[10px] text-on-surface-variant truncate mt-0.5">
                      {tpl.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Font Style & Ink Color (Active Side) */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                Font Style ({side} side)
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CARD_FONTS.map((f) => {
                  const activeFont =
                    side === 'back' && customisation.backFontStyle
                      ? customisation.backFontStyle
                      : customisation.fontStyle;
                  const active = activeFont === f.id;
  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() =>
                        side === 'back'
                          ? updateCustomisation('backFontStyle', f.id)
                          : updateCustomisation('fontStyle', f.id)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 border transition-colors ${
                        active
                          ? 'border-primary bg-primary/15 text-on-surface'
                          : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span
                        className="text-sm leading-none"
                        style={{
                          fontFamily: f.family,
                          fontStyle: f.italic ? 'italic' : 'normal',
                          fontWeight: f.weight,
                        }}
                      >
                        {f.preview}
                      </span>
                      <span className="font-label text-label-md">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] text-on-surface-variant uppercase">
                Ink / Text Color ({side} side)
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {ACCENT_SWATCHES.map((swatch) => {
                  const activeInk =
                    side === 'back' && customisation.backAccentOverride !== null
                      ? customisation.backAccentOverride
                      : customisation.accentOverride;
                  const active = activeInk === swatch.id;
  return (
                    <button
                      key={swatch.id || 'auto'}
                      type="button"
                      title={swatch.label}
                      aria-label={`Ink color: ${swatch.label}`}
                      onClick={() =>
                        side === 'back'
                          ? updateCustomisation('backAccentOverride', swatch.id)
                          : updateCustomisation('accentOverride', swatch.id)
                      }
                      className={`h-8 px-3 rounded-full border inline-flex items-center gap-1.5 transition-colors ${
                        active
                          ? 'border-primary bg-primary/10 text-on-surface'
                          : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      {swatch.id ? (
                        <>
                          <span
                            className="w-3 h-3 rounded-full border border-white/25"
                            style={{ backgroundColor: swatch.color }}
                          />
                          <span className="font-label text-label-md">
                            {swatch.label}
                          </span>
                        </>
                      ) : (
                        <span className="font-mono text-[10px] uppercase">
                          Auto
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. Precision Element Positioner (Front & Back) */}
          <div className="rounded-lg bg-surface border border-outline-variant p-gutter-md flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-primary uppercase">
                Position Elements ({side} side)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => resetSideLayout(side)}
                  className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset {side}</span>
                </button>
                <span className="text-outline">•</span>
                <button
                  type="button"
                  onClick={resetAllLayout}
                  className="font-label text-[11px] text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Reset all
                </button>
              </div>
            </div>

            {/* Element Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {elementsForSide.map((el) => {
                const tr = customisation.layout[el.id];
                const isSelected = activeElementId === el.id;
  return (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => setSelectedId(el.id)}
                    className={`rounded-full px-3 py-1 border font-label text-label-md inline-flex items-center gap-1.5 transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary/15 text-primary'
                        : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                    } ${!tr.visible ? 'opacity-50 line-through' : ''}`}
                  >
                    <span>{el.label}</span>
                  </button>
                );
              })}
            </div>

            {/* QR Code Color toggle when QR Code is selected on Back */}
            {activeElementId === 'backQr' && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-surface-container-low border border-outline-variant p-3">
                <span className="font-mono text-[10px] text-primary uppercase">
                  QR Code Color
                </span>
                <div className="inline-flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateCustomisation('qrStyle', 'black')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border font-label text-label-md transition-colors ${
                      customisation.qrStyle !== 'white'
                        ? 'border-primary bg-primary/15 text-on-surface'
                        : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-sm bg-[#0B0B0D] ring-1 ring-white/40" />
                    <span>Black</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCustomisation('qrStyle', 'white')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border font-label text-label-md transition-colors ${
                      customisation.qrStyle === 'white'
                        ? 'border-primary bg-primary/15 text-on-surface'
                        : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="w-3 h-3 rounded-sm bg-white border border-black/20" />
                    <span>White</span>
                  </button>
                </div>
              </div>
            )}

            {/* Monogram customizer when Monogram / Logo is selected on either side */}
            {(activeElementId === 'frontLogo' ||
              activeElementId === 'backLogo') &&
              !customisation.logoDataUrl && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm rounded-md bg-surface-container-low border border-outline-variant p-3">
                <label className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] text-primary uppercase">
                    Monogram Letters (Auto from Full Name)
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
                    className="w-full rounded-md bg-surface border border-outline-variant px-3 py-1.5 font-mono text-body-sm text-on-surface uppercase placeholder:normal-case placeholder:text-on-surface-variant/70 focus:border-primary outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] text-primary uppercase">
                    Monogram Font
                  </span>
                  <select
                    value={customisation.monogramFont}
                    onChange={(e) =>
                      updateCustomisation(
                        'monogramFont',
                        e.target.value as CardFontStyle | ''
                      )
                    }
                    className="w-full rounded-md bg-surface border border-outline-variant px-3 py-1.5 font-body text-body-sm text-on-surface focus:border-primary outline-none"
                  >
                    <option value="">Same as card font</option>
                    {CARD_FONTS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            )}

            {/* Selected Element Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-1">
              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-on-surface-variant">Horizontal (X)</span>
                  <span className="text-on-surface tabular-nums">
                    {activeTransform.x}%
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={92}
                  value={activeTransform.x}
                  onChange={(e) =>
                    updateElementTransform(activeElementId, {
                      x: Number(e.target.value),
                    })
                  }
                  className="accent-[#D4AF37] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-on-surface-variant">Vertical (Y)</span>
                  <span className="text-on-surface tabular-nums">
                    {activeTransform.y}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={activeTransform.y}
                  onChange={(e) =>
                    updateElementTransform(activeElementId, {
                      y: Number(e.target.value),
                    })
                  }
                  className="accent-[#D4AF37] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-on-surface-variant">Size (Scale)</span>
                  <span className="text-on-surface tabular-nums">
                    {Math.round(activeTransform.scale * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={150}
                  step={5}
                  value={Math.round(activeTransform.scale * 100)}
                  onChange={(e) =>
                    updateElementTransform(activeElementId, {
                      scale: Number(e.target.value) / 100,
                    })
                  }
                  className="accent-[#D4AF37] cursor-pointer"
                />
              </label>
            </div>

            {/* Quick Align + Show/Hide */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-outline-variant">
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  title="Align Left"
                  onClick={() =>
                    updateElementTransform(activeElementId, {
                      x: LEFT_ANCHORED_ELEMENTS.has(activeElementId) ? 6 : 18,
                    })
                  }
                  className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low inline-flex items-center justify-center hover:border-primary text-on-surface-variant hover:text-on-surface"
                >
                  <AlignStartHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Align Center Horizontal"
                  onClick={() =>
                    updateElementTransform(activeElementId, {
                      x: LEFT_ANCHORED_ELEMENTS.has(activeElementId) ? 35 : 50,
                    })
                  }
                  className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low inline-flex items-center justify-center hover:border-primary text-on-surface-variant hover:text-on-surface"
                >
                  <AlignCenterHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Align Right"
                  onClick={() =>
                    updateElementTransform(activeElementId, {
                      x: LEFT_ANCHORED_ELEMENTS.has(activeElementId) ? 62 : 82,
                    })
                  }
                  className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low inline-flex items-center justify-center hover:border-primary text-on-surface-variant hover:text-on-surface"
                >
                  <AlignEndHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <span className="w-px h-5 bg-outline-variant mx-1" />
                <button
                  type="button"
                  title="Align Top"
                  onClick={() =>
                    updateElementTransform(activeElementId, { y: 18 })
                  }
                  className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low inline-flex items-center justify-center hover:border-primary text-on-surface-variant hover:text-on-surface"
                >
                  <AlignStartVertical className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Align Middle Vertical"
                  onClick={() =>
                    updateElementTransform(activeElementId, { y: 50 })
                  }
                  className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low inline-flex items-center justify-center hover:border-primary text-on-surface-variant hover:text-on-surface"
                >
                  <AlignCenterVertical className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  title="Align Bottom"
                  onClick={() =>
                    updateElementTransform(activeElementId, { y: 82 })
                  }
                  className="w-8 h-8 rounded-md border border-outline-variant bg-surface-container-low inline-flex items-center justify-center hover:border-primary text-on-surface-variant hover:text-on-surface"
                >
                  <AlignEndVertical className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  updateElementTransform(activeElementId, {
                    visible: !activeTransform.visible,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3 py-1.5 font-label text-label-md text-on-surface hover:border-primary transition-colors"
              >
                {activeTransform.visible ? (
                  <>
                    <Eye className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>Visible</span>
                  </>
                ) : (
                  <>
                    <EyeOff
                      className="w-3.5 h-3.5 text-on-surface-variant"
                      aria-hidden="true"
                    />
                    <span>Hidden</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
