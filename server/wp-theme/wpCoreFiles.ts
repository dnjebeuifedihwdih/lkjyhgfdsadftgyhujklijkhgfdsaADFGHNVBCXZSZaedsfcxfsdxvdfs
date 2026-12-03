export function getWpCoreFiles(): Record<string, string> {
  return {
    "style.css": `/*
Theme Name: Arka Multi-Concept Pro (آرکا پرو)
Theme URI: https://arka.studio
Author: Arka Web Studio
Author URI: https://arka.studio
Description: قالب حرفه‌ای چندمنظوره وردپرس آرکا با پشتیبانی کامل از صفحه‌ساز المنتور (ویجت‌های اختصاصی تمام‌تنظیم منطبق با پیش‌نمایش)، ووکامرس فارسی، راست‌چین استاندارد و ۶ دموی آماده (زیبایی، طلا و جواهر، داروخانه، کالای دیجیتال، کافه رُستری و فروشگاه لوازم آرایشی).
Version: 3.0.0
Requires at least: 6.4
Tested up to: 6.7
Requires PHP: 8.0
WC requires at least: 8.0
WC tested up to: 9.5
License: GNU General Public License v2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Text Domain: arka-pro
Tags: rtl-language-support, e-commerce, elementor, woocommerce, custom-colors, theme-options
*/

:root {
  --arka-font-sans: "Vazirmatn", Tahoma, sans-serif;
  --arka-font-beauty: "Lalezar", "Vazirmatn", sans-serif;
  --arka-font-gold: "Amiri", "Markazi Text", serif;
  --arka-font-gold-title: "Markazi Text", "Amiri", serif;
  --arka-font-latin: "Cormorant Garamond", Georgia, serif;
  --arka-font-mono: "JetBrains Mono", monospace;
}

html[dir="rtl"],
body.rtl {
  direction: rtl;
  font-family: var(--arka-font-sans);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  margin: 0;
  padding: 0;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

img {
  max-width: 100%;
  height: auto;
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
}

body.arka-canvas-page .elementor-section.elementor-section-boxed > .elementor-container {
  max-width: 100% !important;
}
body.arka-canvas-page .elementor-column-gap-default > .elementor-column > .elementor-element-populated {
  padding: 0 !important;
}
body.arka-canvas-page .e-con {
  font-family: var(--arka-font-sans);
  direction: rtl;
}
.elementor-widget-heading .elementor-heading-title,
.elementor-widget-text-editor,
.elementor-widget-button .elementor-button-text {
  font-family: inherit;
}
`,

    "rtl.css": `/* Arka Pro RTL & Persian WooCommerce Adjustments */
body {
  direction: rtl;
  text-align: right;
  font-family: "Vazirmatn", sans-serif;
}

.woocommerce ul.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 20px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.woocommerce ul.products li.product {
  width: 100% !important;
  margin: 0 !important;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.woocommerce ul.products li.product .woocommerce-loop-product__title {
  font-size: 14px;
  font-weight: 800;
  color: #0f172a;
  margin: 10px 0 6px;
}

.woocommerce ul.products li.product .price {
  color: #1653e0;
  font-weight: 900;
  font-size: 14px;
}

.woocommerce ul.products li.product .button {
  margin-top: 12px;
  border-radius: 10px;
  background: #0f172a;
  color: #ffffff;
  font-weight: 700;
  font-size: 12px;
  text-align: center;
  padding: 10px 14px;
  transition: background-color 0.2s ease;
}

.woocommerce ul.products li.product .button:hover {
  background: #1653e0;
}

.woocommerce span.onsale {
  background-color: #e11d48;
  color: #ffffff;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  min-height: auto;
  min-width: auto;
  line-height: 1.4;
  padding: 3px 9px;
  right: auto;
  left: 14px;
  top: 14px;
}
`,

    "functions.php": `<?php
/**
 * Arka Multi-Concept Pro Theme Functions
 *
 * @package Arka_Pro
 */

if ( ! defined( 'ABSPATH' ) ) {
  exit;
}

define( 'ARKA_THEME_VERSION', '3.0.0' );
define( 'ARKA_THEME_DIR', get_template_directory() );
define( 'ARKA_THEME_URI', get_template_directory_uri() );

/**
 * 1. Theme Setup (RTL, Menus, WooCommerce, Title Tag, Thumbnails)
 */
function arka_pro_setup() {
  load_theme_textdomain( 'arka-pro', ARKA_THEME_DIR . '/languages' );

  add_theme_support( 'title-tag' );
  add_theme_support( 'post-thumbnails' );
  add_theme_support( 'custom-logo', array(
    'height'      => 100,
    'width'       => 320,
    'flex-height' => true,
    'flex-width'  => true,
  ) );
  add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );

  add_theme_support( 'woocommerce', array(
    'thumbnail_image_width' => 520,
    'single_image_width'    => 900,
    'product_grid'          => array(
      'default_rows'    => 3,
      'min_rows'        => 1,
      'default_columns' => 4,
      'min_columns'     => 1,
      'max_columns'     => 5,
    ),
  ) );
  add_theme_support( 'wc-product-gallery-zoom' );
  add_theme_support( 'wc-product-gallery-lightbox' );
  add_theme_support( 'wc-product-gallery-slider' );

  register_nav_menus( array(
    'primary' => __( 'منوی اصلی هدر آرکا', 'arka-pro' ),
    'footer'  => __( 'منوی فوتر آرکا', 'arka-pro' ),
  ) );
}
add_action( 'after_setup_theme', 'arka_pro_setup' );

/**
 * 2. Persian Digits & Toman Formatter Utilities
 */
function arka_to_fa( $input ) {
  $en = array( '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' );
  $fa = array( '۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹' );
  return str_replace( $en, $fa, (string) $input );
}

function arka_format_toman( $amount ) {
  $num = number_format( (float) $amount );
  return arka_to_fa( $num ) . ' تومان';
}

add_filter( 'woocommerce_currency_symbol', function( $symbol, $currency ) {
  if ( in_array( $currency, array( 'IRT', 'IRR', 'IRHT' ), true ) ) {
    return ' تومان';
  }
  return $symbol;
}, 10, 2 );

/**
 * 3. Enqueue Persian Google Fonts, Demo CSS & Interactive JS (Frontend + Elementor Editor/Preview)
 */
function arka_pro_enqueue_assets() {
  wp_enqueue_style(
    'arka-google-fonts',
    'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=JetBrains+Mono:wght@400;500;700&family=Lalezar&family=Markazi+Text:wght@400;600;700&family=Vazirmatn:wght@100..900&display=swap',
    array(),
    null
  );

  wp_enqueue_style( 'arka-style', get_stylesheet_uri(), array(), ARKA_THEME_VERSION );
  wp_enqueue_style( 'arka-demos', ARKA_THEME_URI . '/assets/css/arka-demos.css', array( 'arka-style', 'arka-google-fonts' ), ARKA_THEME_VERSION );

  if ( is_rtl() ) {
    wp_enqueue_style( 'arka-rtl', ARKA_THEME_URI . '/rtl.css', array( 'arka-demos' ), ARKA_THEME_VERSION );
  }

  wp_enqueue_script(
    'arka-frontend',
    ARKA_THEME_URI . '/assets/js/arka-frontend.js',
    array( 'jquery' ),
    ARKA_THEME_VERSION,
    true
  );

  wp_localize_script( 'arka-frontend', 'ArkaWP', array(
    'ajaxUrl'  => admin_url( 'admin-ajax.php' ),
    'themeUri' => ARKA_THEME_URI,
    'isWoo'    => class_exists( 'WooCommerce' ) ? 1 : 0,
    'cartUrl'  => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#',
    'nonce'    => wp_create_nonce( 'arka_ajax_nonce' ),
  ) );
}
add_action( 'wp_enqueue_scripts', 'arka_pro_enqueue_assets', 99 );
add_action( 'elementor/frontend/after_enqueue_styles', 'arka_pro_enqueue_assets', 99 );
add_action( 'elementor/preview/enqueue_styles', 'arka_pro_enqueue_assets', 99 );
add_action( 'elementor/editor/before_enqueue_scripts', 'arka_pro_enqueue_assets', 99 );

/**
 * 4. WooCommerce AJAX Mini-Cart Fragment
 */
add_filter( 'woocommerce_add_to_cart_fragments', function( $fragments ) {
  if ( ! function_exists( 'WC' ) || ! WC()->cart ) {
    return $fragments;
  }
  $count = WC()->cart->get_cart_contents_count();
  $fragments['span.arka-cart-count'] = '<span class="arka-cart-count">' . arka_to_fa( $count ) . '</span>';
  $fragments['span.arka-cart-total'] = '<span class="arka-cart-total">' . arka_to_fa( wp_strip_all_tags( WC()->cart->get_cart_total() ) ) . '</span>';
  return $fragments;
} );

/**
 * 5. Elementor Theme Builder, Persian Fonts, Flexbox Containers & Custom Widgets
 */
add_action( 'after_switch_theme', function() {
  if ( get_option( 'elementor_experiment-container' ) !== 'active' ) {
    update_option( 'elementor_experiment-container', 'active' );
  }
  if ( get_option( 'elementor_experiment-nested-elements' ) !== 'active' ) {
    update_option( 'elementor_experiment-nested-elements', 'active' );
  }
} );

add_filter( 'elementor/fonts/groups', function( $font_groups ) {
  $font_groups['arka_fonts'] = __( 'فونت‌های فارسی و نمایشی آرکا', 'arka-pro' );
  return $font_groups;
} );

add_filter( 'elementor/fonts/additional_fonts', function( $additional_fonts ) {
  $additional_fonts['Vazirmatn']          = 'arka_fonts';
  $additional_fonts['Lalezar']            = 'arka_fonts';
  $additional_fonts['Amiri']              = 'arka_fonts';
  $additional_fonts['Markazi Text']       = 'arka_fonts';
  $additional_fonts['Cormorant Garamond'] = 'arka_fonts';
  $additional_fonts['JetBrains Mono']     = 'arka_fonts';
  return $additional_fonts;
} );

add_action( 'elementor/theme/register_locations', function( $elementor_theme_manager ) {
  $elementor_theme_manager->register_all_core_location();
} );

add_action( 'elementor/elements/categories_registered', function( $elements_manager ) {
  $elements_manager->add_category(
    'arka-studio',
    array(
      'title' => __( 'آرکا استودیو (المنتور حرفه‌ای)', 'arka-pro' ),
      'icon'  => 'fa fa-plug',
    )
  );
} );

add_action( 'elementor/widgets/register', function( $widgets_manager ) {
  $widget_files = array(
    'class-arka-header-widget.php'             => 'Arka_Header_Widget',
    'class-arka-hero-widget.php'               => 'Arka_Hero_Widget',
    'class-arka-stories-widget.php'            => 'Arka_Stories_Widget',
    'class-arka-woo-products-widget.php'       => 'Arka_Woo_Products_Widget',
    'class-arka-banners-categories-widget.php' => 'Arka_Banners_Categories_Widget',
    'class-arka-interactive-tools-widget.php'  => 'Arka_Interactive_Tools_Widget',
    'class-arka-editorial-list-widget.php'     => 'Arka_Editorial_List_Widget',
    'class-arka-showcase-sections-widget.php'  => 'Arka_Showcase_Sections_Widget',
    'class-arka-footer-widget.php'             => 'Arka_Footer_Widget',
  );

  foreach ( $widget_files as $file => $class_name ) {
    $path = ARKA_THEME_DIR . '/inc/elementor-widgets/' . $file;
    if ( file_exists( $path ) ) {
      require_once $path;
      if ( class_exists( $class_name ) ) {
        $widgets_manager->register( new $class_name() );
      }
    }
  }
} );

/**
 * 6. Load One-Click Elementor & WooCommerce Demo Importer
 */
require_once ARKA_THEME_DIR . '/inc/demo-importer.php';
`,

    "header.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
?><!doctype html>
<html <?php language_attributes(); ?> dir="rtl">
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
</head>
<body <?php body_class( 'rtl' ); ?>>
<?php wp_body_open(); ?>
<?php
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'header' ) ) :
  if ( ! is_page_template( 'page-elementor-canvas.php' ) && ! get_post_meta( get_the_ID(), '_arka_hide_default_chrome', true ) ) :
