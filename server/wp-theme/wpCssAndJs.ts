export function getWpCssAndJs(): Record<string, string> {
  return {
    "assets/css/arka-demos.css": `/* Arka Pro Scoped Multi-Demo Design System (Preserves 100% Exact Demo Styling) */

.arka-w { width: 100%; }
.arka-container { max-width: 1360px; margin: 0 auto; padding-left: 20px; padding-right: 20px; }
.arka-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 700;
  cursor: pointer;
  text-decoration: none;
  border: 1px solid transparent;
  transition: transform 0.16s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  white-space: nowrap;
}
.arka-btn:active { transform: scale(0.98); }

/* 6 Demo Scoped Palettes */
.arka-demo-beauty { --a-bg: #f4ebdd; --a-ink: #1a0f14; --a-accent: #e8546b; --a-sec: #f6a87c; background: var(--a-bg); color: var(--a-ink); }
.arka-demo-gold { --a-bg: #081c26; --a-ink: #f5efe2; --a-accent: #c9a24b; --a-sec: #2ba8a0; background: var(--a-bg); color: var(--a-ink); }
.arka-demo-pharmacy { --a-bg: #f7faf9; --a-ink: #0a352c; --a-accent: #0f6e5b; --a-sec: #e6f3ef; background: var(--a-bg); color: var(--a-ink); }
.arka-demo-digital { --a-bg: #f5f7fa; --a-ink: #0f172a; --a-accent: #1653e0; --a-sec: #0c1f4a; background: var(--a-bg); color: var(--a-ink); }
.arka-demo-cafe { --a-bg: #faf7f2; --a-ink: #243a2e; --a-accent: #3e271e; --a-sec: #8c6239; background: var(--a-bg); color: var(--a-ink); }
.arka-demo-cosmetics { --a-bg: #f8f7f8; --a-ink: #171416; --a-accent: #9f1239; --a-sec: #f3eff1; background: var(--a-bg); color: var(--a-ink); }

/* Header Styles */
.arka-header-wrap { position: sticky; top: 0; z-index: 50; background: #fff; border-bottom: 1px solid rgba(0,0,0,0.09); }
.arka-promo-bar { padding: 8px 16px; text-align: center; font-size: 12px; font-weight: 800; }
.arka-header-row { max-width: 1360px; margin: 0 auto; padding: 12px 20px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.arka-brand-wordmark { font-weight: 900; font-size: 22px; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; }
.arka-search-form { flex: 1; max-width: 500px; display: flex; align-items: center; background: #f3f4f6; border-radius: 12px; padding: 4px; border: 1px solid #e5e7eb; }
.arka-search-form input { flex: 1; background: transparent; border: 0; padding: 7px 12px; font-size: 12px; outline: none; color: inherit; }
.arka-search-form button { border: 0; border-radius: 8px; padding: 7px 16px; font-size: 12px; font-weight: 700; cursor: pointer; }
.arka-nav-strip { border-top: 1px solid rgba(0,0,0,0.06); }
.arka-nav-list { max-width: 1360px; margin: 0 auto; padding: 0 20px; height: 42px; display: flex; align-items: center; gap: 22px; overflow-x: auto; list-style: none; }
.arka-nav-list a { text-decoration: none; font-size: 12px; font-weight: 700; white-space: nowrap; opacity: 0.85; color: inherit; }
.arka-nav-list a:hover { opacity: 1; color: var(--a-accent, #1653e0); }

/* Hero Layouts */
.arka-hero-box { max-width: 1360px; margin: 20px auto; padding: 0 20px; }
.arka-hero-card { border-radius: 18px; overflow: hidden; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); align-items: center; }
.arka-hero-card.is-sharp { border-radius: 0; border: 1px solid rgba(201,162,75,0.4); }
.arka-hero-copy { grid-column: span 6 / span 6; padding: 42px; display: flex; flex-direction: column; gap: 16px; }
.arka-hero-media { grid-column: span 6 / span 6; height: 360px; overflow: hidden; }
.arka-hero-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
.arka-hero-title { font-size: clamp(26px, 3.6vw, 48px); font-weight: 900; line-height: 1.15; margin: 0; }
.arka-hero-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 6px; }

/* Arch Frame for Beauty & Gold Bridal */
.arka-arch-frame { border-top-left-radius: 160px; border-top-right-radius: 160px; overflow: hidden; }

/* Stories Highlight Rail */
.arka-stories-rail { display: flex; gap: 18px; overflow-x: auto; padding: 10px 0; scrollbar-width: none; }
.arka-story-item { display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; flex-shrink: 0; background: none; border: 0; color: inherit; }
.arka-story-ring { width: 70px; height: 70px; border-radius: 999px; padding: 3px; border: 2px solid var(--a-accent, #9f1239); }
.arka-story-ring img { width: 100%; height: 100%; object-fit: cover; border-radius: 999px; display: block; }
.arka-story-modal { position: fixed; inset: 0; z-index: 99999; background: rgba(0,0,0,0.88); display: none; align-items: center; justify-content: center; padding: 16px; }
.arka-story-modal.open { display: flex; }
.arka-story-dialog { width: 100%; max-width: 390px; aspect-ratio: 9/16; border-radius: 22px; overflow: hidden; position: relative; color: #fff; display: flex; flex-direction: column; justify-content: space-between; padding: 20px; background: #18181b; }

/* Product Grids & Carousels (Covers All 6 Storefront Card Variants) */
.arka-prod-row { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 6px; scrollbar-width: none; }
.arka-prod-grid { display: grid; grid-template-columns: repeat(var(--arka-cols, 4), minmax(0, 1fr)); gap: 16px; }
.arka-prod-card { background: #fff; border: 1px solid #e4e4e7; border-radius: 14px; padding: 14px; display: flex; flex-direction: column; justify-content: space-between; position: relative; min-width: 220px; transition: border-color 0.2s ease, transform 0.2s ease; }
.arka-prod-card:hover { border-color: var(--a-accent, #1653e0); }
.arka-prod-card.style-gold { background: #06141b; color: #f5efe2; border: 1px solid rgba(201,162,75,0.35); border-radius: 0; }
.arka-prod-card.style-cafe { background: #ffffff; color: #243a2e; border: 1px solid rgba(36,58,46,0.16); border-radius: 4px; }
.arka-prod-thumb { aspect-ratio: 4/3; border-radius: 10px; overflow: hidden; background: #f4f4f5; margin-bottom: 12px; position: relative; }
.arka-prod-card.style-gold .arka-prod-thumb,
.arka-prod-card.style-cafe .arka-prod-thumb { border-radius: 0; }
.arka-prod-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.45s ease; }
.arka-prod-card:hover .arka-prod-thumb img { transform: scale(1.04); }
.arka-discount-badge { position: absolute; top: 10px; left: 10px; background: #e11d48; color: #fff; font-size: 10px; font-weight: 900; padding: 3px 8px; border-radius: 999px; z-index: 2; }
.arka-irc-tag { position: absolute; top: 10px; right: 10px; background: rgba(255,255,255,0.95); color: #0a352c; border: 1px solid rgba(10,53,44,0.18); font-family: var(--arka-font-mono); font-size: 10px; font-weight: 700; padding: 2px 7px; border-radius: 6px; }
.arka-laptop-specs { margin-top: 10px; padding-top: 8px; border-top: 1px solid #f1f5f9; font-size: 11px; display: flex; flex-direction: column; gap: 4px; }
.arka-spec-line { display: flex; justify-content: space-between; gap: 8px; }
.arka-spec-k { color: #64748b; }
.arka-spec-v { font-weight: 700; color: #0f172a; }
.arka-swatches { display: flex; align-items: center; gap: 6px; margin: 8px 0; }
.arka-swatch-dot { width: 15px; height: 15px; border-radius: 999px; border: 1px solid rgba(0,0,0,0.2); cursor: pointer; padding: 0; }
.arka-swatch-dot.active { outline: 2px solid #171416; outline-offset: 2px; }
.arka-tasting-dots { display: inline-flex; gap: 3px; align-items: center; }
.arka-dot-filled { width: 7px; height: 7px; border-radius: 999px; background: #243a2e; }
.arka-dot-empty { width: 7px; height: 7px; border-radius: 999px; border: 1px solid rgba(36,58,46,0.35); }

/* Brand Circles & Square Category Tiles */
.arka-brand-circles { display: flex; gap: 18px; overflow-x: auto; padding: 6px 0; scrollbar-width: none; }
.arka-brand-circle { display: flex; flex-direction: column; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; color: inherit; }
.arka-brand-badge { width: 64px; height: 64px; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; border: 2px solid #e4e4e7; }
.arka-cat-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 12px; }
.arka-cat-tile { background: #fff; border: 1px solid #e4e4e7; border-radius: 14px; padding: 10px; text-align: center; text-decoration: none; color: inherit; display: flex; flex-direction: column; gap: 8px; transition: border-color 0.2s ease; }
.arka-cat-tile:hover { border-color: var(--a-accent, #1653e0); }
.arka-cat-tile img { width: 100%; aspect-ratio: 1/1; object-fit: cover; border-radius: 10px; }

/* Dotted Cafe Menu & Editorial Tables */
.arka-dotted-menu { border-top: 1px solid rgba(36,58,46,0.2); }
.arka-menu-row { display: flex; align-items: baseline; gap: 12px; padding: 14px 0; border-bottom: 1px dotted rgba(36,58,46,0.22); }
.arka-menu-leader { flex: 1; border-bottom: 1px dotted rgba(36,58,46,0.3); margin: 0 8px; }

/* Interactive Calculators & Tools */
.arka-tool-box { border-radius: 16px; border: 1px solid rgba(0,0,0,0.12); padding: 28px; background: #fff; }
.arka-before-after { position: relative; aspect-ratio: 4/3; overflow: hidden; border-radius: 20px; border: 2px solid #1a0f14; user-select: none; }
.arka-before-layer { position: absolute; inset: 0; overflow: hidden; }
.arka-before-after img { width: 100%; height: 100%; object-fit: cover; display: block; }
.arka-ba-handle { position: absolute; top: 0; bottom: 0; width: 3px; background: #ffffff; cursor: ew-resize; z-index: 10; }

/* Responsive Breakpoints */
@media (max-width: 1024px) {
  .arka-prod-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .arka-cat-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .arka-hero-copy, .arka-hero-media { grid-column: span 12 / span 12; }
  .arka-hero-copy { padding: 24px; }
}

@media (max-width: 640px) {
  .arka-search-form { display: none; }
  .arka-prod-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .arka-prod-card { min-width: 175px; padding: 10px; }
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

  // 1. Live Swatches on Cosmetics Cards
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

  // 2. WooCommerce AJAX Add to Cart (Works both with real WC & Demo fallback toast)
  $(document).on("click", ".arka-add-cart-btn", function(e) {
    var $btn = $(this);
    var productId = $btn.data("product-id");
    var title = $btn.data("title") || "محصول";
    var variant = $btn.attr("data-variant") ? " (" + $btn.attr("data-variant") + ")" : "";
    var origText = $btn.text();

    if (window.ArkaWP && window.ArkaWP.isWoo && productId && Number(productId) > 0) {
      e.preventDefault();
      $btn.prop("disabled", true).text("در حال افزودن...");
      $.post("/?wc-ajax=add_to_cart", { product_id: productId, quantity: 1 })
        .done(function(res) {
          if (res && res.fragments) {
            $.each(res.fragments, function(k, v) { $(k).replaceWith(v); });
          }
          $btn.text("به سبد اضافه شد ✓");
          setTimeout(function() { $btn.prop("disabled", false).text(origText); }, 1400);
        })
        .fail(function() {
          $btn.prop("disabled", false).text(origText);
        });
    } else {
      // Static Demo Cart Feedback when WooCommerce products aren't seeded yet
      e.preventDefault();
      $btn.text("اضافه شد ✓");
      var $count = $(".arka-cart-count").first();
      var current = parseInt(($count.text() || "0").replace(/[۰-۹]/g, function(d){ return "۰۱۲۳۴۵۶۷۸۹".indexOf(d); }), 10) || 0;
      $(".arka-cart-count").text(toFa(current + 1));
      setTimeout(function() { $btn.text(origText); }, 1400);
    }
  });

  // 3. Instagram-Style Story Modal Viewer
  $(document).on("click", ".arka-story-item", function() {
    var $el = $(this);
    var $wrap = $el.closest(".arka-stories-wrapper");
    var $modal = $wrap.find(".arka-story-modal");
    $modal.find(".arka-story-dialog").css("background-image", "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2)), url(" + $el.data("image") + ")").css("background-size", "cover").css("background-position", "center");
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

  // 4. Gold 18K/21K/24K Live Calculator
  $(document).on("input change", ".arka-gold-calc-wrap input, .arka-gold-calc-wrap select", function() {
    var $box = $(this).closest(".arka-gold-calc-wrap");
    var base18 = Number($box.data("base18")) || 6420000;
    var weight = Number($box.find(".arka-gc-weight").val()) || 8.5;
    var karat = Number($box.find(".arka-gc-karat").val()) || 18;
    var ajrat = Number($box.find(".arka-gc-ajrat").val()) || 14;
    var profit = Number($box.find(".arka-gc-profit").val()) || 7;

    var mult = karat === 24 ? (24/18) : (karat === 21 ? (21/18) : 1);
    var raw = weight * base18 * mult;
    var ajratAmt = raw * (ajrat / 100);
    var profitAmt = (raw + ajratAmt) * (profit / 100);
    var taxAmt = (ajratAmt + profitAmt) * 0.1;
    var total = raw + ajratAmt + profitAmt + taxAmt;

    $box.find(".arka-gc-weight-val").text(toFa(weight) + " گرم");
    $box.find(".arka-gc-raw").text(formatToman(raw));
    $box.find(".arka-gc-ajrat-amt").text(formatToman(ajratAmt + profitAmt));
    $box.find(".arka-gc-tax").text(formatToman(taxAmt));
    $box.find(".arka-gc-total").text(formatToman(total));
  });

  // 5. Digital Installment Calculator
  $(document).on("input change", ".arka-dig-calc-wrap input, .arka-dig-calc-wrap select", function() {
    var $box = $(this).closest(".arka-dig-calc-wrap");
    var price = Number($box.find(".arka-dc-price").val()) || 68500000;
    var downPct = Number($box.find(".arka-dc-down").val()) || 35;
    var months = Number($box.find(".arka-dc-months").val()) || 12;

    var downAmt = price * (downPct / 100);
    var financed = Math.max(0, price - downAmt);
    var rate = months <= 6 ? 1.08 : (months <= 12 ? 1.17 : 1.26);
    var monthly = (financed * rate) / months;

    $box.find(".arka-dc-down-amt").text(formatToman(downAmt));
    $box.find(".arka-dc-monthly").text(formatToman(monthly));
  });

  // 6. Cosmetics Routine Tab Switcher
  $(document).on("click", ".arka-routine-tab", function() {
    var $btn = $(this);
    var idx = $btn.data("idx");
    var $box = $btn.closest(".arka-routine-wrap");
    $box.find(".arka-routine-tab").removeClass("active");
    $btn.addClass("active");
    $box.find(".arka-routine-panel").hide();
    $box.find('.arka-routine-panel[data-idx="' + idx + '"]').fadeIn(150);
  });

  // 7. Beauty Before/After Slider
  $(document).on("input", ".arka-ba-range", function() {
    var val = $(this).val();
    var $box = $(this).closest(".arka-ba-wrap");
    $box.find(".arka-before-layer").css("clip-path", "inset(0 " + (100 - val) + "% 0 0)");
    $box.find(".arka-ba-handle").css("left", val + "%");
  });

})(jQuery);
`,
  };
}
