export function getWpCssAndJs(): Record<string, string> {
  return {
    "assets/css/arka-demos.css": `/* Arka Pro v3.0 — Complete 1:1 Multi-Demo Design System for Elementor & WooCommerce */

.arka-w { width: 100%; font-family: "Vazirmatn", Tahoma, sans-serif; direction: rtl; text-align: right; }
.arka-container { max-width: 1360px; margin: 0 auto; padding-left: 20px; padding-right: 20px; }
.arka-w *, .arka-w *::before, .arka-w *::after { box-sizing: border-box; }
.arka-w a { text-decoration: none; color: inherit; }
.arka-w button { font-family: inherit; cursor: pointer; }
.arka-w input, .arka-w select, .arka-w textarea { font-family: inherit; }

/* Typography Helpers */
.font-beauty-display { font-family: "Lalezar", "Vazirmatn", sans-serif !important; font-weight: 400 !important; }
.font-gold-display { font-family: "Amiri", "Markazi Text", serif !important; }
.font-gold-title { font-family: "Markazi Text", "Amiri", serif !important; }
.font-classic-display { font-family: "Amiri", "Markazi Text", serif !important; }
.font-latin-serif { font-family: "Cormorant Garamond", Georgia, serif !important; }
.font-mono-tech { font-family: "JetBrains Mono", monospace !important; direction: ltr; display: inline-block; }

/* Scoped Demo Root Backgrounds & Palettes */
.arka-demo-beauty { --a-bg:#F4EBDD; --a-ink:#1A0F14; --a-accent:#E8546B; --a-sec:#F6A87C; --a-sage:#8A9A6B; background-color:#F4EBDD; color:#1A0F14; }
.arka-demo-gold { --a-bg:#081C26; --a-ink:#F5EFE2; --a-accent:#C9A24B; --a-gold:#E7CF8E; --a-sec:#2BA8A0; --a-crimson:#3D0C16; background-color:#081C26; color:#F5EFE2; }
.arka-demo-pharmacy { --a-bg:#F7FAF9; --a-ink:#0A352C; --a-accent:#0F6E5B; --a-sec:#E6F3EF; background-color:#F7FAF9; color:#0A352C; }
.arka-demo-digital { --a-bg:#F5F7FA; --a-ink:#0F172A; --a-accent:#1653E0; --a-sec:#0C1F4A; background-color:#F5F7FA; color:#0F172A; }
.arka-demo-cafe { --a-bg:#FAF7F2; --a-ink:#3E271E; --a-accent:#243A2E; --a-sec:#EDE6D9; background-color:#FAF7F2; color:#3E271E; }
.arka-demo-cosmetics { --a-bg:#F8F7F8; --a-ink:#171416; --a-accent:#9F1239; --a-sec:#EFE8E3; background-color:#F8F7F8; color:#171416; }

/* Signature Effects & Ornaments */
.gold-foil-text {
  background: linear-gradient(115deg, #C9A24B 15%, #F5EFE2 48%, #DFC073 72%, #C9A24B 95%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent !important;
}
.beauty-arch { border-top-left-radius: 9999px; border-top-right-radius: 9999px; overflow: hidden; }
.gold-arch-portal { border-top-left-radius: 150px; border-top-right-radius: 150px; overflow: hidden; }
.arka-girih-bg {
  position: absolute; inset: 0; pointer-events: none; opacity: 0.05;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23C9A24B' stroke-width='0.9'%3E%3Cpolygon points='40,4 50,30 76,40 50,50 40,76 30,50 4,40 30,30'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 80px 80px;
}
.arka-eslimi-div { display: flex; align-items: center; gap: 16px; padding: 14px 0; }
.arka-eslimi-line { height: 1px; flex: 1; background: linear-gradient(to left, rgba(201,162,75,0.45), transparent); }
.arka-eslimi-line.rev { background: linear-gradient(to right, rgba(201,162,75,0.45), transparent); }

@keyframes arkaSpinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes arkaMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(50%); } }
.arka-spin-slow { animation: arkaSpinSlow 14s linear infinite; }

/* Buttons */
.arka-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  font-weight: 700; border: 1px solid transparent;
  transition: transform 0.16s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  white-space: nowrap;
}
.arka-btn:active { transform: scale(0.98); }

/* ==================== 6 EXACT HEADERS ==================== */
.arka-hd-sticky { position: sticky; top: 0; z-index: 60; }
.arka-hd-topbar { padding: 8px 16px; font-size: 12px; font-weight: 700; }
.arka-hd-row { max-width: 1360px; margin: 0 auto; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.arka-hd-search { flex: 1; max-width: 480px; display: flex; align-items: center; padding: 4px; border: 1px solid #e4e4e7; border-radius: 12px; background: #F4F3F5; }
.arka-hd-search input { flex: 1; border: 0; background: transparent; padding: 6px 12px; font-size: 12px; outline: none; min-width: 0; }
.arka-hd-search button { border: 0; border-radius: 8px; padding: 7px 16px; font-size: 12px; font-weight: 700; color: #fff; }
.arka-hd-subnav { border-top: 1px solid rgba(0,0,0,0.06); }
.arka-hd-navlist { max-width: 1360px; margin: 0 auto; padding: 0 20px; height: 42px; display: flex; align-items: center; gap: 22px; overflow-x: auto; list-style: none; scrollbar-width: none; }
.arka-hd-navlist a { font-size: 12px; font-weight: 700; white-space: nowrap; opacity: 0.85; }
.arka-hd-navlist a:hover { opacity: 1; }

/* Beauty Floating Pill Header */
.arka-hd-beauty-wrap { position: sticky; top: 12px; z-index: 60; padding: 10px 20px; }
.arka-hd-beauty-pill {
  max-width: 1320px; margin: 0 auto; border-radius: 9999px;
  border: 1px solid rgba(26,15,20,0.16); background: rgba(244,235,221,0.92);
  backdrop-filter: blur(10px); padding: 11px 22px;
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
}

/* Cafe Centered 3-Col Header */
.arka-hd-cafe { background: rgba(250,247,242,0.96); border-bottom: 2px solid #3E271E; }
.arka-hd-cafe-grid { max-width: 1360px; margin: 0 auto; padding: 0 20px; height: 64px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; }

/* ==================== 6 EXACT HEROES ==================== */
/* 1 & 2: Cosmetics / Digital Rounded Carousel */
.arka-hero-carousel { border-radius: 18px; overflow: hidden; position: relative; }
.arka-hero-slide { display: none; grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: center; min-height: 330px; }
.arka-hero-slide.active { display: grid; }
.arka-hero-copy { grid-column: span 6 / span 6; padding: 44px; display: flex; flex-direction: column; gap: 14px; align-items: flex-start; }
.arka-hero-img { grid-column: span 6 / span 6; height: 340px; }
.arka-hero-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.arka-carousel-dots { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); display: flex; gap: 6px; padding: 5px 10px; border-radius: 999px; background: rgba(255,255,255,0.75); backdrop-filter: blur(6px); z-index: 10; }
.arka-dot-btn { width: 8px; height: 8px; border-radius: 999px; border: 0; padding: 0; background: #9ca3af; transition: width 0.25s ease, background 0.25s ease; }
.arka-dot-btn.active { width: 22px; background: #9F1239; }

/* 3: Beauty Pop Atelier Hero & Tilted Marquee */
.arka-beauty-hero-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 36px; align-items: center; padding: 28px 0 42px; }
.arka-beauty-h1 { font-size: clamp(46px, 6.8vw, 106px); line-height: 0.92; margin: 0; color: #1A0F14; }
.arka-beauty-arch-wrap { position: relative; max-width: 420px; margin: 0 auto; }
.arka-beauty-arch-frame { aspect-ratio: 3/4; border: 3px solid #1A0F14; box-shadow: 0 24px 48px rgba(26,15,20,0.22); background: rgba(246,168,124,0.2); }
.arka-beauty-arch-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
.arka-beauty-sticker { position: absolute; right: -16px; top: 44px; transform: rotate(6deg); background: #8A9A6B; color: #fff; padding: 8px 16px; border-radius: 16px; font-size: 12px; font-weight: 700; border: 1px solid #1A0F14; box-shadow: 0 10px 20px rgba(0,0,0,0.16); z-index: 4; }
.arka-beauty-badge-spin { position: absolute; left: -12px; bottom: -16px; width: 112px; height: 112px; border-radius: 999px; background: #E8546B; color: #fff; border: 2px solid #1A0F14; display: flex; align-items: center; justify-content: center; box-shadow: 0 12px 24px rgba(0,0,0,0.22); z-index: 5; }
.arka-beauty-marquee { transform: rotate(-1deg); background: #1A0F14; color: #F4EBDD; padding: 13px 0; border-top: 2px solid #E8546B; border-bottom: 2px solid #E8546B; overflow: hidden; margin: 16px 0; }
.arka-marquee-track { display: flex; gap: 36px; white-space: nowrap; width: max-content; animation: arkaMarquee 26s linear infinite; }

/* 4: Gold Museum Hero */
.arka-gold-plate { position: relative; padding: 12px; border: 1px solid rgba(201,162,75,0.55); background: #051118; }
.arka-gold-spec-tab { background: transparent; border: 0; border-bottom: 2px solid transparent; padding: 4px 0 8px; font-size: 12px; font-weight: 700; color: rgba(245,239,226,0.58); transition: color 0.2s, border-color 0.2s; }
.arka-gold-spec-tab.active { color: #E7CF8E; border-bottom-color: #E7CF8E; }

/* 5: Pharmacy Clinical Search Box */
.arka-phr-search-box { display: flex; align-items: center; gap: 8px; background: #fff; border-radius: 10px; padding: 6px; border: 1px solid rgba(10,53,44,0.2); position: relative; }
.arka-phr-suggestions { position: absolute; left: 0; right: 0; top: 100%; margin-top: 6px; background: #fff; border: 1px solid rgba(10,53,44,0.16); border-radius: 10px; padding: 6px; box-shadow: 0 12px 28px rgba(0,0,0,0.1); z-index: 30; display: none; }

/* 6: Cafe Broadsheet Unboxed Split */
.arka-cafe-broadsheet { border-bottom: 1px solid rgba(62,39,30,0.25); background: #FAF7F2; color: #3E271E; }
.arka-cafe-split { max-width: 1360px; margin: 0 auto; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: stretch; }
.arka-cafe-left { grid-column: span 6 / span 6; padding: 52px 36px; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; border-left: 1px solid rgba(62,39,30,0.2); }
.arka-cafe-right { grid-column: span 6 / span 6; min-height: 460px; background: #EDE6D9; }
.arka-cafe-right img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* ==================== STORIES ==================== */
.arka-stories-rail { display: flex; gap: 18px; overflow-x: auto; padding: 8px 0; scrollbar-width: none; }
.arka-story-item { display: flex; flex-direction: column; align-items: center; gap: 8px; background: none; border: 0; color: inherit; flex-shrink: 0; }
.arka-story-ring { width: 72px; height: 72px; border-radius: 999px; padding: 3px; border: 2px solid #9F1239; }
.arka-story-ring img { width: 100%; height: 100%; object-fit: cover; border-radius: 999px; display: block; }
.arka-story-modal { position: fixed; inset: 0; z-index: 99999; background: rgba(0,0,0,0.88); display: none; align-items: center; justify-content: center; padding: 16px; }
.arka-story-modal.open { display: flex; }
.arka-story-dialog { width: 100%; max-width: 380px; aspect-ratio: 9/16; border-radius: 22px; overflow: hidden; padding: 22px; color: #fff; display: flex; flex-direction: column; justify-content: space-between; background: #18181b; }

/* ==================== BRAND CIRCLES, TILES, LEDGERS, BANNERS ==================== */
.arka-brand-circles { display: flex; align-items: center; gap: 18px; overflow-x: auto; padding: 6px 0; scrollbar-width: none; }
.arka-brand-circle { display: flex; flex-direction: column; align-items: center; gap: 7px; flex-shrink: 0; background: none; border: 0; color: inherit; }
.arka-brand-badge { width: 64px; height: 64px; border-radius: 999px; border: 2px solid #e4e4e7; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 800; letter-spacing: 0.05em; transition: transform 0.2s, border-color 0.2s; }
.arka-brand-circle.active .arka-brand-badge { border-color: #9F1239; box-shadow: 0 0 0 3px rgba(159,18,57,0.22); }

.arka-cat-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 12px; }
.arka-cat-tile { background: #fff; border: 1px solid #e4e4e7; border-radius: 14px; padding: 10px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; transition: border-color 0.2s; }
.arka-cat-tile:hover { border-color: var(--a-accent, #1653E0); }
.arka-cat-tile img { width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 10px; display: block; }

/* Gold 7-Cell Joined Ledger */
.arka-gold-ledger { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-top: 1px solid rgba(201,162,75,0.28); border-right: 1px solid rgba(201,162,75,0.28); }
.arka-gold-ledger-cell { border-bottom: 1px solid rgba(201,162,75,0.28); border-left: 1px solid rgba(201,162,75,0.28); padding: 18px; min-height: 162px; display: flex; flex-direction: column; justify-content: space-between; background: #06141B; text-align: right; transition: background 0.2s; }
.arka-gold-ledger-cell:hover { background: #0B2330; }
.arka-gold-ledger-cell.active { background: #3D0C16; }

/* ==================== PRODUCT CARDS & SHELVES ==================== */
.arka-shelf-shell { background: #fff; border: 1px solid #e4e4e7; border-radius: 18px; padding: 16px; }
.arka-prod-row { display: flex; align-items: stretch; gap: 14px; overflow-x: auto; padding-bottom: 4px; scrollbar-width: none; }
.arka-promo-endcap { width: 184px; flex-shrink: 0; border-radius: 14px; padding: 20px 16px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
.arka-prod-grid { display: grid; grid-template-columns: repeat(var(--arka-cols, 4), minmax(0, 1fr)); gap: 16px; }

.arka-prod-card { background: #fff; border: 1px solid #e4e4e7; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; position: relative; min-width: 215px; transition: border-color 0.2s, transform 0.2s; }
.arka-prod-card:hover { border-color: var(--a-accent, #9F1239); }
.arka-prod-card.style-gold { background: #06141B; color: #F5EFE2; border: 1px solid rgba(201,162,75,0.32); border-radius: 0; padding: 0; }
.arka-prod-card.style-gold:hover { border-color: #C9A24B; }
.arka-prod-card.style-pharmacy { background: #fff; border: 1px solid rgba(10,53,44,0.14); border-radius: 14px; padding: 0; overflow: hidden; }
.arka-prod-thumb { aspect-ratio: 4/3; border-radius: 10px; overflow: hidden; background: #f4f4f5; margin-bottom: 10px; position: relative; }
.arka-prod-card.style-gold .arka-prod-thumb, .arka-prod-card.style-pharmacy .arka-prod-thumb { border-radius: 0; margin-bottom: 0; }
.arka-prod-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.45s ease; }
.arka-prod-card:hover .arka-prod-thumb img { transform: scale(1.04); }

.arka-swatches { display: flex; align-items: center; gap: 6px; margin-top: 8px; }
.arka-swatch-dot { width: 14px; height: 14px; border-radius: 999px; border: 1px solid rgba(0,0,0,0.2); padding: 0; }
.arka-swatch-dot.active { outline: 2px solid #171416; outline-offset: 1px; }

.arka-laptop-specs { margin-top: 10px; padding-top: 8px; border-top: 1px solid #f1f5f9; font-size: 11px; display: flex; flex-direction: column; gap: 4px; }
.arka-spec-line { display: flex; justify-content: space-between; gap: 8px; }

/* Cafe Horizontal Split Bean Card */
.arka-beans-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.arka-bean-card { background: #fff; border: 1px solid rgba(62,39,30,0.2); display: grid; grid-template-columns: 5fr 7fr; overflow: hidden; }
.arka-bean-photo { background: #EDE6D9; min-height: 220px; }
.arka-bean-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.arka-bean-body { padding: 20px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
.arka-tasting-dots { display: inline-flex; gap: 4px; }
.arka-dot-filled { width: 8px; height: 8px; border-radius: 999px; background: #243A2E; }
.arka-dot-empty { width: 8px; height: 8px; border-radius: 999px; background: rgba(62,39,30,0.16); }

/* ==================== SPECIALIZED SHOWCASE SECTIONS ==================== */
/* Beauty Services Index */
.arka-srv-row { border-bottom: 1px solid rgba(255,255,255,0.14); padding: 22px 0; }
.arka-srv-trigger { width: 100%; background: none; border: 0; color: inherit; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; text-align: right; padding: 0; }
.arka-srv-sublist { margin-top: 18px; display: grid; grid-template-columns: 5fr 7fr; gap: 22px; padding-top: 12px; }

/* Beauty Before/After */
.arka-ba-stage { position: relative; height: 290px; border-radius: 24px; overflow: hidden; border: 1px solid rgba(26,15,20,0.18); user-select: none; }
.arka-ba-after, .arka-ba-before { position: absolute; inset: 0; padding: 22px; display: flex; flex-direction: column; justify-content: space-between; }
.arka-ba-before { clip-path: inset(0 48% 0 0); }
.arka-ba-divider { position: absolute; top: 0; bottom: 0; left: 52%; width: 2px; background: #fff; box-shadow: 0 0 12px rgba(0,0,0,0.35); pointer-events: none; z-index: 4; }
.arka-ba-knob { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 38px; height: 38px; border-radius: 999px; background: #1A0F14; color: #fff; border: 2px solid #fff; display: flex; align-items: center; justify-content: center; font-size: 13px; }
.arka-ba-range { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; z-index: 10; }

/* Dotted Cafe Menu */
.arka-menu-2col { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 36px; }
.arka-menu-row { display: flex; align-items: baseline; gap: 10px; }
.arka-menu-leader { flex: 1; border-bottom: 2px dotted rgba(62,39,30,0.32); }

/* FAQ Accordion */
.arka-faq-item { border: 1px solid rgba(0,0,0,0.14); border-radius: 14px; overflow: hidden; margin-bottom: 10px; background: #fff; }
.arka-faq-btn { width: 100%; padding: 15px 18px; background: none; border: 0; display: flex; align-items: center; justify-content: space-between; font-size: 14px; font-weight: 800; color: inherit; text-align: right; }
.arka-faq-ans { display: none; padding: 0 18px 16px; font-size: 13px; line-height: 1.8; opacity: 0.85; }
.arka-faq-item.open .arka-faq-ans { display: block; }

/* Filter Pills Bar */
.arka-filter-bar { display: flex; flex-wrap: wrap; gap: 8px; }
.arka-filter-btn { padding: 7px 14px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.14); background: #fff; font-size: 12px; font-weight: 700; transition: all 0.2s; }
.arka-filter-btn.sharp { border-radius: 0; background: transparent; border-color: rgba(201,162,75,0.35); color: #F5EFE2; }

/* Responsive Adjustments */
@media (max-width: 1024px) {
  .arka-prod-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  .arka-cat-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .arka-gold-ledger { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .arka-beans-grid, .arka-menu-2col, .arka-srv-sublist { grid-template-columns: 1fr; }
  .arka-hero-copy, .arka-hero-img, .arka-cafe-left, .arka-cafe-right { grid-column: span 12 / span 12; }
  .arka-beauty-hero-grid { grid-template-columns: 1fr; }
  .arka-beauty-hero-grid > div { grid-column: auto !important; }
}
@media (max-width: 640px) {
  .arka-hd-search { display: none; }
  .arka-bean-card { grid-template-columns: 1fr; }
  .arka-prod-card { min-width: 175px; }
  .arka-hero-copy { padding: 24px; }
  .arka-hd-cafe-grid { grid-template-columns: auto 1fr auto; }
}

/* ==================== NATIVE ELEMENTOR CONTAINER & WIDGET HELPERS ==================== */
.arka-inline-w { width: auto !important; }
.arka-card-hover { transition: border-color 0.2s ease, transform 0.2s ease; }
.arka-card-hover:hover { border-color: var(--a-accent, #1653E0) !important; transform: translateY(-2px); }

/* Beauty Native Helpers */
.arka-kicker-tilt { transform: rotate(-2deg); width: auto !important; display: inline-block; }
.arka-beauty-arch-col { position: relative !important; }
.arka-beauty-arch img {
  aspect-ratio: 3 / 4;
  border-top-left-radius: 9999px !important;
  border-top-right-radius: 9999px !important;
  border: 3px solid #1A0F14;
  box-shadow: 0 24px 48px rgba(26,15,20,0.22);
  object-fit: cover;
  width: 100%;
}
.arka-beauty-sticker-widget {
  position: absolute !important;
  right: -12px;
  top: 42px;
  transform: rotate(6deg);
  z-index: 6;
  width: auto !important;
}
.arka-spin-corner {
  position: absolute !important;
  left: -10px;
  bottom: -16px;
  z-index: 7;
  width: auto !important;
}
.arka-tilted-neg { transform: rotate(-0.6deg); }
.arka-tilted-pos { transform: rotate(0.6deg); }
.arka-tilt-card-1 { transform: rotate(-2deg); }
.arka-tilt-card-2 { transform: rotate(2.2deg); }
.arka-tilt-card-3 { transform: rotate(-1.5deg); }
.arka-beauty-circle-monogram {
  width: 60px !important;
  height: 60px !important;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(255,255,255,0.28);
}
.arka-gallery-overlay { position: relative !important; overflow: hidden; }
.arka-gallery-overlay-caption {
  position: absolute !important;
  left: 0; right: 0; bottom: 0;
  z-index: 4;
  background: linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.12), transparent);
}

/* Gold Native Museum Helpers */
.arka-gold-hero-wrap { position: relative; overflow: hidden; }
.arka-gold-hero-wrap::before {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0.055;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cg fill='none' stroke='%23C9A24B' stroke-width='0.9'%3E%3Cpolygon points='40,4 50,30 76,40 50,50 40,76 30,50 4,40 30,30'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 80px 80px;
}
.arka-gold-hero-wrap > * { position: relative; z-index: 2; }
.arka-gold-plate-con {
  position: relative;
  border: 1px solid rgba(201,162,75,0.55);
  background: #051118;
}
.arka-gold-plate-con::before,
.arka-gold-plate-con::after {
  content: "";
  position: absolute;
  top: 8px;
  width: 28px;
  height: 28px;
  border-top: 2px solid #C9A24B;
  pointer-events: none;
  z-index: 4;
}
.arka-gold-plate-con::before { right: 8px; border-right: 2px solid #C9A24B; }
.arka-gold-plate-con::after  { left: 8px;  border-left: 2px solid #C9A24B; }
.arka-gold-arch img {
  aspect-ratio: 3 / 4;
  border-top-left-radius: 150px !important;
  border-top-right-radius: 150px !important;
  border: 2px solid rgba(201,162,75,0.8);
  box-shadow: 0 24px 48px rgba(0,0,0,0.4);
  object-fit: cover;
  width: 100%;
}
.arka-gold-right-border { border-right: 1px solid rgba(201,162,75,0.28); }
.arka-gold-left-border  { border-left:  1px solid rgba(201,162,75,0.28); }
.arka-gold-footer-col   { border-right: 1px solid rgba(201,162,75,0.22); padding-right: 20px; }

/* Cafe Native Border Helpers */
.arka-cafe-border-left { border-left: 1px solid rgba(62,39,30,0.2); }

/* Cosmetics Rounded Footer Top */
.arka-cos-footer-top { border-top-left-radius: 26px; border-top-right-radius: 26px; }

/* Native Elementor Accordion Styling (FAQ Beauty & Pharmacy) */
.arka-faq-native .elementor-accordion-item {
  border: 1px solid rgba(0,0,0,0.14) !important;
  border-radius: 14px;
  overflow: hidden;
  margin-bottom: 10px;
  background: #ffffff;
}
.arka-faq-native .elementor-tab-title {
  padding: 15px 18px !important;
  text-align: right;
  font-weight: 800;
  border-bottom: 0 !important;
}
.arka-faq-native .elementor-tab-content {
  padding: 0 18px 16px !important;
  border-top: 0 !important;
  line-height: 1.85;
}

@media (max-width: 1024px) {
  .arka-cafe-border-left { border-left: 0; border-bottom: 1px solid rgba(62,39,30,0.2); }
  .arka-gold-right-border, .arka-gold-left-border, .arka-gold-footer-col { border-right: 0; border-left: 0; padding-right: 0; }
}
`,

    "assets/js/arka-frontend.js": `(function($) {
  "use strict";

  function toFa(val) {
    var map = ["۰","۱","۲","۳","۴","۵","۶","۷","۸","۹"];
    return String(val).replace(/[0-9]/g, function(d) { return map[Number(d)]; });
  }

  function formatToman(num) {
    var rounded = Math.round(Number(num) || 0);
    return toFa(rounded.toLocaleString("en-US")) + " تومان";
  }

  // 1. Hero Carousel Dots (Cosmetics & Digital)
  $(document).on("click", ".arka-dot-btn", function() {
    var $btn = $(this);
    var idx = Number($btn.data("idx"));
    var $wrap = $btn.closest(".arka-hero-carousel");
    $wrap.find(".arka-hero-slide").removeClass("active");
    $wrap.find('.arka-hero-slide[data-idx="' + idx + '"]').addClass("active");
    $wrap.find(".arka-dot-btn").removeClass("active");
    $btn.addClass("active");
  });

  // 2. Gold Hero Specimen Switcher
  $(document).on("click", ".arka-gold-spec-tab", function() {
    var $btn = $(this);
    var $hero = $btn.closest(".arka-gold-hero");
    $hero.find(".arka-gold-spec-tab").removeClass("active");
    $btn.addClass("active");
    $hero.find(".arka-gold-plate-img").attr("src", $btn.data("img"));
    $hero.find(".arka-gold-plate-title").text($btn.data("title"));
  });

  // 3. Live Shade Swatches (Cosmetics)
  $(document).on("click", ".arka-swatch-dot", function(e) {
    e.preventDefault();
    e.stopPropagation();
    var $btn = $(this);
    var $card = $btn.closest(".arka-prod-card");
    $card.find(".arka-swatch-dot").removeClass("active");
    $btn.addClass("active");
    var shadeName = $btn.data("shade");
    $card.find(".arka-active-shade-label").text(shadeName);
    $card.find(".arka-add-cart-btn").attr("data-variant", shadeName);
  });

  // 4. WooCommerce AJAX + Demo Fallback Cart Counter
  $(document).on("click", ".arka-add-cart-btn", function(e) {
    var $btn = $(this);
    if ($btn.hasClass("arka-rx-locked-btn")) {
      e.preventDefault();
      var rxTarget = document.getElementById("pharmacy-rx");
      if (rxTarget) rxTarget.scrollIntoView({ behavior: "smooth" });
      return;
    }
    var productId = $btn.data("product-id");
    var origText = $btn.data("orig") || $btn.text();
    $btn.data("orig", origText);

    if (window.ArkaWP && window.ArkaWP.isWoo && productId && Number(productId) > 0) {
      e.preventDefault();
      $btn.prop("disabled", true).text("در حال افزودن...");
      $.post("/?wc-ajax=add_to_cart", { product_id: productId, quantity: 1 })
        .done(function(res) {
          if (res && res.fragments) {
            $.each(res.fragments, function(k, v) { $(k).replaceWith(v); });
          }
          $btn.text("اضافه شد ✓");
          setTimeout(function() { $btn.prop("disabled", false).text(origText); }, 1300);
        })
        .fail(function() { $btn.prop("disabled", false).text(origText); });
    } else {
      e.preventDefault();
      $btn.text("به سبد اضافه شد ✓");
      var $count = $(".arka-cart-count").first();
      var current = parseInt(($count.text() || "0").replace(/[۰-۹]/g, function(d){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); }), 10) || 0;
      $(".arka-cart-count").text(toFa(current + 1));
      setTimeout(function() { $btn.text(origText); }, 1300);
    }
  });

  // 5. Story Modal Viewer
  $(document).on("click", ".arka-story-item", function() {
    var $el = $(this);
    var $modal = $el.closest(".arka-stories-wrapper").find(".arka-story-modal");
    $modal.find(".arka-story-dialog").css({
      "background-image": "linear-gradient(to top, rgba(0,0,0,0.88), rgba(0,0,0,0.2)), url(" + $el.data("image") + ")",
      "background-size": "cover",
      "background-position": "center"
    });
    $modal.find(".arka-story-m-title").text($el.data("title"));
    $modal.find(".arka-story-m-sub").text($el.data("sub") || "");
    $modal.find(".arka-story-m-cap").text($el.data("caption") || "");
    var cta = $el.data("cta");
    var link = $el.data("link") || "#";
    if (cta) {
      $modal.find(".arka-story-m-cta").text(cta).attr("href", link).show();
    } else {
      $modal.find(".arka-story-m-cta").hide();
    }
    $modal.addClass("open");
  });
  $(document).on("click", ".arka-story-close, .arka-story-modal", function(e) {
    if (e.target === this || $(e.target).hasClass("arka-story-close")) {
      $(this).closest(".arka-story-modal").removeClass("open");
    }
  });

  // 6. Product Catalog Category, Karat & Brand Filtering
  $(document).on("click", ".arka-filter-btn", function() {
    var $btn = $(this);
    var $sec = $btn.closest(".arka-catalog-wrap");
    var group = $btn.data("group") || "cat";
    $sec.find('.arka-filter-btn[data-group="' + group + '"]').removeClass("active").css({ background: "", color: "" });
    $btn.addClass("active").css({
      background: $btn.data("act-bg") || "#1653E0",
      color: $btn.data("act-fg") || "#FFFFFF"
    });
    var activeCat = $sec.find('.arka-filter-btn[data-group="cat"].active').data("val") || "همه";
    var activeKarat = String($sec.find('.arka-filter-btn[data-group="karat"].active').data("val") || "0");

    $sec.find(".arka-filterable-card").each(function() {
      var $c = $(this);
      var cCat = String($c.data("cat") || "");
      var cKarat = String($c.data("karat") || "0");
      var catOk = (activeCat === "همه" || activeCat === "همه محصولات" || cCat.indexOf(activeCat) !== -1);
      var karatOk = (activeKarat === "0" || cKarat === activeKarat);
      $c.toggle(catOk && karatOk);
    });
  });

  // Cross-section Brand Circle / Category Tile Filter Trigger
  $(document).on("click", ".arka-brand-circle[data-filter], .arka-cat-tile[data-filter]", function(e) {
    var val = $(this).data("filter");
    if (!val) return;
    var $targetBtn = $('.arka-filter-btn[data-val="' + val + '"]').first();
    if ($targetBtn.length) {
      e.preventDefault();
      $targetBtn.trigger("click");
      $targetBtn[0].scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // 7. Cafe Weight & Grind Dynamic Price Switcher
  $(document).on("click", ".arka-cafe-weight-btn, .arka-cafe-grind-btn", function() {
    var $btn = $(this);
    var $sec = $btn.closest(".arka-catalog-wrap");
    var isWeight = $btn.hasClass("arka-cafe-weight-btn");
    $sec.find(isWeight ? ".arka-cafe-weight-btn" : ".arka-cafe-grind-btn")
      .removeClass("active").css({ background: "#FAF7F2", color: "#3E271E" });
    $btn.addClass("active").css({ background: isWeight ? "#243A2E" : "#3E271E", color: "#FAF7F2" });

    var weight = Number($sec.find(".arka-cafe-weight-btn.active").data("weight")) || 250;
    var grind = $sec.find(".arka-cafe-grind-btn.active").data("grind") || "دانه کامل";
    var mult = weight === 500 ? 1.9 : (weight === 1000 ? 3.6 : 1);

    $sec.find(".arka-bean-card").each(function() {
      var $card = $(this);
      var base = Number($card.data("base250")) || 540000;
      $card.find(".arka-bean-meta").text(toFa(weight) + " گرم · " + grind);
      $card.find(".arka-bean-price").text(formatToman(base * mult));
    });
  });

  // 8. Gold 18/21/24K Calculator + Savings Planner
  function recalcGold($box) {
    var base18 = Number($box.data("base18")) || 6420000;
    var weight = Number($box.find(".arka-gc-weight").val()) || 8.5;
    var karat = Number($box.find(".arka-gc-karat-btn.active").data("karat") || $box.find(".arka-gc-karat").val()) || 18;
    var ajrat = Number($box.find(".arka-gc-ajrat").val()) || 14;
    var profit = Number($box.find(".arka-gc-profit").val()) || 7;
    var taxRate = Number($box.find(".arka-gc-tax-rate").val()) || 10;

    var mult = karat === 24 ? (24/18) : (karat === 21 ? (21/18) : 1);
    var raw = weight * base18 * mult;
    var ajratAmt = raw * (ajrat / 100);
    var profitAmt = (raw + ajratAmt) * (profit / 100);
    var taxAmt = (ajratAmt + profitAmt) * (taxRate / 100);
    var total = raw + ajratAmt + profitAmt + taxAmt;

    $box.find(".arka-gc-weight-val").text(toFa(weight) + " گرم");
    $box.find(".arka-gc-karat-label").text("XRF VERIFIED · " + toFa(karat) + "K");
    $box.find(".arka-gc-raw").text(formatToman(raw));
    $box.find(".arka-gc-ajrat-amt").text(formatToman(ajratAmt));
    $box.find(".arka-gc-profit-amt").text(formatToman(profitAmt));
    $box.find(".arka-gc-tax").text(formatToman(taxAmt));
    $box.find(".arka-gc-total").text(formatToman(total));

    var pRaw = (raw / total) * 100;
    var pAjr = pRaw + (ajratAmt / total) * 100;
    var pPrf = pAjr + (profitAmt / total) * 100;
    $box.find(".arka-gc-donut").css("background",
      "conic-gradient(#C9A24B 0% " + pRaw.toFixed(1) + "%, #2BA8A0 " + pRaw.toFixed(1) + "% " + pAjr.toFixed(1) + "%, #8C5B32 " + pAjr.toFixed(1) + "% " + pPrf.toFixed(1) + "%, #9E2A2B " + pPrf.toFixed(1) + "% 100%)"
    );
  }
  $(document).on("input change", ".arka-gold-calc-wrap input, .arka-gold-calc-wrap select", function() {
    recalcGold($(this).closest(".arka-gold-calc-wrap"));
  });
  $(document).on("click", ".arka-gc-karat-btn", function() {
    var $b = $(this), $box = $b.closest(".arka-gold-calc-wrap");
    $box.find(".arka-gc-karat-btn").removeClass("active").css({ background: "rgba(255,255,255,0.6)", color: "#081C26" });
    $b.addClass("active").css({ background: "#081C26", color: "#F5EFE2" });
    recalcGold($box);
  });

  $(document).on("input change", ".arka-gold-savings-wrap input", function() {
    var $box = $(this).closest(".arka-gold-savings-wrap");
    var base18 = Number($box.data("base18")) || 6420000;
    var monthlyM = Number($box.find(".arka-gs-monthly").val()) || 12;
    var months = Number($box.find(".arka-gs-months").val()) || 10;
    var total = monthlyM * 1000000 * months;
    var grams = total / base18;
    $box.find(".arka-gs-monthly-val").text(formatToman(monthlyM * 1000000));
    $box.find(".arka-gs-months-val").text(toFa(months) + " ماه");
    $box.find(".arka-gs-total").text(formatToman(total));
    $box.find(".arka-gs-grams").text(toFa(grams.toFixed(2)) + " گرم");
  });

  // 9. Digital Installment Calculator & SEO Toggle
  $(document).on("input change", ".arka-dig-calc-wrap input, .arka-dig-calc-wrap select", function() {
    var $box = $(this).closest(".arka-dig-calc-wrap");
    var price = Number($box.find(".arka-dc-price").val()) || 68500000;
    var downPct = Number($box.find(".arka-dc-down").val()) || 35;
    var months = Number($box.find(".arka-dc-months").val()) || 12;
    var downAmt = price * (downPct / 100);
    var rate = months <= 6 ? 1.08 : (months <= 12 ? 1.17 : 1.26);
    var monthly = (Math.max(0, price - downAmt) * rate) / months;
    $box.find(".arka-dc-down-amt").text(formatToman(downAmt));
    $box.find(".arka-dc-monthly").text(formatToman(monthly));
  });
  $(document).on("click", ".arka-seo-toggle", function() {
    var $b = $(this), $p = $b.prev(".arka-seo-text");
    $p.toggleClass("expanded");
    if ($p.hasClass("expanded")) {
      $p.css({ display: "block", "-webkit-line-clamp": "unset" });
      $b.text("نمایش کمتر ▲");
    } else {
      $p.css({ display: "-webkit-box", "-webkit-line-clamp": "2", "-webkit-box-orient": "vertical", overflow: "hidden" });
      $b.text("نمایش بیشتر ▼");
    }
  });

  // 10. Cosmetics Routine Builder & Tabs
  $(document).on("click", ".arka-routine-tab", function() {
    var $btn = $(this), idx = $btn.data("idx"), $box = $btn.closest(".arka-routine-wrap");
    var acc = $box.data("accent") || "#9F1239";
    $box.find(".arka-routine-tab").removeClass("active").css({ background: "transparent", color: "#171416" });
    $btn.addClass("active").css({ background: acc, color: "#FFFFFF" });
    $box.find(".arka-routine-panel").hide();
    $box.find('.arka-routine-panel[data-idx="' + idx + '"]').fadeIn(140);
  });

  // 11. Beauty Interactive Controls (Services Index, Pricing Tabs, Before/After, Booking, Quiz)
  $(document).on("click", ".arka-srv-trigger", function() {
    var $row = $(this).closest(".arka-srv-row");
    var $body = $row.find(".arka-srv-body");
    $row.siblings().find(".arka-srv-body").slideUp(180);
    $body.slideToggle(180);
  });

  $(document).on("click", ".arka-price-tab", function() {
    var $btn = $(this), idx = $btn.data("idx"), $box = $btn.closest(".arka-pricing-wrap");
    $box.find(".arka-price-tab").removeClass("active").css({ background: "#fff", color: "#1A0F14" });
    $btn.addClass("active").css({ background: "#1A0F14", color: "#F4EBDD" });
    $box.find(".arka-price-panel").hide();
    $box.find('.arka-price-panel[data-idx="' + idx + '"]').fadeIn(120);
  });

  $(document).on("input", ".arka-ba-range", function() {
    var val = $(this).val();
    var $box = $(this).closest(".arka-ba-wrap");
    $box.find(".arka-ba-before, .arka-before-layer").css("clip-path", "inset(0 " + (100 - val) + "% 0 0)");
    $box.find(".arka-ba-divider, .arka-ba-handle").css("left", val + "%");
  });

  $(document).on("click", ".arka-book-step-btn", function() {
    var $btn = $(this), step = $btn.data("step"), $wiz = $btn.closest(".arka-booking-wiz");
    $wiz.find(".arka-book-step-btn").css({ background: "#F4EBDD", color: "#1A0F14" });
    $btn.css({ background: "#E8546B", color: "#fff" });
    $wiz.find(".arka-book-panel").hide();
    $wiz.find('.arka-book-panel[data-step="' + step + '"]').fadeIn(120);
  });

  $(document).on("click", ".arka-book-opt", function() {
    var $opt = $(this), $wiz = $opt.closest(".arka-booking-wiz");
    var field = $opt.data("field"), val = $opt.data("val"), next = $opt.data("next");
    $opt.siblings().css({ borderColor: "rgba(26,15,20,0.16)", background: "#fff" });
    $opt.css({ borderColor: "#E8546B", background: "rgba(232,84,107,0.1)" });
    $wiz.data(field, val);
    $wiz.find(".arka-book-summary-" + field).text(val);
    if (next) {
      $wiz.find('.arka-book-step-btn[data-step="' + next + '"]').trigger("click");
    }
  });

  $(document).on("submit", ".arka-booking-form", function(e) {
    e.preventDefault();
    var $wiz = $(this).closest(".arka-booking-wiz");
    var name = $(this).find(".arka-bk-name").val() || "مهمان";
    var phone = $(this).find(".arka-bk-phone").val() || "-";
    var srv = $wiz.data("service") || "خدمات تخصصی آتلیه";
    var sty = $wiz.data("stylist") || "تیم آتلیه";
    var day = $wiz.data("date") || "چهارشنبه";
    var time = $wiz.data("time") || "۱۴:۳۰";
    var wa = $wiz.data("wa") || "989123456789";
    var msg = encodeURIComponent("سلام خانه زیبایی آرکا، درخواست رزرو دارم:\\nنام: " + name + "\\nتماس: " + phone + "\\nخدمت: " + srv + "\\nمتخصص: " + sty + "\\nزمان: " + day + " ساعت " + time);
    $wiz.find(".arka-bk-wa-link").attr("href", "https://wa.me/" + wa + "?text=" + msg);
    $wiz.find(".arka-bk-result").fadeIn(150);
  });

  // Beauty Fullscreen Menu & Style Quiz Modals
  $(document).on("click", ".arka-open-beauty-menu", function() {
    $(".arka-beauty-menu-modal").fadeIn(160).css("display", "flex");
  });
  $(document).on("click", ".arka-close-beauty-menu", function() {
    $(".arka-beauty-menu-modal").fadeOut(150);
  });

  // 12. Pharmacy Rx Unlock + 3-Tab MiniApps (Meds / BMI / Interactions)
  $(document).on("submit", ".arka-rx-form", function(e) {
    e.preventDefault();
    $(this).find(".arka-rx-msg").fadeIn(150);
    // Unlock all Rx-locked pharmacy product cards on page
    $(".arka-rx-locked-btn").each(function() {
      $(this).removeClass("arka-rx-locked-btn")
        .css({ background: "#0F6E5B", color: "#fff" })
        .text("افزودن به سبد (نسخه تایید شد ✓)");
    });
  });

  $(document).on("click", ".arka-miniapp-tab", function() {
    var $btn = $(this), idx = $btn.data("tab"), $box = $btn.closest(".arka-miniapps-wrap");
    $box.find(".arka-miniapp-tab").css({ background: "transparent", color: "#0A352C" });
    $btn.css({ background: "#0A352C", color: "#FFFFFF" });
    $box.find(".arka-miniapp-panel").hide();
    $box.find('.arka-miniapp-panel[data-tab="' + idx + '"]').fadeIn(120);
  });

  $(document).on("click", ".arka-med-row", function() {
    var $row = $(this);
    $row.toggleClass("taken");
    var isTaken = $row.hasClass("taken");
    $row.css("background", isTaken ? "rgba(230,243,239,0.75)" : "#fff");
    $row.find(".arka-med-title").css({ textDecoration: isTaken ? "line-through" : "none", opacity: isTaken ? 0.65 : 1 });
    $row.find(".arka-med-check").text(isTaken ? "✓" : "○").css("color", isTaken ? "#0F6E5B" : "#cbd5e1");
  });

  $(document).on("submit", ".arka-add-med-form", function(e) {
    e.preventDefault();
    var $f = $(this), name = $f.find(".arka-med-input").val().trim(), period = $f.find(".arka-med-period").val();
    if (!name) return;
    $f.closest(".arka-miniapp-panel").find(".arka-med-list").append(
      '<button type="button" class="arka-med-row" style="width:100%;padding:14px;display:flex;justify-content:space-between;align-items:center;border:0;border-bottom:1px solid rgba(10,53,44,0.1);background:#fff;text-align:right;">' +
      '<div><div class="arka-med-title" style="font-weight:700;font-size:13px;">' + $("<div>").text(name).html() + '</div>' +
      '<div style="font-size:11px;opacity:0.65;">' + $("<div>").text(period).html() + '</div></div>' +
      '<span class="arka-med-check" style="font-size:16px;font-weight:900;color:#cbd5e1;">○</span></button>'
    );
    $f.find(".arka-med-input").val("");
  });

  $(document).on("input", ".arka-bmi-input", function() {
    var $box = $(this).closest(".arka-miniapp-panel");
    var h = Number($box.find(".arka-bmi-h").val()) || 170;
    var w = Number($box.find(".arka-bmi-w").val()) || 66;
    var bmi = w / ((h/100)*(h/100));
    var pct = Math.max(5, Math.min(95, ((bmi - 14) / 24) * 100));
    var label = bmi < 18.5 ? "کمتر از محدوده متعادل" : (bmi < 25 ? "محدوده نرمال وزنی" : (bmi < 30 ? "کمی بالاتر از محدوده متعادل" : "نیاز به ارزیابی تغذیه و پزشک"));
    var col = bmi < 18.5 ? "#B45309" : (bmi < 25 ? "#0F6E5B" : (bmi < 30 ? "#B45309" : "#BE123C"));
    $box.find(".arka-bmi-h-val").text(toFa(h) + " سانتی‌متر");
    $box.find(".arka-bmi-w-val").text(toFa(w) + " کیلوگرم");
    $box.find(".arka-bmi-score").text(toFa(bmi.toFixed(1))).css("color", col);
    $box.find(".arka-bmi-bar").css({ width: pct + "%", background: col });
    $box.find(".arka-bmi-label").text(label).css("color", col);
  });

  $(document).on("click", ".arka-int-btn", function() {
    var $b = $(this), $p = $b.closest(".arka-miniapp-panel");
    $p.find(".arka-int-btn").css({ background: "#fff", color: "#0A352C" });
    $b.css({ background: "#0F6E5B", color: "#fff" });
    $p.find(".arka-int-level").text($b.data("level"));
    $p.find(".arka-int-note").text($b.data("note"));
  });

  // 13. Cafe V60 Brew Lab + Live Timer
  var brewInterval = null;
  var brewElapsed = 0;
  function recalcBrew($box) {
    var $m = $box.find(".arka-brew-method.active");
    var mId = $m.data("id") || "v60";
    var temp = Number($m.data("temp")) || 93;
    var timeSec = Number($m.data("sec")) || 170;
    var grind = $m.data("grind") || "متوسط رو به ریز";
    var cups = Number($box.find(".arka-brew-cups.active").data("cups")) || 2;
    var str = $box.find(".arka-brew-str.active").data("str") || "balanced";

    var ratio = mId === "espresso"
      ? (str === "light" ? 2.4 : (str === "balanced" ? 2.0 : 1.7))
      : (str === "light" ? 17 : (str === "balanced" ? 15 : 13));
    var coffee = (mId === "espresso" ? cups * 18 : cups * 15);
    var water = Math.round(coffee * ratio);
    var bloom = mId === "espresso" ? Math.round(water * 0.25) : coffee * 2;

    $box.find(".arka-brew-ratio-label").text("نسبت قهوه به آب: ۱ به " + toFa(ratio));
    $box.find(".arka-brew-grams").text(toFa(coffee) + "g");
    $box.find(".arka-brew-water").text(toFa(water) + "ml");
    $box.find(".arka-brew-temp").text(toFa(temp) + "°C");
    $box.find(".arka-brew-step1").text(toFa(bloom) + " میلی‌لیتر در " + toFa(mId === "espresso" ? 8 : 40) + " ثانیه نخست");
    $box.find(".arka-brew-step2").text("تا " + toFa(water) + " میلی‌لیتر با دمای " + toFa(temp) + " درجه (" + grind + ")");
    $box.find(".arka-brew-step3").text(toFa(timeSec) + " ثانیه");
    $box.data("maxsec", timeSec);
  }
  $(document).on("click", ".arka-brew-method, .arka-brew-cups, .arka-brew-str", function() {
    var $b = $(this), $box = $b.closest(".arka-brew-lab");
    if ($b.hasClass("arka-brew-method")) {
      $box.find(".arka-brew-method").removeClass("active").css({ background: "#FAF7F2", color: "#3E271E" });
      $b.addClass("active").css({ background: "#243A2E", color: "#FAF7F2" });
      clearInterval(brewInterval); brewInterval = null; brewElapsed = 0;
      $box.find(".arka-brew-clock").text("۰۰:۰۰");
      $box.find(".arka-brew-timer-toggle").text("شروع");
    } else if ($b.hasClass("arka-brew-cups")) {
      $box.find(".arka-brew-cups").removeClass("active").css({ background: "#FAF7F2", color: "#3E271E" });
      $b.addClass("active").css({ background: "#3E271E", color: "#FAF7F2" });
    } else {
      $box.find(".arka-brew-str").removeClass("active").css({ background: "#FAF7F2", color: "#3E271E" });
      $b.addClass("active").css({ background: "#3E271E", color: "#FAF7F2" });
    }
    recalcBrew($box);
  });
  $(document).on("click", ".arka-brew-timer-toggle", function() {
    var $btn = $(this), $box = $btn.closest(".arka-brew-lab");
    var maxSec = Number($box.data("maxsec")) || 170;
    if (brewInterval) {
      clearInterval(brewInterval); brewInterval = null; $btn.text("شروع");
    } else {
      $btn.text("توقف");
      brewInterval = setInterval(function() {
        brewElapsed++;
        if (brewElapsed >= maxSec) { clearInterval(brewInterval); brewInterval = null; $btn.text("شروع"); }
        var m = String(Math.floor(brewElapsed / 60)).padStart(2, "0");
        var s = String(brewElapsed % 60).padStart(2, "0");
        $box.find(".arka-brew-clock").text(toFa(m) + ":" + toFa(s));
      }, 1000);
    }
  });
  $(document).on("click", ".arka-brew-timer-reset", function() {
    var $box = $(this).closest(".arka-brew-lab");
    clearInterval(brewInterval); brewInterval = null; brewElapsed = 0;
    $box.find(".arka-brew-clock").text("۰۰:۰۰");
    $box.find(".arka-brew-timer-toggle").text("شروع");
  });

  // 14. FAQ Accordion + Gold Consultation Form
  $(document).on("click", ".arka-faq-btn", function() {
    var $item = $(this).closest(".arka-faq-item");
    $item.toggleClass("open");
    $item.find(".arka-faq-icon").text($item.hasClass("open") ? "−" : "+");
  });

  $(document).on("submit", ".arka-gold-consult-form", function(e) {
    e.preventDefault();
    var $f = $(this), $wrap = $f.closest(".arka-gold-consult-box");
    var name = $f.find(".arka-gc-cname").val() || "مهمان";
    var phone = $f.find(".arka-gc-cphone").val() || "";
    var topic = $f.find(".arka-gc-ctopic").val() || "مشاوره طلا و جواهر";
    var wa = $wrap.data("wa") || "989123456789";
    var msg = encodeURIComponent("سلام گالری طلا و جواهر آرکا، " + name + " هستم (" + phone + "). درباره «" + topic + "» مشاوره می‌خواستم.");
    $wrap.find(".arka-gc-wa-btn").attr("href", "https://wa.me/" + wa + "?text=" + msg);
    $f.hide();
    $wrap.find(".arka-gc-cresult").fadeIn(150);
  });

  // 15. Pharmacy Live Clinical Search Suggestions
  $(document).on("focus input", ".arka-phr-live-input", function() {
    var $inp = $(this), $box = $inp.closest(".arka-phr-search-box");
    var q = $.trim($inp.val() || "");
    var $sug = $box.find(".arka-phr-suggestions");
    if (!q.length) { $sug.hide(); return; }
    var matched = 0;
    $sug.find(".arka-phr-sug-btn").each(function() {
      var txt = $(this).text();
      var ok = txt.indexOf(q) !== -1;
      $(this).toggle(ok);
      if (ok) matched++;
    });
    if (matched > 0) $sug.show(); else $sug.hide();
  });
  $(document).on("click", ".arka-phr-sug-btn", function() {
    var $btn = $(this), $box = $btn.closest(".arka-phr-search-box");
    $box.find(".arka-phr-live-input").val($btn.data("term") || $btn.text());
    $box.find(".arka-phr-suggestions").hide();
    var target = document.getElementById("pharmacy-catalog");
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
  $(document).on("click", function(e) {
    if (!$(e.target).closest(".arka-phr-search-box").length) {
      $(".arka-phr-suggestions").hide();
    }
  });

})(jQuery);
`,
  };
}