?>
<header class="arka-default-header" style="background:#ffffff;border-bottom:1px solid #e4e4e7;padding:14px 24px;">
  <div style="max-width:1360px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:20px;">
    <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="font-weight:900;font-size:20px;color:#171416;text-decoration:none;">
      <?php bloginfo( 'name' ); ?>
    </a>
    <nav style="display:flex;gap:18px;font-size:13px;font-weight:700;">
      <?php
      wp_nav_menu( array(
        'theme_location' => 'primary',
        'container'      => false,
        'fallback_cb'    => false,
        'items_wrap'     => '<ul style="display:flex;gap:18px;list-style:none;margin:0;padding:0;">%3$s</ul>',
      ) );
      ?>
    </nav>
    <?php if ( function_exists( 'WC' ) ) : ?>
      <a href="<?php echo esc_url( wc_get_cart_url() ); ?>" style="padding:8px 14px;border-radius:10px;background:#171416;color:#fff;font-size:12px;font-weight:700;text-decoration:none;">
        سبد خرید (<span class="arka-cart-count"><?php echo arka_to_fa( WC()->cart ? WC()->cart->get_cart_contents_count() : 0 ); ?></span>)
      </a>
    <?php endif; ?>
  </div>
</header>
<?php
  endif;
endif;
`,

    "footer.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'footer' ) ) :
  if ( ! is_page_template( 'page-elementor-canvas.php' ) && ! get_post_meta( get_the_ID(), '_arka_hide_default_chrome', true ) ) :
?>
<footer class="arka-default-footer" style="background:#141416;color:#a1a1aa;padding:36px 24px;font-size:12px;text-align:center;">
  <div style="max-width:1360px;margin:0 auto;">
    <p style="margin:0;"><?php bloginfo( 'name' ); ?> · تمامی حقوق محفوظ است.</p>
  </div>
</footer>
<?php
  endif;
endif;
wp_footer();
?>
</body>
</html>
`,

    "index.php": `<?php
get_header();
?>
<main id="primary" class="site-main" style="max-width:1360px;margin:0 auto;padding:24px 16px;">
  <?php
  if ( have_posts() ) :
    while ( have_posts() ) :
      the_post();
      the_content();
    endwhile;
  else :
    echo '<p>محتوایی برای نمایش یافت نشد.</p>';
  endif;
  ?>
</main>
<?php
get_footer();
`,

    "page.php": `<?php
get_header();
while ( have_posts() ) :
  the_post();
  the_content();
endwhile;
get_footer();
`,

    "page-elementor-canvas.php": `<?php
/**
 * Template Name: بوم کامل المنتور آرکا (بدون هدر/فوتر پیش‌فرض)
 * Template Post Type: page, post
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
$arka_demo = get_post_meta( get_the_ID(), '_arka_demo_key', true );
$extra_cls = $arka_demo ? 'rtl arka-canvas-page arka-demo-' . sanitize_html_class( $arka_demo ) : 'rtl arka-canvas-page';
?><!doctype html>
<html <?php language_attributes(); ?> dir="rtl">
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <?php wp_head(); ?>
</head>
<body <?php body_class( $extra_cls ); ?>>
<?php wp_body_open(); ?>
<?php
while ( have_posts() ) :
  the_post();
  the_content();
endwhile;
wp_footer();
?>
</body>
</html>
`,

    "woocommerce.php": `<?php
get_header();
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'archive' ) ) :
?>
<main class="arka-woo-container" style="max-width:1360px;margin:0 auto;padding:32px 20px;">
  <?php woocommerce_content(); ?>
</main>
<?php
endif;
get_footer();
`,

    "woocommerce/archive-product.php": `<?php
defined( 'ABSPATH' ) || exit;
get_header( 'shop' );
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'archive' ) ) :
?>
<main class="arka-woo-archive" style="max-width:1360px;margin:0 auto;padding:32px 20px;direction:rtl;">
  <header style="margin-bottom:24px;border-bottom:1px solid #e2e8f0;padding-bottom:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
    <h1 style="font-size:24px;font-weight:900;margin:0;color:#0f172a;"><?php woocommerce_page_title(); ?></h1>
    <?php woocommerce_catalog_ordering(); ?>
  </header>
  <?php
  if ( woocommerce_product_loop() ) {
    woocommerce_product_loop_start();
    if ( wc_get_loop_prop( 'total' ) ) {
      while ( have_posts() ) {
        the_post();
        wc_get_template_part( 'content', 'product' );
      }
    }
    woocommerce_product_loop_end();
    do_action( 'woocommerce_after_shop_loop' );
  } else {
    do_action( 'woocommerce_no_products_found' );
  }
  ?>
</main>
<?php
endif;
get_footer( 'shop' );
`,

    "woocommerce/single-product.php": `<?php
defined( 'ABSPATH' ) || exit;
get_header( 'shop' );
if ( ! function_exists( 'elementor_theme_do_location' ) || ! elementor_theme_do_location( 'single' ) ) :
?>
<main class="arka-woo-single" style="max-width:1360px;margin:0 auto;padding:36px 20px;direction:rtl;">
  <?php
  while ( have_posts() ) :
    the_post();
    wc_get_template_part( 'content', 'single-product' );
  endwhile;
  ?>
</main>
<?php
endif;
get_footer( 'shop' );
`,

    "README-FA.txt": `====================================================================
قالب وردپرس چندمنظوره آرکا پرو (Arka Multi-Concept Pro v3.0)
کاملاً سازگار با المنتور (Elementor) و ووکامرس (WooCommerce)
طراحی ۱۰۰٪ منطبق با پیش‌نمایش و ویرایش کامل تمامی بخش‌ها در المنتور
====================================================================

۱. نصب قالب در وردپرس:
- وارد پیشخوان وردپرس > نمایش > پوسته‌ها > افزودن پوسته > بارگذاری پوسته شوید.
- همین فایل zip (arka-wp-theme.zip) را آپلود و فعال کنید.

۲. افزونه‌های پیشنهادی:
- Elementor (رایگان یا پرو)
- WooCommerce (برای فروشگاه، سبد خرید، پرداخت و محصولات)

۳. درون‌ریزی هر ۶ دمو با یک کلیک (تماماً قابل ویرایش در المنتور):
- پس از فعال‌سازی قالب، در پیشخوان به مسیر زیر بروید:
  «نمایش > دموهای آرکا (المنتور)»
- هر کدام از ۶ دموی زیر را با ۱ کلیک وارد کنید:
  1) آرکا بیوتی استور (لوازم آرایشی - هدر دو ردیفه، برندها، کاروسل هیرو، شگفت‌انگیزها، سوآچ رنگ و روتین‌ساز)
  2) آرکا مال دیجیتال (هدر IT آبی رویال، کاروسل هیرو، تخفیف داغ، کارت ۴ خطی لپ‌تاپ، اقساط و مجله)
  3) خانه زیبایی آرکا (هدر کپسولی، قوس آرکا، مارکی کج، خدمات آکاردئونی تیره، قبل و بعد، تیم، تعرفه و رزرواسیون)
  4) طلا و جواهری آرکا (تابلو نرخ، تالار لاجوردی، تذهیب، ترنج ۷گانه، محاسبه‌گر فاکتور اتحادیه، پس‌انداز و عروس)
  5) داروخانه و کلینیک آرکا (نوار مجوز و اورژانس، پذیرش نسخه، کد IRC، یادآور دارو و BMI)
  6) کافه و رُستری تخصصی آرکا (هدر وسط‌چین، هیرو روزنامه‌ای تمام‌صفحه، انتخاب وزن/آسیاب زنده، آزمایشگاه V60 و منوی خط‌نقطه‌ای)
`,
  };
}
