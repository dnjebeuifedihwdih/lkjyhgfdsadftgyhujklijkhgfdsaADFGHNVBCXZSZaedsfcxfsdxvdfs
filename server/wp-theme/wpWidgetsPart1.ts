export function getWpWidgetsPart1(): Record<string, string> {
  return {
    "inc/elementor-widgets/class-arka-header-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Header_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-header'; }
  public function get_title() { return 'هدر و ناوبری اختصاصی آرکا (۶ طرح پیش‌نمایش)'; }
  public function get_icon() { return 'eicon-nav-menu'; }
  public function get_categories() { return array( 'arka-studio' ); }

  protected function register_controls() {
    $this->start_controls_section( 'sec_layout', array( 'label' => 'طرح کلی هدر و نوار بالا' ) );
    $this->add_control( 'demo_theme', array(
      'label' => 'طرح هدر (مطابق پیش‌نمایش)', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics',
      'options' => array(
        'cosmetics' => 'آرایشی آرکا (دو ردیفه مدرن + سرچ کپسولی)',
        'digital'   => 'دیجیتال آرکا مال (نوار آبی + نشان IT + سبد عددی)',
        'beauty'    => 'خانه زیبایی آرکا (هدر کپسولی شناور + منوی تمام‌صفحه)',
        'gold'      => 'طلا و جواهر آرکا (تابلو نرخ لحظه‌ای + تالار لاجوردی تیز)',
        'pharmacy'  => 'داروخانه آرکا (نوار مجوز و ۱۱۵ + هدر بالینی)',
        'cafe'      => 'کافه رُستری آرکا (لوگوی وسط‌چین ۳ ستونه + خط‌تیره)',
      ),
    ) );
    $this->add_control( 'show_promo', array( 'label' => 'نمایش نوار اطلاع‌رسانی / نرخ / مجوز بالا', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
    $this->add_control( 'promo_text', array( 'label' => 'متن اصلی نوار بالا', 'type' => Controls_Manager::TEXT, 'default' => 'ارسال رایگان سفارش‌های بالای ۱٬۸۰۰٬۰۰۰ تومان' ) );
    $this->add_control( 'promo_extra_1', array( 'label' => 'بخش دوم نوار بالا (مثقال / شماره پروانه / دکمه)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'promo_extra_2', array( 'label' => 'بخش سوم نوار بالا (کد صنفی / اورژانس)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'promo_cta_url', array( 'label' => 'لینک دکمه نوار بالا', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#tools' ) ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_brand', array( 'label' => 'لوگو، جستجو و دکمه‌ها' ) );
    $this->add_control( 'logo_image', array( 'label' => 'تصویر لوگو (اختیاری)', 'type' => Controls_Manager::MEDIA ) );
    $this->add_control( 'logo_text', array( 'label' => 'نام برند', 'type' => Controls_Manager::TEXT, 'default' => 'آرکا' ) );
    $this->add_control( 'logo_sub', array( 'label' => 'نشان لاتین یا توضیح کنار لوگو', 'type' => Controls_Manager::TEXT, 'default' => 'ARKA' ) );
    $this->add_control( 'show_search', array( 'label' => 'نمایش نوار جستجو', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
    $this->add_control( 'search_placeholder', array( 'label' => 'متن راهنمای جستجو', 'type' => Controls_Manager::TEXT, 'default' => 'دنبال چی هستی؟' ) );
    $this->add_control( 'show_account', array( 'label' => 'نمایش دکمه حساب کاربری / مشاوره', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
    $this->add_control( 'account_text', array( 'label' => 'متن دکمه اول (حساب / مشاوره)', 'type' => Controls_Manager::TEXT, 'default' => 'حساب کاربری' ) );
    $this->add_control( 'account_url', array( 'label' => 'لینک دکمه اول', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#account' ) ) );
    $this->add_control( 'show_cart', array( 'label' => 'نمایش دکمه سبد خرید / CTA اصلی', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
    $this->add_control( 'cta_text', array( 'label' => 'متن دکمه اصلی هدر (سبد / وقت مشاوره / استایل‌یاب)', 'type' => Controls_Manager::TEXT, 'default' => 'سبد خرید' ) );
    $this->add_control( 'cta_url', array( 'label' => 'لینک دکمه اصلی هدر', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#cart' ) ) );
    $this->add_control( 'cat_btn_text', array( 'label' => 'عنوان دکمه دسته‌بندی‌ها در ساب‌منو', 'type' => Controls_Manager::TEXT, 'default' => 'دسته‌بندی‌ها' ) );
    $this->add_control( 'subnav_note', array( 'label' => 'یادداشت سمت چپ ساب‌منو', 'type' => Controls_Manager::TEXT, 'default' => 'ارسال رایگان سفارش‌های بالای ۱٬۸۰۰٬۰۰۰ تومان' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_menu', array( 'label' => 'آیتم‌های منو (قابل جابه‌جایی)' ) );
    $rep = new Repeater();
    $rep->add_control( 'label', array( 'label' => 'عنوان لینک', 'type' => Controls_Manager::TEXT, 'default' => 'فروشگاه' ) );
    $rep->add_control( 'url', array( 'label' => 'آدرس لینک', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $this->add_control( 'menu_items', array(
      'label' => 'لینک‌های ناوبری', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'label' => 'فروشگاه', 'url' => array( 'url' => '#products' ) ),
        array( 'label' => 'شگفت‌انگیزها', 'url' => array( 'url' => '#offers' ) ),
        array( 'label' => 'روتین پوستی', 'url' => array( 'url' => '#tools' ) ),
        array( 'label' => 'تماس با ما', 'url' => array( 'url' => '#footer' ) ),
      ),
      'title_field' => '{{{ label }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌بندی و تایپوگرافی', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'promo_bg', array( 'label' => 'پس‌زمینه نوار بالا', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->add_control( 'promo_color', array( 'label' => 'رنگ متن نوار بالا', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'header_bg', array( 'label' => 'پس‌زمینه هدر', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'header_text', array( 'label' => 'رنگ متن هدر', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ تاکید / برند', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->add_control( 'cta_bg', array( 'label' => 'پس‌زمینه دکمه اصلی', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'cta_color', array( 'label' => 'رنگ متن دکمه اصلی', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'nav_typography', 'selector' => '{{WRAPPER}} .arka-hd-navlist a, {{WRAPPER}} .arka-hd-beauty-pill nav a',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $demo = ! empty( $s['demo_theme'] ) ? $s['demo_theme'] : 'cosmetics';
    $cart_url = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#cart';
    $cart_count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
    $fa = function( $v ) { return function_exists( 'arka_to_fa' ) ? arka_to_fa( $v ) : $v; };
    $this->add_inline_editing_attributes( 'logo_text', 'none' );
    $this->add_inline_editing_attributes( 'promo_text', 'none' );
    $this->add_inline_editing_attributes( 'subnav_note', 'none' );
    ?>

    <?php if ( 'beauty' === $demo ) : ?>
      <div class="arka-w arka-demo-beauty arka-hd-beauty-wrap">
        <header class="arka-hd-beauty-pill" style="background:<?php echo esc_attr( $s['header_bg'] ); ?>;color:<?php echo esc_attr( $s['header_text'] ); ?>;">
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="font-beauty-display" style="font-size:24px;color:<?php echo esc_attr( $s['header_text'] ); ?>;white-space:nowrap;">
            <?php echo esc_html( $s['logo_text'] ); ?>
          </a>
          <nav style="display:flex;align-items:center;gap:22px;font-size:13px;font-weight:700;overflow-x:auto;">
            <?php foreach ( (array) $s['menu_items'] as $item ) : ?>
              <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>" style="white-space:nowrap;"><?php echo esc_html( $item['label'] ); ?></a>
            <?php endforeach; ?>
          </nav>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <?php if ( ! empty( $s['cta_text'] ) ) : ?>
              <a href="<?php echo esc_url( $s['cta_url']['url'] ?? '#beauty-booking' ); ?>" class="arka-btn" style="padding:8px 16px;border-radius:999px;background:<?php echo esc_attr( $s['cta_bg'] ); ?>;color:<?php echo esc_attr( $s['cta_color'] ); ?>;font-size:12px;">
                ✦ <?php echo esc_html( $s['cta_text'] ); ?>
              </a>
            <?php endif; ?>
            <button type="button" class="arka-open-beauty-menu" aria-label="منو" style="width:38px;height:38px;border-radius:999px;border:1px solid rgba(26,15,20,0.22);background:transparent;font-size:15px;">☰</button>
          </div>
        </header>
      </div>
      <div class="arka-beauty-menu-modal" style="display:none;position:fixed;inset:0;z-index:99991;background:#1A0F14;color:#F4EBDD;padding:36px;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="font-beauty-display" style="font-size:26px;color:#F6A87C;"><?php echo esc_html( $s['logo_text'] ); ?></span>
          <button type="button" class="arka-close-beauty-menu" style="width:42px;height:42px;border-radius:999px;border:1px solid rgba(255,255,255,0.3);background:none;color:#fff;font-size:18px;">✕</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px;max-width:720px;margin:auto 0;">
          <?php foreach ( (array) $s['menu_items'] as $item ) : ?>
            <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>" class="font-beauty-display arka-close-beauty-menu" style="font-size:44px;color:#F4EBDD;"><?php echo esc_html( $item['label'] ); ?></a>
          <?php endforeach; ?>
        </div>
        <div style="font-size:12px;opacity:0.7;"><?php echo esc_html( $s['subnav_note'] ); ?></div>
      </div>

    <?php elseif ( 'gold' === $demo ) : ?>
      <div class="arka-w arka-demo-gold">
        <?php if ( 'yes' === $s['show_promo'] ) : ?>
          <div style="background:#051118;border-bottom:1px solid rgba(201,162,75,0.28);padding:8px 20px;font-size:12px;color:rgba(245,239,226,0.9);">
            <div class="arka-container" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:0;">
              <div style="display:flex;flex-wrap:wrap;gap:16px;">
                <span><?php echo esc_html( $s['promo_text'] ); ?></span>
                <?php if ( ! empty( $s['promo_extra_1'] ) ) : ?>
                  <span style="opacity:0.3;">|</span>
                  <span style="color:#2BA8A0;font-weight:700;"><?php echo esc_html( $s['promo_extra_1'] ); ?></span>
                <?php endif; ?>
              </div>
              <?php if ( ! empty( $s['promo_extra_2'] ) ) : ?>
                <span style="font-size:11px;color:rgba(231,207,142,0.8);"><?php echo esc_html( $s['promo_extra_2'] ); ?></span>
              <?php endif; ?>
            </div>
          </div>
        <?php endif; ?>
        <header class="arka-hd-sticky" style="background:<?php echo esc_attr( $s['header_bg'] ); ?>;color:<?php echo esc_attr( $s['header_text'] ); ?>;border-bottom:1px solid rgba(201,162,75,0.32);">
          <div class="arka-hd-row" style="padding:16px 20px;">
            <div style="display:flex;align-items:center;gap:16px;">
              <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="font-gold-display" style="font-size:28px;font-weight:700;color:#E7CF8E;">
                <?php echo esc_html( $s['logo_text'] ); ?>
              </a>
              <?php if ( ! empty( $s['logo_sub'] ) ) : ?>
                <span class="font-latin-serif" style="font-style:italic;font-size:12px;color:rgba(201,162,75,0.75);border-right:1px solid rgba(201,162,75,0.3);padding-right:14px;">
                  <?php echo esc_html( $s['logo_sub'] ); ?>
                </span>
              <?php endif; ?>
            </div>
            <nav style="display:flex;align-items:center;gap:26px;font-size:12px;font-weight:700;overflow-x:auto;">
              <?php foreach ( (array) $s['menu_items'] as $item ) : ?>
                <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>" style="opacity:0.86;white-space:nowrap;"><?php echo esc_html( $item['label'] ); ?></a>
              <?php endforeach; ?>
            </nav>
            <?php if ( ! empty( $s['cta_text'] ) ) : ?>
              <a href="<?php echo esc_url( $s['cta_url']['url'] ?? '#gold-consult' ); ?>" class="arka-btn" style="padding:10px 20px;border-radius:0;background:<?php echo esc_attr( $s['cta_bg'] ); ?>;color:<?php echo esc_attr( $s['cta_color'] ); ?>;border:1px solid #C9A24B;font-size:12px;">
                <?php echo esc_html( $s['cta_text'] ); ?>
              </a>
            <?php endif; ?>
          </div>
        </header>
      </div>

    <?php elseif ( 'cafe' === $demo ) : ?>
      <header class="arka-w arka-demo-cafe arka-hd-sticky arka-hd-cafe" style="background:<?php echo esc_attr( $s['header_bg'] ); ?>;color:<?php echo esc_attr( $s['header_text'] ); ?>;">
        <div class="arka-hd-cafe-grid">
          <nav style="display:flex;align-items:center;gap:22px;font-size:12px;font-weight:700;overflow-x:auto;">
            <?php foreach ( array_slice( (array) $s['menu_items'], 0, 2 ) as $item ) : ?>
              <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>" style="white-space:nowrap;"><?php echo esc_html( $item['label'] ); ?></a>
            <?php endforeach; ?>
          </nav>
          <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="font-classic-display" style="font-size:28px;font-weight:700;text-align:center;color:<?php echo esc_attr( $s['header_text'] ); ?>;white-space:nowrap;">
            <?php echo esc_html( $s['logo_text'] ); ?>
          </a>
          <div style="display:flex;align-items:center;justify-content:flex-end;gap:20px;font-size:12px;font-weight:700;">
            <?php foreach ( array_slice( (array) $s['menu_items'], 2, 2 ) as $item ) : ?>
              <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>" style="white-space:nowrap;"><?php echo esc_html( $item['label'] ); ?></a>
            <?php endforeach; ?>
            <?php if ( 'yes' === $s['show_cart'] ) : ?>
              <a href="<?php echo esc_url( $cart_url ); ?>" style="color:#243A2E;font-weight:800;white-space:nowrap;">
                🛍 <?php echo esc_html( $s['cta_text'] ?: 'کیسه خرید' ); ?> (<span class="arka-cart-count"><?php echo esc_html( $fa( $cart_count ) ); ?></span>)
              </a>
            <?php endif; ?>
          </div>
        </div>
      </header>

    <?php elseif ( 'pharmacy' === $demo ) : ?>
      <div class="arka-w arka-demo-pharmacy arka-hd-sticky">
        <?php if ( 'yes' === $s['show_promo'] ) : ?>
          <div style="background:<?php echo esc_attr( $s['promo_bg'] ); ?>;color:<?php echo esc_attr( $s['promo_color'] ); ?>;padding:8px 20px;font-size:12px;">
            <div class="arka-container" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding:0;">
              <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
                <span style="color:#A7F3D0;font-weight:800;">✓ <?php echo esc_html( $s['promo_text'] ); ?></span>
                <?php if ( ! empty( $s['promo_extra_1'] ) ) : ?><span style="opacity:0.4;">|</span><span style="opacity:0.88;"><?php echo esc_html( $s['promo_extra_1'] ); ?></span><?php endif; ?>
              </div>
              <?php if ( ! empty( $s['promo_extra_2'] ) ) : ?><span><?php echo esc_html( $s['promo_extra_2'] ); ?></span><?php endif; ?>
            </div>
          </div>
        <?php endif; ?>
        <header style="background:<?php echo esc_attr( $s['header_bg'] ); ?>;color:<?php echo esc_attr( $s['header_text'] ); ?>;border-bottom:1px solid rgba(10,53,44,0.14);">
          <div class="arka-hd-row">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="font-size:18px;font-weight:900;color:<?php echo esc_attr( $s['header_text'] ); ?>;white-space:nowrap;">
              <?php echo esc_html( $s['logo_text'] ); ?>
            </a>
            <nav style="display:flex;align-items:center;gap:22px;font-size:12px;font-weight:700;overflow-x:auto;">
              <?php foreach ( (array) $s['menu_items'] as $item ) : ?>
                <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>" style="white-space:nowrap;opacity:0.85;"><?php echo esc_html( $item['label'] ); ?></a>
              <?php endforeach; ?>
            </nav>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
              <?php if ( 'yes' === $s['show_account'] && ! empty( $s['account_text'] ) ) : ?>
                <a href="<?php echo esc_url( $s['account_url']['url'] ?? '#pharmacy-tools' ); ?>" class="arka-btn" style="padding:8px 14px;border-radius:8px;border:1px solid rgba(10,53,44,0.22);background:transparent;color:#0A352C;font-size:12px;">
                  💬 <?php echo esc_html( $s['account_text'] ); ?>
                </a>
              <?php endif; ?>
              <?php if ( 'yes' === $s['show_cart'] ) : ?>
                <a href="<?php echo esc_url( $cart_url ); ?>" class="arka-btn" style="padding:8px 16px;border-radius:8px;background:<?php echo esc_attr( $s['cta_bg'] ); ?>;color:<?php echo esc_attr( $s['cta_color'] ); ?>;font-size:12px;">
                  🛍 سبد سفارش (<span class="arka-cart-count"><?php echo esc_html( $fa( $cart_count ) ); ?></span>)
                </a>
              <?php endif; ?>
            </div>
          </div>
        </header>
      </div>

    <?php else :
      /* Cosmetics & Digital 2-Row Storefront Headers */
      $is_dig = ( 'digital' === $demo );
    ?>
      <div class="arka-w arka-demo-<?php echo esc_attr( $demo ); ?> arka-hd-sticky">
        <?php if ( 'yes' === $s['show_promo'] && ! empty( $s['promo_text'] ) ) : ?>
          <div class="arka-hd-topbar" style="background:<?php echo $is_dig ? 'linear-gradient(to left,#0A34A8,#1E63F5)' : esc_attr( $s['promo_bg'] ); ?>;color:<?php echo esc_attr( $s['promo_color'] ); ?>;text-align:center;">
            <?php if ( $is_dig ) : ?>
              <a href="<?php echo esc_url( $s['promo_cta_url']['url'] ?? '#tools' ); ?>" style="display:inline-flex;align-items:center;gap:6px;padding:4px 16px;border-radius:999px;background:#fff;color:#1653E0;font-size:11px;font-weight:900;">
                <?php echo esc_html( $s['promo_text'] ); ?> ‹
              </a>
            <?php else : ?>
              <?php echo esc_html( $s['promo_text'] ); ?>
            <?php endif; ?>
          </div>
        <?php endif; ?>

        <header style="background:<?php echo esc_attr( $s['header_bg'] ); ?>;color:<?php echo esc_attr( $s['header_text'] ); ?>;border-bottom:1px solid #e4e4e7;">
          <div class="arka-hd-row">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" style="display:flex;align-items:center;gap:8px;white-space:nowrap;flex-shrink:0;">
              <?php if ( ! empty( $s['logo_image']['url'] ) ) : ?>
                <img src="<?php echo esc_url( $s['logo_image']['url'] ); ?>" alt="<?php echo esc_attr( $s['logo_text'] ); ?>" style="height:34px;width:auto;">
              <?php elseif ( $is_dig ) : ?>
                <span style="width:32px;height:32px;border-radius:8px;background:#1653E0;color:#fff;font-weight:900;font-size:12px;display:inline-flex;align-items:center;justify-content:center;">IT</span>
                <span style="font-size:18px;font-weight:900;color:#0C1F4A;"><?php echo esc_html( $s['logo_text'] ); ?></span>
              <?php else : ?>
                <span class="font-classic-display" style="font-size:28px;font-weight:900;color:#171416;"><?php echo esc_html( $s['logo_text'] ); ?></span>
                <span class="font-latin-serif" style="font-size:11px;letter-spacing:0.18em;color:#a1a1aa;"><?php echo esc_html( $s['logo_sub'] ); ?></span>
              <?php endif; ?>
            </a>

            <?php if ( 'yes' === $s['show_search'] ) : ?>
              <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-hd-search">
                <input type="search" name="s" placeholder="<?php echo esc_attr( $s['search_placeholder'] ); ?>" value="<?php echo esc_attr( get_search_query() ); ?>">
                <?php if ( class_exists( 'WooCommerce' ) ) : ?><input type="hidden" name="post_type" value="product"><?php endif; ?>
                <button type="submit" style="background:<?php echo esc_attr( $s['cta_bg'] ); ?>;">جستجو</button>
              </form>
            <?php endif; ?>

            <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
              <?php if ( 'yes' === $s['show_account'] ) : ?>
                <a href="<?php echo esc_url( $s['account_url']['url'] ?? '#account' ); ?>" class="arka-btn" style="padding:8px 14px;border-radius:11px;font-size:12px;<?php echo $is_dig ? 'border:1px solid #e2e8f0;background:#fff;' : 'background:transparent;'; ?>">
                  👤 <?php echo esc_html( $s['account_text'] ); ?>
                </a>
              <?php endif; ?>
              <?php if ( 'yes' === $s['show_cart'] ) : ?>
                <a href="<?php echo esc_url( $cart_url ); ?>" class="arka-btn" style="padding:8px 14px;border-radius:11px;background:#F4F3F5;color:#171416;font-size:12px;">
                  🛍 <?php echo $is_dig ? '' : esc_html( $s['cta_text'] ) . ' '; ?>
                  <span class="arka-cart-count" style="padding:2px 7px;border-radius:999px;background:<?php echo $is_dig ? '#E11D48' : 'transparent'; ?>;color:<?php echo $is_dig ? '#fff' : '#9F1239'; ?>;font-weight:900;"><?php echo esc_html( $fa( $cart_count ) ); ?></span>
                </a>
              <?php endif; ?>
            </div>
          </div>

          <nav class="arka-hd-subnav">
            <div class="arka-container" style="display:flex;align-items:center;justify-content:space-between;">
              <ul class="arka-hd-navlist" style="margin:0;padding:0;">
                <li><a href="#categories" style="padding:5px 12px;border-radius:8px;background:#F4F3F5;font-weight:800;">☰ <?php echo esc_html( $s['cat_btn_text'] ?: 'دسته‌بندی‌ها' ); ?></a></li>
                <?php foreach ( (array) $s['menu_items'] as $item ) : ?>
                  <li><a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>"><?php echo esc_html( $item['label'] ); ?></a></li>
                <?php endforeach; ?>
              </ul>
              <?php if ( ! empty( $s['subnav_note'] ) ) : ?>
                <span style="font-size:11px;color:#71717a;white-space:nowrap;"><?php echo esc_html( $s['subnav_note'] ); ?></span>
              <?php endif; ?>
            </div>
          </nav>
        </header>
      </div>
    <?php endif;
  }

  protected function content_template() {
    ?>
    <#
    var d = settings.demo_theme || 'cosmetics';
    var isDig = ( 'digital' === d );
    view.addInlineEditingAttributes( 'logo_text', 'none' );
    view.addInlineEditingAttributes( 'promo_text', 'none' );
    view.addInlineEditingAttributes( 'subnav_note', 'none' );
    if ( 'beauty' === d ) { #>
      <div class="arka-w arka-demo-beauty arka-hd-beauty-wrap" style="position:relative;">
        <header class="arka-hd-beauty-pill" style="background:{{ settings.header_bg }};color:{{ settings.header_text }};">
          <span {{{ view.getRenderAttributeString( 'logo_text' ) }}} class="font-beauty-display" style="font-size:24px;color:{{ settings.header_text }};">{{{ settings.logo_text }}}</span>
          <nav style="display:flex;align-items:center;gap:22px;font-size:13px;font-weight:700;">
            <# _.each( settings.menu_items || [], function(it) { #><span>{{ it.label }}</span><# }); #>
          </nav>
          <span class="arka-btn" style="padding:8px 16px;border-radius:999px;background:{{ settings.cta_bg }};color:{{ settings.cta_color }};font-size:12px;">✦ {{ settings.cta_text }}</span>
        </header>
      </div>
    <# } else if ( 'gold' === d ) { #>
      <div class="arka-w arka-demo-gold">
        <# if ( 'yes' === settings.show_promo ) { #>
          <div style="background:#051118;border-bottom:1px solid rgba(201,162,75,0.28);padding:8px 20px;font-size:12px;color:rgba(245,239,226,0.9);">
            <div class="arka-container" style="display:flex;justify-content:space-between;padding:0;">
              <span {{{ view.getRenderAttributeString( 'promo_text' ) }}}>{{{ settings.promo_text }}}</span>
              <span style="color:#2BA8A0;font-weight:700;">{{ settings.promo_extra_1 }}</span>
            </div>
          </div>
        <# } #>
        <header style="background:{{ settings.header_bg }};color:{{ settings.header_text }};border-bottom:1px solid rgba(201,162,75,0.32);">
          <div class="arka-hd-row" style="padding:16px 20px;">
            <span {{{ view.getRenderAttributeString( 'logo_text' ) }}} class="font-gold-display" style="font-size:28px;font-weight:700;color:#E7CF8E;">{{{ settings.logo_text }}}</span>
            <nav style="display:flex;gap:24px;font-size:12px;font-weight:700;">
              <# _.each( settings.menu_items || [], function(it) { #><span>{{ it.label }}</span><# }); #>
            </nav>
            <span class="arka-btn" style="padding:10px 20px;background:{{ settings.cta_bg }};color:{{ settings.cta_color }};border:1px solid #C9A24B;font-size:12px;">{{ settings.cta_text }}</span>
          </div>
        </header>
      </div>
    <# } else if ( 'cafe' === d ) { #>
      <header class="arka-w arka-demo-cafe arka-hd-cafe" style="background:{{ settings.header_bg }};color:{{ settings.header_text }};">
        <div class="arka-hd-cafe-grid">
          <nav style="display:flex;gap:22px;font-size:12px;font-weight:700;">
            <# _.each( (settings.menu_items || []).slice(0,2), function(it) { #><span>{{ it.label }}</span><# }); #>
          </nav>
          <span {{{ view.getRenderAttributeString( 'logo_text' ) }}} class="font-classic-display" style="font-size:28px;font-weight:700;text-align:center;">{{{ settings.logo_text }}}</span>
          <div style="display:flex;justify-content:flex-end;gap:18px;font-size:12px;font-weight:700;">
            <span>🛍 {{ settings.cta_text }} (۰)</span>
          </div>
        </div>
      </header>
    <# } else { #>
      <div class="arka-w">
        <# if ( 'yes' === settings.show_promo && settings.promo_text ) { #>
          <div class="arka-hd-topbar" style="background:{{ settings.promo_bg || '#0A352C' }};color:{{ settings.promo_color || '#fff' }};text-align:center;">
            <span {{{ view.getRenderAttributeString( 'promo_text' ) }}}>{{{ settings.promo_text }}}</span>
          </div>
        <# } #>
        <header style="background:{{ settings.header_bg }};color:{{ settings.header_text }};border-bottom:1px solid #e4e4e7;">
          <div class="arka-hd-row">
            <strong {{{ view.getRenderAttributeString( 'logo_text' ) }}} style="font-size:22px;">{{{ settings.logo_text }}}</strong>
            <nav style="display:flex;gap:18px;font-size:12px;font-weight:700;">
              <# _.each( settings.menu_items || [], function(it) { #><span>{{ it.label }}</span><# }); #>
            </nav>
            <span class="arka-btn" style="padding:8px 14px;border-radius:10px;background:{{ settings.cta_bg }};color:{{ settings.cta_color }};font-size:12px;">{{ settings.cta_text }}</span>
          </div>
        </header>
      </div>
    <# } #>
    <?php
  }
}
`,

    "inc/elementor-widgets/class-arka-hero-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Hero_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-hero'; }
  public function get_title() { return 'هیرو و اسلایدر اختصاصی آرکا (۶ سبک کامل)'; }
  public function get_icon() { return 'eicon-banner'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    if ( is_string( $img ) && ! empty( $img ) ) {
      return strpos( $img, 'http' ) === 0 ? $img : ARKA_THEME_URI . '/assets/images/' . $img;
    }
    return ARKA_THEME_URI . '/assets/images/cosmetics_hero_editorial_1796303326874.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_mode', array( 'label' => 'سبک هیرو و متن‌های اصلی' ) );
    $this->add_control( 'demo_theme', array(
      'label' => 'طراحی هیرو (مطابق پیش‌نمایش)', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics-carousel',
      'options' => array(
        'cosmetics-carousel' => 'آرایشی: کاروسل اسلایدر کرم و شیک',
        'digital-carousel'   => 'دیجیتال: کاروسل گرادینت آبی رویال',
        'beauty-atelier'     => 'زیبایی: تیتر بزرگ Lalezar + قاب قوس‌دار + مارکی کج',
        'gold-museum'        => 'طلا: تالار موزه لاجوردی + گوشه‌های تذهیب + تب نمونه',
        'pharmacy-clinical'  => 'داروخانه: جستجوی بالینی زنده + قاب TTAC',
        'cafe-broadsheet'    => 'کافه: روزنامه‌ای تمام‌عرض با مشخصات ۳ ستونه',
      ),
    ) );
    $this->add_control( 'rating_text', array( 'label' => 'متن امتیاز یا روتیتر راست بالا', 'type' => Controls_Manager::TEXT, 'default' => '★ ۴٫۹ از ۵ (۳۸۰ نظر ثبت‌شده)' ) );
    $this->add_control( 'latin_label', array( 'label' => 'زیرعنوان لاتین / کد عیار', 'type' => Controls_Manager::TEXT, 'default' => 'ARKA BEAUTY' ) );
    $this->add_control( 'kicker', array( 'label' => 'روتیتر / برچسب رنگی بالا', 'type' => Controls_Manager::TEXT, 'default' => 'کالکشن ویژه ۱۴۰۵' ) );
    $this->add_control( 'headline', array( 'label' => 'تیتر اصلی H1', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => 'تعادل میان استایل و مراقبت اصیل پوست' ) );
    $this->add_control( 'subtitle', array( 'label' => 'پاراگراف توضیح', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => 'مجموعه جدید سرم‌های آبرسان، رژلب‌های مخملی و عطرهای نیش با تضمین اصالت.' ) );
    $this->add_control( 'hero_image', array(
      'label' => 'تصویر اصلی هیرو', 'type' => Controls_Manager::MEDIA,
      'default' => array( 'url' => 'cosmetics_hero_editorial_1796303326874.jpg' ),
    ) );
    $this->add_control( 'sticker_text', array( 'label' => 'متن استیکر کج / نشان روی تصویر', 'type' => Controls_Manager::TEXT, 'default' => 'پوست شیشه‌ای · بدون فیلتر' ) );
    $this->add_control( 'badge_ring_text', array( 'label' => 'متن دایره چرخان زیبایی / کد تذهیب طلا', 'type' => Controls_Manager::TEXT, 'default' => 'رزرو نوبت • خانه زیبایی آرکا •' ) );
    $this->add_control( 'plate_caption', array( 'label' => 'زیرنویس پلاک پایین تصویر (طلا / داروخانه)', 'type' => Controls_Manager::TEXT, 'default' => 'تحویل بهداشتی اکسپرس زیر ۴۵ دقیقه در تهران' ) );
    $this->add_control( 'plate_badge', array( 'label' => 'نشان مونو / سمت چپ زیرنویس تصویر', 'type' => Controls_Manager::TEXT, 'default' => 'AU 750' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_slides', array( 'label' => 'اسلایدها / تب‌های نمونه (کاروسل و طلا)' ) );
    $srep = new Repeater();
    $srep->add_control( 'tab_label', array( 'label' => 'برچسب تب / برند اسلاید', 'type' => Controls_Manager::TEXT, 'default' => 'ARKA BEAUTY' ) );
    $srep->add_control( 'title', array( 'label' => 'تیتر اسلاید / توضیح پلاک', 'type' => Controls_Manager::TEXT, 'default' => 'تعادل میان استایل و مراقبت اصیل پوست' ) );
    $srep->add_control( 'subtitle', array( 'label' => 'توضیح اسلاید', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => 'مجموعه جدید سرم‌های آبرسان و محصولات اورجینال' ) );
    $srep->add_control( 'cta_text', array( 'label' => 'متن دکمه اسلاید', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده محصولات' ) );
    $srep->add_control( 'cta_url', array( 'label' => 'لینک دکمه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $srep->add_control( 'image', array( 'label' => 'تصویر اسلاید', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'cosmetics_hero_editorial_1796303326874.jpg' ) ) );
    $this->add_control( 'slides', array(
      'label' => 'اسلایدهای کاروسل یا نمونه‌های طلا', 'type' => Controls_Manager::REPEATER, 'fields' => $srep->get_controls(),
      'default' => array(
        array( 'tab_label' => 'ARKA BEAUTY', 'title' => 'تعادل میان استایل و مراقبت اصیل پوست', 'cta_text' => 'مشاهده محصولات', 'image' => array( 'url' => 'cosmetics_hero_editorial_1796303326874.jpg' ) ),
      ),
      'title_field' => '{{{ tab_label }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_btns', array( 'label' => 'دکمه‌ها، مشخصات کافه و نوار مارکی' ) );
    $brep = new Repeater();
    $brep->add_control( 'text', array( 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده محصولات' ) );
    $brep->add_control( 'url', array( 'label' => 'لینک دکمه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $brep->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه', 'type' => Controls_Manager::COLOR, 'default' => '#1A0F14' ) );
    $brep->add_control( 'text_color', array( 'label' => 'رنگ متن', 'type' => Controls_Manager::COLOR, 'default' => '#F4EBDD' ) );
    $brep->add_control( 'border_color', array( 'label' => 'رنگ حاشیه', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $brep->add_control( 'radius', array( 'label' => 'گردی گوشه (px)', 'type' => Controls_Manager::NUMBER, 'default' => 28 ) );
    $this->add_control( 'buttons', array(
      'label' => 'دکمه‌های فراخوان', 'type' => Controls_Manager::REPEATER, 'fields' => $brep->get_controls(),
      'default' => array(
        array( 'text' => 'رزرو نوبت آنلاین', 'url' => array( 'url' => '#booking' ), 'bg_color' => '#1A0F14', 'text_color' => '#F4EBDD', 'border_color' => 'transparent', 'radius' => 99 ),
      ),
      'title_field' => '{{{ text }}}',
    ) );
    $this->add_control( 'specs_lines', array(
      'label' => 'ستون‌های مشخصات کافه (هر خط: برچسب|مقدار)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3,
      'default' => "فاصله ارسال|زیر ۴۸ ساعت پس از رُست\\nکیفیت دانه|امتیاز +۸۸ SCA\\nآسیاب سفارشی|در لحظه بسته‌بندی",
    ) );
    $this->add_control( 'show_marquee', array( 'label' => 'نمایش نوار متحرک کج (ویژه زیبایی)', 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );
    $this->add_control( 'marquee_items', array(
      'label' => 'جملات نوار متحرک (با | جدا کنید)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2,
      'default' => 'میکاپ ادیتوریال و عروس | شینیون مجسمه‌وار و بافت | تراپی پوست شیشه‌ای | رنگ و لایت اختصاصی بدون آسیب | طراحی ابرو با هندسه چهره',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها و تایپوگرافی', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'section_bg', array( 'label' => 'رنگ پس‌زمینه کل بخش', 'type' => Controls_Manager::COLOR, 'default' => '#F8F7F8' ) );
    $this->add_control( 'box_bg', array( 'label' => 'رنگ پس‌زمینه باکس هیرو', 'type' => Controls_Manager::COLOR, 'default' => '#EFE8E3' ) );
    $this->add_control( 'box_text', array( 'label' => 'رنگ متن اصلی', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ تاکید', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'title_typography', 'selector' => '{{WRAPPER}} h1',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $mode = $s['demo_theme'] ?: 'cosmetics-carousel';
    $slides = ! empty( $s['slides'] ) ? $s['slides'] : array(
      array( 'tab_label' => $s['latin_label'], 'title' => $s['headline'], 'subtitle' => $s['subtitle'], 'cta_text' => 'مشاهده محصولات', 'cta_url' => array( 'url' => '#products' ), 'image' => $s['hero_image'] )
    );
    ?>

    <?php if ( 'beauty-atelier' === $mode ) : ?>
      <section class="arka-w arka-demo-beauty" style="background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['box_text'] ); ?>;padding-top:26px;">
        <div class="arka-container">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:12px;font-weight:700;margin-bottom:18px;">
            <span><?php echo esc_html( $s['rating_text'] ); ?></span>
            <span class="font-latin-serif" style="font-style:italic;font-size:16px;opacity:0.78;"><?php echo esc_html( $s['latin_label'] ); ?></span>
          </div>
          <div class="arka-beauty-hero-grid">
            <div style="grid-column:span 7 / span 7;">
              <?php if ( ! empty( $s['kicker'] ) ) : ?>
                <div style="display:inline-block;transform:rotate(-2deg);background:#F6A87C;color:#1A0F14;padding:6px 14px;border-radius:999px;font-size:12px;font-weight:800;margin-bottom:18px;">
                  <?php echo esc_html( $s['kicker'] ); ?>
                </div>
              <?php endif; ?>
              <h1 class="font-beauty-display arka-beauty-h1"><?php echo esc_html( $s['headline'] ); ?></h1>
              <p style="margin:22px 0 0;font-size:16px;line-height:1.85;max-width:540px;opacity:0.86;"><?php echo esc_html( $s['subtitle'] ); ?></p>
              <div style="display:flex;flex-wrap:wrap;gap:14px;margin-top:28px;">
                <?php foreach ( (array) $s['buttons'] as $btn ) : ?>
                  <a href="<?php echo esc_url( $btn['url']['url'] ?? '#' ); ?>" class="arka-btn" style="padding:14px 28px;border-radius:999px;font-size:13px;background:<?php echo esc_attr( $btn['bg_color'] ); ?>;color:<?php echo esc_attr( $btn['text_color'] ); ?>;border:2px solid <?php echo esc_attr( $btn['border_color'] ?: 'transparent' ); ?>;">
                    <?php echo esc_html( $btn['text'] ); ?>
                  </a>
                <?php endforeach; ?>
              </div>
            </div>
            <div style="grid-column:span 5 / span 5;">
              <div class="arka-beauty-arch-wrap">
                <div class="beauty-arch arka-beauty-arch-frame">
                  <img src="<?php echo esc_url( $this->resolve_img( $s['hero_image'] ) ); ?>" alt="<?php echo esc_attr( $s['headline'] ); ?>">
                </div>
                <?php if ( ! empty( $s['sticker_text'] ) ) : ?>
                  <div class="arka-beauty-sticker"><?php echo esc_html( $s['sticker_text'] ); ?></div>
                <?php endif; ?>
                <a href="#beauty-booking" class="arka-beauty-badge-spin" aria-label="رزرو سریع">
                  <svg viewBox="0 0 100 100" class="arka-spin-slow" style="width:94px;height:94px;">
                    <defs><path id="bCirclePath" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" /></defs>
                    <text fill="currentColor" font-size="9.5" font-weight="700"><textPath href="#bCirclePath"><?php echo esc_html( $s['badge_ring_text'] ); ?></textPath></text>
                  </svg>
                  <span style="position:absolute;font-size:20px;">📅</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        <?php if ( 'yes' === $s['show_marquee'] && ! empty( $s['marquee_items'] ) ) :
          $items = array_filter( array_map( 'trim', explode( '|', $s['marquee_items'] ) ) );
        ?>
          <div class="arka-beauty-marquee">
            <div class="arka-marquee-track">
              <?php foreach ( array_merge( $items, $items ) as $m ) : ?>
                <span style="font-size:14px;font-weight:800;">✦ <?php echo esc_html( $m ); ?></span>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endif; ?>
      </section>

    <?php elseif ( 'gold-museum' === $mode ) : ?>
      <section class="arka-w arka-demo-gold arka-gold-hero" style="position:relative;padding:56px 0;border-bottom:1px solid rgba(201,162,75,0.24);background:<?php echo esc_attr( $s['section_bg'] ); ?>;overflow:hidden;">
        <div class="arka-girih-bg"></div>
        <div class="arka-container" style="position:relative;z-index:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:40px;align-items:center;">
          <div style="display:flex;flex-direction:column;gap:22px;">
            <div style="display:inline-flex;align-items:center;gap:10px;font-size:12px;color:#C9A24B;border-bottom:1px solid rgba(201,162,75,0.4);padding-bottom:6px;width:fit-content;">
              <span><?php echo esc_html( $s['kicker'] ); ?></span><span>·</span><span class="font-mono-tech"><?php echo esc_html( $s['latin_label'] ); ?></span>
            </div>
            <h1 class="font-gold-display gold-foil-text" style="font-size:clamp(42px,5.2vw,72px);font-weight:700;line-height:1.08;margin:0;"><?php echo esc_html( $s['headline'] ); ?></h1>
            <p style="font-size:15px;line-height:1.85;color:rgba(245,239,226,0.82);margin:0;max-width:540px;"><?php echo esc_html( $s['subtitle'] ); ?></p>

            <div style="display:flex;flex-wrap:wrap;gap:18px;border-bottom:1px solid rgba(201,162,75,0.22);padding-bottom:10px;">
              <?php foreach ( $slides as $idx => $sl ) : ?>
                <button type="button" class="arka-gold-spec-tab <?php echo 0 === $idx ? 'active' : ''; ?>"
                        data-img="<?php echo esc_attr( $this->resolve_img( $sl['image'] ) ); ?>"
                        data-title="<?php echo esc_attr( $sl['title'] ); ?>">
                  <?php echo esc_html( $sl['tab_label'] ); ?>
                </button>
              <?php endforeach; ?>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <?php foreach ( (array) $s['buttons'] as $btn ) : ?>
                <a href="<?php echo esc_url( $btn['url']['url'] ?? '#' ); ?>" class="arka-btn" style="padding:13px 26px;border-radius:0;font-size:13px;background:<?php echo esc_attr( $btn['bg_color'] ); ?>;color:<?php echo esc_attr( $btn['text_color'] ); ?>;border:1px solid <?php echo esc_attr( $btn['border_color'] ?: '#C9A24B' ); ?>;">
                  <?php echo esc_html( $btn['text'] ); ?>
                </a>
              <?php endforeach; ?>
            </div>
          </div>

          <div class="arka-gold-plate">
            <svg viewBox="0 0 80 80" style="width:42px;height:42px;position:absolute;top:6px;right:6px;z-index:5;pointer-events:none;" fill="none"><path d="M4,4 L76,4 M4,4 L4,76" stroke="#C9A24B" stroke-width="1.5"/><path d="M12,12 C28,12 36,20 36,36 C20,36 12,28 12,12 Z" stroke="#C9A24B" fill="rgba(201,162,75,0.16)"/><circle cx="24" cy="24" r="3" fill="#C9A24B"/></svg>
            <svg viewBox="0 0 80 80" style="width:42px;height:42px;position:absolute;top:6px;left:6px;z-index:5;transform:scaleX(-1);pointer-events:none;" fill="none"><path d="M4,4 L76,4 M4,4 L4,76" stroke="#C9A24B" stroke-width="1.5"/><path d="M12,12 C28,12 36,20 36,36 C20,36 12,28 12,12 Z" stroke="#C9A24B" fill="rgba(201,162,75,0.16)"/><circle cx="24" cy="24" r="3" fill="#C9A24B"/></svg>
            <div style="aspect-ratio:4/3;overflow:hidden;background:#040D12;">
              <img class="arka-gold-plate-img" src="<?php echo esc_url( $this->resolve_img( $s['hero_image'] ) ); ?>" alt="<?php echo esc_attr( $s['headline'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:12px;margin-top:12px;border-top:1px solid rgba(201,162,75,0.22);font-size:12px;">
              <div>
                <div class="arka-gold-plate-title" style="color:#E7CF8E;font-weight:800;"><?php echo esc_html( $slides[0]['title'] ?? $s['sticker_text'] ); ?></div>
                <div style="font-size:11px;color:rgba(245,239,226,0.65);margin-top:2px;"><?php echo esc_html( $s['plate_caption'] ); ?></div>
              </div>
              <span class="font-mono-tech" style="padding:4px 10px;border:1px solid rgba(201,162,75,0.5);color:#E7CF8E;font-size:11px;"><?php echo esc_html( $s['plate_badge'] ); ?></span>
            </div>
          </div>
        </div>
      </section>

    <?php elseif ( 'cafe-broadsheet' === $mode ) :
      $specs = array_filter( array_map( 'trim', explode( "\\n", $s['specs_lines'] ) ) );
    ?>
      <section class="arka-w arka-demo-cafe arka-cafe-broadsheet" style="background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['box_text'] ); ?>;">
        <div class="arka-cafe-split">
          <div class="arka-cafe-left">
            <div style="display:flex;flex-direction:column;gap:18px;">
              <span style="font-size:12px;font-weight:800;color:#243A2E;"><?php echo esc_html( $s['kicker'] ); ?></span>
              <h1 class="font-classic-display" style="font-size:clamp(36px,4.5vw,60px);font-weight:700;line-height:1.08;margin:0;color:#3E271E;"><?php echo esc_html( $s['headline'] ); ?></h1>
              <p style="font-size:14px;line-height:1.85;opacity:0.82;margin:0;max-width:460px;"><?php echo esc_html( $s['subtitle'] ); ?></p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;padding-top:6px;">
                <?php foreach ( (array) $s['buttons'] as $btn ) : ?>
                  <a href="<?php echo esc_url( $btn['url']['url'] ?? '#' ); ?>" class="arka-btn" style="padding:12px 26px;border-radius:0;font-size:12px;background:<?php echo esc_attr( $btn['bg_color'] ); ?>;color:<?php echo esc_attr( $btn['text_color'] ); ?>;border:1px solid <?php echo esc_attr( $btn['border_color'] ?: 'transparent' ); ?>;">
                    <?php echo esc_html( $btn['text'] ); ?>
                  </a>
                <?php endforeach; ?>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid rgba(62,39,30,0.2);padding-top:18px;gap:12px;font-size:12px;">
              <?php foreach ( $specs as $line ) : $kv = explode( '|', $line ); ?>
                <div><span style="opacity:0.65;display:block;"><?php echo esc_html( trim( $kv[0] ?? '' ) ); ?></span><strong style="font-weight:900;"><?php echo esc_html( trim( $kv[1] ?? '' ) ); ?></strong></div>
              <?php endforeach; ?>
            </div>
          </div>
          <div class="arka-cafe-right">
            <img src="<?php echo esc_url( $this->resolve_img( $s['hero_image'] ) ); ?>" alt="<?php echo esc_attr( $s['headline'] ); ?>">
          </div>
        </div>
      </section>

    <?php elseif ( 'pharmacy-clinical' === $mode ) : ?>
      <section class="arka-w arka-demo-pharmacy" style="background:<?php echo esc_attr( $s['section_bg'] ); ?>;padding:38px 0 46px;">
        <div class="arka-container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:32px;align-items:center;">
          <div style="display:flex;flex-direction:column;gap:20px;">
            <div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:8px;background:#E6F3EF;color:#0A352C;font-size:12px;font-weight:800;width:fit-content;">
              🛡 <?php echo esc_html( $s['kicker'] ); ?>
            </div>
            <h1 style="font-size:clamp(28px,3.8vw,48px);font-weight:900;line-height:1.18;margin:0;color:#0A352C;"><?php echo esc_html( $s['headline'] ); ?></h1>
            <p style="font-size:15px;line-height:1.85;opacity:0.82;margin:0;"><?php echo esc_html( $s['subtitle'] ); ?></p>
            <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-phr-search-box">
              <span style="padding-right:8px;color:#0F6E5B;">🔍</span>
              <input type="search" name="s" placeholder="جستجوی ضدآفتاب، مکمل، سرم یا کد IRC..." style="flex:1;height:40px;border:0;background:transparent;font-size:13px;outline:none;">
              <button type="submit" style="padding:9px 16px;border-radius:8px;border:0;background:#0F6E5B;color:#fff;font-size:12px;font-weight:700;">جستجو</button>
            </form>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <?php foreach ( (array) $s['buttons'] as $btn ) : ?>
                <a href="<?php echo esc_url( $btn['url']['url'] ?? '#' ); ?>" class="arka-btn" style="padding:12px 22px;border-radius:10px;font-size:13px;background:<?php echo esc_attr( $btn['bg_color'] ); ?>;color:<?php echo esc_attr( $btn['text_color'] ); ?>;border:1px solid <?php echo esc_attr( $btn['border_color'] ?: 'transparent' ); ?>;">
                  <?php echo esc_html( $btn['text'] ); ?>
                </a>
              <?php endforeach; ?>
            </div>
          </div>
          <div style="border-radius:14px;overflow:hidden;border:1px solid rgba(10,53,44,0.16);background:#fff;box-shadow:0 4px 16px rgba(10,53,44,0.06);">
            <div style="aspect-ratio:4/3;overflow:hidden;">
              <img src="<?php echo esc_url( $this->resolve_img( $s['hero_image'] ) ); ?>" alt="<?php echo esc_attr( $s['headline'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
            </div>
            <div style="padding:14px 18px;border-top:1px solid rgba(10,53,44,0.1);display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:12px;font-weight:800;">
              <span style="color:#0A352C;"><?php echo esc_html( $s['plate_caption'] ); ?></span>
              <span style="color:#0F6E5B;"><?php echo esc_html( $s['plate_badge'] ); ?></span>
            </div>
          </div>
        </div>
      </section>

    <?php else :
      /* Cosmetics & Digital Hero Carousels */
      $is_dig = ( 'digital-carousel' === $mode );
      $card_bg = $is_dig ? 'linear-gradient(to left,#0A34A8,#1653E0,#2B70FA)' : esc_attr( $s['box_bg'] );
    ?>
      <section class="arka-w arka-demo-<?php echo $is_dig ? 'digital' : 'cosmetics'; ?>" style="background:<?php echo esc_attr( $s['section_bg'] ); ?>;padding:22px 0;">
        <div class="arka-container">
          <div class="arka-hero-carousel" style="background:<?php echo $card_bg; ?>;color:<?php echo esc_attr( $s['box_text'] ); ?>;border:1px solid rgba(0,0,0,0.08);">
            <?php foreach ( $slides as $idx => $sl ) : ?>
              <div class="arka-hero-slide <?php echo 0 === $idx ? 'active' : ''; ?>" data-idx="<?php echo esc_attr( $idx ); ?>">
                <div class="arka-hero-copy">
                  <span class="<?php echo $is_dig ? '' : 'font-latin-serif'; ?>" style="font-size:12px;font-weight:700;letter-spacing:<?php echo $is_dig ? '0' : '0.2em'; ?>;color:<?php echo $is_dig ? '#DBEAFE' : '#71717a'; ?>;">
                    <?php echo esc_html( $sl['tab_label'] ); ?>
                  </span>
                  <h1 style="font-size:clamp(26px,3.4vw,44px);font-weight:900;line-height:1.18;margin:0;"><?php echo esc_html( $sl['title'] ); ?></h1>
                  <p style="font-size:14px;line-height:1.8;opacity:0.86;margin:0;max-width:440px;"><?php echo esc_html( $sl['subtitle'] ); ?></p>
                  <?php if ( ! empty( $sl['cta_text'] ) ) : ?>
                    <a href="<?php echo esc_url( $sl['cta_url']['url'] ?? '#products' ); ?>" class="arka-btn" style="padding:11px 22px;border-radius:12px;font-size:12px;margin-top:6px;background:<?php echo $is_dig ? '#FFFFFF' : '#171416'; ?>;color:<?php echo $is_dig ? '#1653E0' : '#FFFFFF'; ?>;">
                      <?php echo esc_html( $sl['cta_text'] ); ?> ‹
                    </a>
                  <?php endif; ?>
                </div>
                <div class="arka-hero-img" style="<?php echo $is_dig ? 'padding:16px;' : ''; ?>">
                  <div style="width:100%;height:100%;overflow:hidden;border-radius:<?php echo $is_dig ? '14px' : '0'; ?>;background:#fff;">
                    <img src="<?php echo esc_url( $this->resolve_img( $sl['image'] ) ); ?>" alt="<?php echo esc_attr( $sl['title'] ); ?>">
                  </div>
                </div>
              </div>
            <?php endforeach; ?>

            <?php if ( count( $slides ) > 1 ) : ?>
              <div class="arka-carousel-dots">
                <?php foreach ( $slides as $idx => $sl ) : ?>
                  <button type="button" class="arka-dot-btn <?php echo 0 === $idx ? 'active' : ''; ?>" data-idx="<?php echo esc_attr( $idx ); ?>" aria-label="اسلاید"></button>
                <?php endforeach; ?>
              </div>
            <?php endif; ?>
          </div>
        </div>
      </section>
    <?php endif;
  }

  protected function content_template() {
    ?>
    <#
    var mode = settings.demo_theme || 'cosmetics-carousel';
    var isDig = ( 'digital-carousel' === mode );
    var themeUri = ( window.ArkaWP && ArkaWP.themeUri ) ? ArkaWP.themeUri : '';
    var imgUrl = function(m) {
      var u = (m && m.url) ? m.url : '';
      if (!u) return '';
      return (u.indexOf('http') === 0 || u.indexOf('/') === 0) ? u : themeUri + '/assets/images/' + u;
    };
    var slides = (settings.slides && settings.slides.length) ? settings.slides : [{ tab_label: settings.latin_label, title: settings.headline, subtitle: settings.subtitle, cta_text: 'مشاهده محصولات', image: settings.hero_image }];
    var sl = slides[0];
    var cardBg = isDig ? 'linear-gradient(to left,#0A34A8,#1653E0,#2B70FA)' : settings.box_bg;
    #>
    <section class="arka-w arka-demo-{{ isDig ? 'digital' : 'cosmetics' }}" style="background:{{ settings.section_bg }};padding:22px 0;">
      <div class="arka-container">
        <div class="arka-hero-carousel" style="background:{{ cardBg }};color:{{ settings.box_text }};border:1px solid rgba(0,0,0,0.08);">
          <div class="arka-hero-slide active">
            <div class="arka-hero-copy">
              <span style="font-size:12px;font-weight:700;color:{{ isDig ? '#DBEAFE' : '#71717a' }};">{{ sl.tab_label }}</span>
              <h1 style="font-size:clamp(26px,3.4vw,44px);font-weight:900;line-height:1.18;margin:0;">{{ sl.title }}</h1>
              <p style="font-size:14px;line-height:1.8;opacity:0.86;margin:0;max-width:440px;">{{ sl.subtitle }}</p>
              <# if ( sl.cta_text ) { #>
                <span class="arka-btn" style="padding:11px 22px;border-radius:12px;font-size:12px;background:{{ isDig ? '#FFFFFF' : '#171416' }};color:{{ isDig ? '#1653E0' : '#FFFFFF' }};">{{ sl.cta_text }} ‹</span>
              <# } #>
            </div>
            <div class="arka-hero-img" style="{{ isDig ? 'padding:16px;' : '' }}">
              <div style="width:100%;height:100%;overflow:hidden;border-radius:{{ isDig ? '14px' : '0' }};background:#fff;">
                <img src="{{ imgUrl(sl.image) }}" alt="{{ sl.title }}">
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <?php
  }
}
`,

    "inc/elementor-widgets/class-arka-stories-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;

class Arka_Stories_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-stories'; }
  public function get_title() { return 'استوری اینستاگرامی تعاملی آرکا'; }
  public function get_icon() { return 'eicon-slider-push'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    return ARKA_THEME_URI . '/assets/images/cosmetics_skincare_dropper_1796303325499.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_stories', array( 'label' => 'تنظیمات ریل استوری' ) );
    $this->add_control( 'section_title', array( 'label' => 'عنوان ریل استوری', 'type' => Controls_Manager::TEXT, 'default' => 'داستان‌های امروز و پشت‌صحنه' ) );
    $this->add_control( 'section_subtitle', array( 'label' => 'زیرعنوان ریل استوری', 'type' => Controls_Manager::TEXT, 'default' => 'گزارش‌های روز و پیشنهادهای اختصاصی' ) );
    $this->add_control( 'section_bg', array( 'label' => 'رنگ پس‌زمینه بخش', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $this->add_control( 'text_color', array( 'label' => 'رنگ متن بخش', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'ring_color', array( 'label' => 'رنگ حلقه استوری', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->add_control( 'show_eslimi_divider', array( 'label' => 'نمایش خط اسلیمی طلایی پایین (ویژه طلا)', 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );

    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'عنوان زیر دایره', 'type' => Controls_Manager::TEXT, 'default' => 'ترند جدید' ) );
    $rep->add_control( 'cover', array( 'label' => 'تصویر استوری', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ) ) );
    $rep->add_control( 'slide_sub', array( 'label' => 'زیرعنوان داخل مودال', 'type' => Controls_Manager::TEXT, 'default' => 'معرفی تخصصی آرکا' ) );
    $rep->add_control( 'caption', array( 'label' => 'متن کامل داخل استوری', 'type' => Controls_Manager::TEXTAREA, 'default' => 'نمای نزدیک و تست واقعی با جزییات کامل.' ) );
    $rep->add_control( 'cta_text', array( 'label' => 'متن دکمه داخل استوری', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده جزئیات' ) );
    $rep->add_control( 'cta_url', array( 'label' => 'لینک دکمه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );

    $this->add_control( 'stories', array(
      'label' => 'استوری‌ها', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'سرم شب', 'cover' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ) ),
        array( 'title' => 'کیت میکاپ', 'cover' => array( 'url' => 'cosmetics_makeup_kit_1796303326826.jpg' ) ),
        array( 'title' => 'عطر کهربا', 'cover' => array( 'url' => 'cosmetics_perfume_amber_1796303326308.jpg' ) ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $this->add_inline_editing_attributes( 'section_title', 'none' );
    $this->add_inline_editing_attributes( 'section_subtitle', 'none' );
    ?>
    <section class="arka-w arka-stories-wrapper" style="padding:26px 0;background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;">
      <div class="arka-container">
        <?php if ( ! empty( $s['section_title'] ) ) : ?>
          <div style="margin-bottom:14px;">
            <h3 <?php echo $this->get_render_attribute_string( 'section_title' ); ?> style="font-size:18px;font-weight:900;margin:0;"><?php echo esc_html( $s['section_title'] ); ?></h3>
            <?php if ( ! empty( $s['section_subtitle'] ) ) : ?>
              <p <?php echo $this->get_render_attribute_string( 'section_subtitle' ); ?> style="font-size:12px;opacity:0.7;margin:4px 0 0;"><?php echo esc_html( $s['section_subtitle'] ); ?></p>
            <?php endif; ?>
          </div>
        <?php endif; ?>
        <div class="arka-stories-rail">
          <?php foreach ( (array) $s['stories'] as $st ) :
            $img = $this->resolve_img( $st['cover'] );
          ?>
            <button type="button" class="arka-story-item"
              data-image="<?php echo esc_attr( $img ); ?>"
              data-title="<?php echo esc_attr( $st['title'] ); ?>"
              data-sub="<?php echo esc_attr( $st['slide_sub'] ); ?>"
              data-caption="<?php echo esc_attr( $st['caption'] ); ?>"
              data-cta="<?php echo esc_attr( $st['cta_text'] ); ?>"
              data-link="<?php echo esc_attr( $st['cta_url']['url'] ?? '#' ); ?>">
              <span class="arka-story-ring" style="border-color:<?php echo esc_attr( $s['ring_color'] ); ?>;">
                <img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $st['title'] ); ?>">
              </span>
              <span style="font-size:11px;font-weight:700;"><?php echo esc_html( $st['title'] ); ?></span>
            </button>
          <?php endforeach; ?>
        </div>

        <?php if ( 'yes' === $s['show_eslimi_divider'] ) : ?>
          <div class="arka-eslimi-div" style="margin-top:22px;">
            <span class="arka-eslimi-line"></span>
            <svg viewBox="0 0 120 28" style="width:110px;height:26px;flex-shrink:0;" fill="none"><path d="M10,14 C25,4 40,24 60,14 C80,4 95,24 110,14" stroke="#C9A24B" stroke-width="1.4"/><circle cx="60" cy="14" r="5" fill="#C9A24B"/><circle cx="34" cy="14" r="2.2" fill="#C9A24B" opacity="0.7"/><circle cx="86" cy="14" r="2.2" fill="#C9A24B" opacity="0.7"/></svg>
            <span class="arka-eslimi-line rev"></span>
          </div>
        <?php endif; ?>
      </div>

      <div class="arka-story-modal">
        <div class="arka-story-dialog">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div class="arka-story-m-title" style="font-weight:900;font-size:16px;"></div>
              <div class="arka-story-m-sub" style="font-size:11px;opacity:0.8;"></div>
            </div>
            <button type="button" class="arka-story-close" style="background:rgba(255,255,255,0.2);border:0;color:#fff;width:32px;height:32px;border-radius:999px;">✕</button>
          </div>
          <div>
            <p class="arka-story-m-cap" style="font-size:13px;line-height:1.7;margin:0 0 14px;"></p>
            <a href="#" class="arka-story-m-cta arka-btn" style="width:100%;padding:11px 16px;border-radius:12px;background:#ffffff;color:#171416;font-size:13px;"></a>
          </div>
        </div>
      </div>
    </section>
    <?php
  }

  protected function content_template() {
    ?>
    <#
    var themeUri = ( window.ArkaWP && ArkaWP.themeUri ) ? ArkaWP.themeUri : '';
    var imgUrl = function(m) {
      var u = (m && m.url) ? m.url : '';
      if (!u) return '';
      return (u.indexOf('http') === 0 || u.indexOf('/') === 0) ? u : themeUri + '/assets/images/' + u;
    };
    view.addInlineEditingAttributes( 'section_title', 'none' );
    view.addInlineEditingAttributes( 'section_subtitle', 'none' );
    #>
    <section class="arka-w arka-stories-wrapper" style="padding:26px 0;background:{{ settings.section_bg }};color:{{ settings.text_color }};">
      <div class="arka-container">
        <# if ( settings.section_title ) { #>
          <div style="margin-bottom:14px;">
            <h3 {{{ view.getRenderAttributeString( 'section_title' ) }}} style="font-size:18px;font-weight:900;margin:0;">{{{ settings.section_title }}}</h3>
            <# if ( settings.section_subtitle ) { #>
              <p {{{ view.getRenderAttributeString( 'section_subtitle' ) }}} style="font-size:12px;opacity:0.7;margin:4px 0 0;">{{{ settings.section_subtitle }}}</p>
            <# } #>
          </div>
        <# } #>
        <div class="arka-stories-rail">
          <# _.each( settings.stories || [], function(st) { #>
            <div class="arka-story-item">
              <span class="arka-story-ring" style="border-color:{{ settings.ring_color }};"><img src="{{ imgUrl(st.cover) }}" alt="{{ st.title }}"></span>
              <span style="font-size:11px;font-weight:700;">{{ st.title }}</span>
            </div>
          <# }); #>
        </div>
      </div>
    </section>
    <?php
  }
}
`,

    "inc/elementor-widgets/class-arka-woo-products-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Woo_Products_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-woo-products'; }
  public function get_title() { return 'کاتالوگ محصولات و ووکامرس آرکا (۶ طراحی دمو)'; }
  public function get_icon() { return 'eicon-products'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    return ARKA_THEME_URI . '/assets/images/cosmetics_makeup_kit_1796303326826.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_header', array( 'label' => 'سربرگ، منبع و سبک کارت' ) );
    $this->add_control( 'section_id', array( 'label' => 'شناسه HTML (برای اسکرول لینک‌ها)', 'type' => Controls_Manager::TEXT, 'default' => 'products' ) );
    $this->add_control( 'section_kicker', array( 'label' => 'روتیتر (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'section_title', array( 'label' => 'عنوان بخش', 'type' => Controls_Manager::TEXT, 'default' => 'منتخب محصولات آرکا' ) );
    $this->add_control( 'view_all_text', array( 'label' => 'متن لینک مشاهده همه', 'type' => Controls_Manager::TEXT, 'default' => 'نمایش همه ‹' ) );
    $this->add_control( 'view_all_url', array( 'label' => 'لینک مشاهده همه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#shop' ) ) );
    $this->add_control( 'data_source', array(
      'label' => 'منبع محصولات', 'type' => Controls_Manager::SELECT, 'default' => 'hybrid',
      'options' => array(
        'hybrid' => 'هوشمند (ووکامرس زنده + لیست قابل ویرایش المنتور)',
        'woo'    => 'فقط محصولات ووکامرس',
        'custom' => 'فقط لیست دستی داخل المنتور',
      ),
    ) );
    $this->add_control( 'woo_limit', array( 'label' => 'تعداد محصولات ووکامرس', 'type' => Controls_Manager::NUMBER, 'default' => 8 ) );
    $this->add_control( 'card_variant', array(
      'label' => 'طرح کارت و چیدمان دمو', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics-grid',
      'options' => array(
        'cosmetics-shelf' => 'آرایشی: ریل شگفت‌انگیزها (کادر زرشکی + سوآچ رنگ)',
        'cosmetics-grid'  => 'آرایشی: شبکه ۵ ستونه با فیلتر دسته‌بندی',
        'digital-shelf'   => 'دیجیتال: ریل تخفیف‌های داغ (کادر آبی + کارت روشن)',
        'digital-laptop'  => 'دیجیتال: کارت لپ‌تاپ ۴ خط مشخصات',
        'digital-grid'    => 'دیجیتال: شبکه ۵ ستونه با فیلتر دسته',
        'gold-catalog'    => 'طلا: ویترین لاجوردی تیز + فیلتر عیار + کد شناسنامه',
        'pharmacy-catalog'=> 'داروخانه: کاتالوگ بالینی با کد IRC و قفل نسخه',
        'cafe-beans'      => 'کافه: کارت افقی ۲ ستونه دانه قهوه + وزن/آسیاب + شاخص طعم',
      ),
    ) );
    $this->add_control( 'columns', array( 'label' => 'تعداد ستون در دسکتاپ', 'type' => Controls_Manager::NUMBER, 'default' => 4, 'min' => 2, 'max' => 5 ) );
    $this->add_control( 'show_promo_endcap', array( 'label' => 'نمایش کارت ویژه ابتدای ریل (شگفت‌انگیز / داغ)', 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );
    $this->add_control( 'promo_title', array( 'label' => 'تیتر کارت ابتدای ریل', 'type' => Controls_Manager::TEXT, 'default' => 'پیشنهادات شگفت‌انگیز' ) );
    $this->add_control( 'promo_badge', array( 'label' => 'برچسب کارت ابتدای ریل', 'type' => Controls_Manager::TEXT, 'default' => '٪ تا ۳۰٪' ) );
    $this->add_control( 'show_filters', array( 'label' => 'نمایش دکمه‌های فیلتر دسته‌بندی', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
    $this->add_control( 'filter_tabs_csv', array( 'label' => 'تب‌های فیلتر (با ویرگول جدا کنید)', 'type' => Controls_Manager::TEXT, 'default' => 'همه,مراقبت پوست,آرایش چهره,عطر و بدن' ) );
    $this->add_control( 'show_karat_filters', array( 'label' => 'نمایش فیلتر عیار (ویژه طلا)', 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_items', array( 'label' => 'آیتم‌های محصولات (قابل ویرایش)' ) );
    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'نام محصول', 'type' => Controls_Manager::TEXT, 'default' => 'سرم نیاسینامید ۱۰٪ آرکا' ) );
    $rep->add_control( 'brand_or_cat', array( 'label' => 'برند یا دسته', 'type' => Controls_Manager::TEXT, 'default' => 'مراقبت پوست' ) );
    $rep->add_control( 'subtitle', array( 'label' => 'توضیح کوتاه / نت‌های طعم / دوز', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'image', array( 'label' => 'تصویر محصول', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ) ) );
    $rep->add_control( 'price', array( 'label' => 'قیمت (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 980000 ) );
    $rep->add_control( 'old_price', array( 'label' => 'قیمت قبل (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 1250000 ) );
    $rep->add_control( 'discount_pct', array( 'label' => 'درصد تخفیف', 'type' => Controls_Manager::NUMBER, 'default' => 20 ) );
    $rep->add_control( 'rating', array( 'label' => 'امتیاز (مثلا 4.9)', 'type' => Controls_Manager::TEXT, 'default' => '4.9' ) );
    $rep->add_control( 'irc_or_badge', array( 'label' => 'کد IRC / کد طلا / SCA', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'requires_rx', array( 'label' => 'نیازمند نسخه پزشک (قفل داروخانه)', 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );
    $rep->add_control( 'karat', array( 'label' => 'عیار (18 / 21 / 24)', 'type' => Controls_Manager::NUMBER, 'default' => 18 ) );
    $rep->add_control( 'weight_g', array( 'label' => 'وزن طلا (گرم)', 'type' => Controls_Manager::TEXT, 'default' => '6.4' ) );
    $rep->add_control( 'shades_csv', array( 'label' => 'سواچ رنگ (نام:#کد، نام۲:#کد۲)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'specs_4lines', array( 'label' => 'مشخصات ۴ خطی لپ‌تاپ (کلید|مقدار)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 4, 'default' => '' ) );
    $rep->add_control( 'acidity_dots', array( 'label' => 'اسیدیته کافه (۱ تا ۵)', 'type' => Controls_Manager::NUMBER, 'default' => 4 ) );
    $rep->add_control( 'sweetness_dots', array( 'label' => 'شیرینی کافه (۱ تا ۵)', 'type' => Controls_Manager::NUMBER, 'default' => 5 ) );
    $rep->add_control( 'body_dots', array( 'label' => 'بادی کافه (۱ تا ۵)', 'type' => Controls_Manager::NUMBER, 'default' => 3 ) );
    $rep->add_control( 'btn_text', array( 'label' => 'متن دکمه خرید', 'type' => Controls_Manager::TEXT, 'default' => 'افزودن به سبد' ) );
    $rep->add_control( 'link_url', array( 'label' => 'لینک محصول', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
    $rep->add_control( 'woo_id', array( 'label' => 'آی‌دی ووکامرس (اختیاری)', 'type' => Controls_Manager::NUMBER, 'default' => 0 ) );

    $this->add_control( 'items', array(
      'label' => 'محصولات', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'رژلب جامد مات مخملی میسون بوته', 'brand_or_cat' => 'آرایش چهره', 'price' => 841500, 'old_price' => 990000, 'discount_pct' => 15, 'shades_csv' => 'رز چوبی:#9E5B61,توت عنابی:#7A263C,مرجانی:#C86D58', 'image' => array( 'url' => 'cosmetics_makeup_kit_1796303326826.jpg' ) ),
        array( 'title' => 'سرم احیاکننده هیالورونیک اسید ۲٪', 'brand_or_cat' => 'مراقبت پوست', 'price' => 1280000, 'old_price' => 1490000, 'discount_pct' => 14, 'image' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ) ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها و تایپوگرافی', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'section_bg', array( 'label' => 'رنگ پس‌زمینه کل بخش', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $this->add_control( 'text_color', array( 'label' => 'رنگ تیتر بخش', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ اصلی / فیلتر فعال', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->add_control( 'btn_bg', array( 'label' => 'رنگ دکمه خرید', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'btn_color', array( 'label' => 'رنگ متن دکمه', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'price_color', array( 'label' => 'رنگ قیمت', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'prod_title_typo', 'selector' => '{{WRAPPER}} .arka-prod-title',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $v = $s['card_variant'] ?: 'cosmetics-grid';
    $cols = max( 2, min( 5, intval( $s['columns'] ?: 4 ) ) );
    $cards = array();

    if ( class_exists( 'WooCommerce' ) && in_array( $s['data_source'], array( 'woo', 'hybrid' ), true ) ) {
      $wc_products = wc_get_products( array( 'limit' => intval( $s['woo_limit'] ?: 8 ), 'status' => 'publish' ) );
      foreach ( $wc_products as $p ) {
        $reg = (float) $p->get_regular_price();
        $cur = (float) $p->get_price();
        $disc = ( $reg > 0 && $cur > 0 && $cur < $reg ) ? round( ( ( $reg - $cur ) / $reg ) * 100 ) : 0;
        $cards[] = array(
          'title' => $p->get_name(), 'brand_or_cat' => wp_strip_all_tags( wc_get_product_category_list( $p->get_id() ) ),
          'subtitle' => wp_trim_words( $p->get_short_description(), 14 ),
          'image_url' => get_the_post_thumbnail_url( $p->get_id(), 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/cosmetics_makeup_kit_1796303326826.jpg',
          'price' => $cur, 'old_price' => ( $reg > $cur ) ? $reg : 0, 'discount_pct' => $disc,
          'rating' => '4.9', 'irc_or_badge' => $p->get_sku(), 'requires_rx' => '', 'karat' => 18, 'weight_g' => '8.0',
          'shades_csv' => '', 'specs_4lines' => '', 'acidity_dots' => 4, 'sweetness_dots' => 4, 'body_dots' => 4,
          'btn_text' => 'افزودن به سبد', 'link' => get_permalink( $p->get_id() ), 'woo_id' => $p->get_id(),
        );
      }
    }

    if ( 'custom' === $s['data_source'] || ( 'hybrid' === $s['data_source'] && empty( $cards ) ) ) {
      foreach ( (array) $s['items'] as $it ) {
        $cards[] = array(
          'title' => $it['title'], 'brand_or_cat' => $it['brand_or_cat'], 'subtitle' => $it['subtitle'],
          'image_url' => $this->resolve_img( $it['image'] ), 'price' => floatval( $it['price'] ),
          'old_price' => floatval( $it['old_price'] ), 'discount_pct' => intval( $it['discount_pct'] ),
          'rating' => $it['rating'] ?: '4.9', 'irc_or_badge' => $it['irc_or_badge'], 'requires_rx' => $it['requires_rx'],
          'karat' => intval( $it['karat'] ?: 18 ), 'weight_g' => $it['weight_g'] ?: '6.4',
          'shades_csv' => $it['shades_csv'], 'specs_4lines' => $it['specs_4lines'],
          'acidity_dots' => intval( $it['acidity_dots'] ?: 4 ), 'sweetness_dots' => intval( $it['sweetness_dots'] ?: 5 ), 'body_dots' => intval( $it['body_dots'] ?: 3 ),
          'btn_text' => $it['btn_text'] ?: 'افزودن به سبد', 'link' => $it['link_url']['url'] ?? '#', 'woo_id' => intval( $it['woo_id'] ),
        );
      }
    }

    $fa = function( $val ) { return function_exists( 'arka_to_fa' ) ? arka_to_fa( $val ) : $val; };
    $toman = function( $val ) { return function_exists( 'arka_format_toman' ) ? arka_format_toman( $val ) : number_format( $val ) . ' تومان'; };
    $filters = array_filter( array_map( 'trim', explode( ',', $s['filter_tabs_csv'] ) ) );
    $is_shelf = in_array( $v, array( 'cosmetics-shelf', 'digital-shelf' ), true );
    $is_gold = ( 'gold-catalog' === $v );
    $is_phr = ( 'pharmacy-catalog' === $v );
    $is_cafe = ( 'cafe-beans' === $v );
    $is_dig = in_array( $v, array( 'digital-shelf', 'digital-laptop', 'digital-grid' ), true );
    $this->add_inline_editing_attributes( 'section_kicker', 'none' );
    $this->add_inline_editing_attributes( 'section_title', 'none' );
    ?>
    <section id="<?php echo esc_attr( $s['section_id'] ?: 'products' ); ?>" class="arka-w arka-catalog-wrap" style="padding:26px 0;background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;">
      <div class="arka-container">
        <!-- Section Header + Optional Filters -->
        <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:18px;<?php echo $is_phr ? 'border-bottom:1px solid rgba(10,53,44,0.16);padding-bottom:14px;' : ''; ?>">
          <div>
            <?php if ( ! empty( $s['section_kicker'] ) ) : ?>
              <div <?php echo $this->get_render_attribute_string( 'section_kicker' ); ?> style="font-size:12px;font-weight:800;color:<?php echo esc_attr( $s['accent_color'] ); ?>;margin-bottom:4px;"><?php echo esc_html( $s['section_kicker'] ); ?></div>
            <?php endif; ?>
            <?php if ( ! empty( $s['section_title'] ) ) : ?>
              <h2 class="<?php echo $is_gold ? 'font-gold-display' : ( $is_cafe ? 'font-classic-display' : '' ); ?>" style="font-size:<?php echo ( $is_gold || $is_cafe ) ? '32px' : '19px'; ?>;font-weight:900;margin:0;display:flex;align-items:center;gap:8px;">
                <?php if ( $is_dig && 'digital-grid' === $v ) : ?><span>🔥</span><?php elseif ( $is_dig && 'digital-shelf' !== $v ) : ?><span style="width:9px;height:9px;border-radius:999px;background:#1653E0;display:inline-block;"></span><?php endif; ?>
                <span <?php echo $this->get_render_attribute_string( 'section_title' ); ?>><?php echo esc_html( $s['section_title'] ); ?></span>
              </h2>
            <?php endif; ?>
          </div>

          <?php if ( 'yes' === $s['show_filters'] && ! empty( $filters ) ) : ?>
            <div class="arka-filter-bar">
              <?php foreach ( $filters as $fi => $ft ) : ?>
                <button type="button" class="arka-filter-btn <?php echo ( $is_gold || $is_cafe ) ? 'sharp' : ''; ?> <?php echo 0 === $fi ? 'active' : ''; ?>"
                        data-group="cat" data-val="<?php echo esc_attr( $ft ); ?>"
                        data-act-bg="<?php echo esc_attr( $s['accent_color'] ); ?>"
                        data-act-fg="<?php echo $is_gold ? '#081C26' : '#FFFFFF'; ?>"
                        style="<?php echo 0 === $fi ? 'background:' . esc_attr( $s['accent_color'] ) . ';color:' . ( $is_gold ? '#081C26' : '#FFFFFF' ) . ';border-color:' . esc_attr( $s['accent_color'] ) . ';' : ''; ?>">
                  <?php echo esc_html( $ft ); ?>
                </button>
              <?php endforeach; ?>
              <?php if ( 'yes' === $s['show_karat_filters'] ) :
                foreach ( array( 0 => 'همه عیارها', 18 => 'عیار ۱۸', 21 => 'عیار ۲۱', 24 => 'عیار ۲۴' ) as $kv => $kl ) :
              ?>
                <button type="button" class="arka-filter-btn sharp <?php echo 0 === $kv ? 'active' : ''; ?>"
                        data-group="karat" data-val="<?php echo esc_attr( $kv ); ?>"
                        data-act-bg="#2BA8A0" data-act-fg="#051118"
                        style="<?php echo 0 === $kv ? 'background:#2BA8A0;color:#051118;border-color:#2BA8A0;' : ''; ?>">
                  <?php echo esc_html( $kl ); ?>
                </button>
              <?php endforeach; endif; ?>
            </div>
          <?php elseif ( ! empty( $s['view_all_text'] ) ) : ?>
            <a href="<?php echo esc_url( $s['view_all_url']['url'] ?? '#products' ); ?>" style="font-size:12px;font-weight:800;color:<?php echo esc_attr( $s['accent_color'] ); ?>;">
              <?php echo esc_html( $s['view_all_text'] ); ?>
            </a>
          <?php endif; ?>
        </div>

        <?php if ( $is_cafe ) : ?>
          <!-- Cafe Weight & Grind Bar + Horizontal 2-Col Split Bean Cards -->
          <div style="background:#EDE6D9;border:1px solid rgba(62,39,30,0.2);padding:14px 18px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;font-size:12px;margin-bottom:22px;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <strong>وزن بسته:</strong>
              <?php foreach ( array( 250, 500, 1000 ) as $wi => $wv ) : ?>
                <button type="button" class="arka-cafe-weight-btn <?php echo 0 === $wi ? 'active' : ''; ?>" data-weight="<?php echo esc_attr( $wv ); ?>"
                        style="padding:6px 12px;border:1px solid rgba(62,39,30,0.25);font-weight:700;background:<?php echo 0 === $wi ? '#243A2E' : '#FAF7F2'; ?>;color:<?php echo 0 === $wi ? '#FAF7F2' : '#3E271E'; ?>;">
                  <?php echo esc_html( $fa( $wv ) ); ?> گرم
                </button>
              <?php endforeach; ?>
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
              <strong>آسیاب:</strong>
              <?php foreach ( array( 'دانه کامل', 'اسپرسو', 'V60 فیلتر', 'فرنچ‌پرس' ) as $gi => $gv ) : ?>
                <button type="button" class="arka-cafe-grind-btn <?php echo 0 === $gi ? 'active' : ''; ?>" data-grind="<?php echo esc_attr( $gv ); ?>"
                        style="padding:6px 12px;border:1px solid rgba(62,39,30,0.25);font-weight:700;background:<?php echo 0 === $gi ? '#3E271E' : '#FAF7F2'; ?>;color:<?php echo 0 === $gi ? '#FAF7F2' : '#3E271E'; ?>;">
                  <?php echo esc_html( $gv ); ?>
                </button>
              <?php endforeach; ?>
            </div>
          </div>

          <div class="arka-beans-grid">
            <?php foreach ( $cards as $c ) : ?>
              <article class="arka-bean-card arka-filterable-card" data-cat="<?php echo esc_attr( $c['brand_or_cat'] ); ?>" data-base250="<?php echo esc_attr( $c['price'] ); ?>">
                <div class="arka-bean-photo">
                  <img src="<?php echo esc_url( $c['image_url'] ); ?>" alt="<?php echo esc_attr( $c['title'] ); ?>">
                </div>
                <div class="arka-bean-body">
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:800;color:#243A2E;margin-bottom:6px;">
                      <span>رُست <?php echo esc_html( $c['brand_or_cat'] ); ?></span>
                      <span><?php echo esc_html( $c['irc_or_badge'] ); ?></span>
                    </div>
                    <h3 class="arka-prod-title" style="font-size:17px;font-weight:800;color:#3E271E;margin:0 0 6px;"><?php echo esc_html( $c['title'] ); ?></h3>
                    <p style="font-size:12px;opacity:0.78;margin:0 0 10px;line-height:1.7;"><?php echo esc_html( $c['subtitle'] ); ?></p>
                    <div style="border-top:1px solid rgba(62,39,30,0.12);padding-top:8px;font-size:11px;display:flex;flex-direction:column;gap:6px;">
                      <?php foreach ( array( 'اسیدیته' => $c['acidity_dots'], 'شیرینی' => $c['sweetness_dots'], 'بادی (غلظت)' => $c['body_dots'] ) as $lbl => $cnt ) : ?>
                        <div style="display:flex;justify-content:space-between;align-items:center;">
                          <span><?php echo esc_html( $lbl ); ?></span>
                          <span class="arka-tasting-dots"><?php for ( $i = 1; $i <= 5; $i++ ) : ?><span class="<?php echo $i <= $cnt ? 'arka-dot-filled' : 'arka-dot-empty'; ?>"></span><?php endfor; ?></span>
                        </div>
                      <?php endforeach; ?>
                    </div>
                  </div>
                  <div style="padding-top:10px;border-top:1px solid rgba(62,39,30,0.16);display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <div>
                      <span class="arka-bean-meta" style="font-size:11px;opacity:0.65;display:block;">۲۵۰ گرم · دانه کامل</span>
                      <strong class="arka-bean-price tabular-nums" style="font-size:15px;font-weight:900;color:#243A2E;"><?php echo esc_html( $toman( $c['price'] ) ); ?></strong>
                    </div>
                    <button type="button" class="arka-btn arka-add-cart-btn" data-product-id="<?php echo esc_attr( $c['woo_id'] ); ?>" style="padding:9px 16px;border-radius:0;background:#243A2E;color:#FAF7F2;font-size:12px;">
                      <?php echo esc_html( $c['btn_text'] ); ?>
                    </button>
                  </div>
                </div>
              </article>
            <?php endforeach; ?>
          </div>

        <?php else : ?>
          <div class="<?php echo $is_shelf ? 'arka-shelf-shell' : ''; ?>">
            <div class="<?php echo $is_shelf ? 'arka-prod-row' : 'arka-prod-grid'; ?>" style="--arka-cols:<?php echo esc_attr( $cols ); ?>;">

              <?php if ( $is_shelf && 'yes' === $s['show_promo_endcap'] ) : ?>
                <div class="arka-promo-endcap" style="<?php echo $is_dig ? 'border:2px solid rgba(22,83,224,0.28);background:#EFF6FF;color:#0C1F4A;' : 'background:linear-gradient(to bottom,#6B122B,#3B0816);color:#FFFFFF;'; ?>">
                  <div>
                    <div style="width:48px;height:48px;border-radius:14px;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;<?php echo $is_dig ? 'background:#1653E0;color:#fff;' : 'background:rgba(255,255,255,0.16);color:#fecdd3;'; ?>">٪</div>
                    <p style="font-size:14px;font-weight:900;margin:0 0 8px;"><?php echo esc_html( $s['promo_title'] ); ?></p>
                    <?php if ( ! empty( $s['promo_badge'] ) ) : ?>
                      <span style="display:inline-block;padding:4px 10px;border-radius:999px;font-size:10px;font-weight:800;<?php echo $is_dig ? 'background:#1653E0;color:#fff;' : 'background:rgba(255,255,255,0.18);color:#fff;'; ?>"><?php echo esc_html( $s['promo_badge'] ); ?></span>
                    <?php endif; ?>
                  </div>
                  <a href="<?php echo esc_url( $s['view_all_url']['url'] ?? '#products' ); ?>" style="font-size:12px;font-weight:800;color:<?php echo $is_dig ? '#1653E0' : '#ffe4e6'; ?>;">نمایش همه ‹</a>
                </div>
              <?php endif; ?>

              <?php foreach ( $cards as $c ) :
                $card_cls = 'arka-prod-card arka-filterable-card';
                if ( $is_gold ) { $card_cls .= ' style-gold'; }
                if ( $is_phr ) { $card_cls .= ' style-pharmacy'; }
                $is_rx = ( 'yes' === $c['requires_rx'] );
              ?>
                <article class="<?php echo esc_attr( $card_cls ); ?>" data-cat="<?php echo esc_attr( $c['brand_or_cat'] ); ?>" data-karat="<?php echo esc_attr( $c['karat'] ); ?>">
                  <div>
                    <div class="arka-prod-thumb">
                      <img src="<?php echo esc_url( $c['image_url'] ); ?>" alt="<?php echo esc_attr( $c['title'] ); ?>">
                      <?php if ( $is_gold && ! empty( $c['irc_or_badge'] ) ) : ?>
                        <span class="font-mono-tech" style="position:absolute;top:10px;right:10px;padding:3px 9px;background:rgba(5,17,24,0.92);border:1px solid rgba(201,162,75,0.45);font-size:10px;color:#E7CF8E;"><?php echo esc_html( $c['irc_or_badge'] ); ?></span>
                      <?php elseif ( $is_phr ) : ?>
                        <?php if ( ! empty( $c['irc_or_badge'] ) ) : ?>
                          <span class="font-mono-tech" style="position:absolute;top:10px;right:10px;padding:3px 9px;border-radius:6px;background:rgba(255,255,255,0.95);border:1px solid rgba(10,53,44,0.16);font-size:10px;font-weight:700;color:#0A352C;"><?php echo esc_html( $c['irc_or_badge'] ); ?></span>
                        <?php endif; ?>
                        <?php if ( $is_rx ) : ?>
                          <span style="position:absolute;top:10px;left:10px;padding:3px 9px;border-radius:6px;background:#FEF3C7;border:1px solid #F59E0B;color:#78350F;font-size:10px;font-weight:800;">🔒 نیاز به نسخه</span>
                        <?php endif; ?>
                      <?php elseif ( $c['discount_pct'] > 0 && 'digital-laptop' !== $v ) : ?>
                        <span style="position:absolute;top:10px;left:10px;padding:2px 8px;border-radius:999px;background:#E11D48;color:#fff;font-size:10px;font-weight:900;"><?php echo esc_html( $fa( $c['discount_pct'] ) ); ?>٪</span>
                      <?php endif; ?>
                    </div>

                    <div style="<?php echo ( $is_gold || $is_phr ) ? 'padding:18px 20px;' : ''; ?>">
                      <?php if ( $is_gold ) : ?>
                        <div style="display:flex;justify-content:space-between;font-size:11px;color:#2BA8A0;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:7px;margin-bottom:9px;">
                          <span><?php echo esc_html( $c['brand_or_cat'] ); ?></span>
                          <span>عیار <?php echo esc_html( $fa( $c['karat'] ) ); ?> · <?php echo esc_html( $fa( $c['weight_g'] ) ); ?> گرم</span>
                        </div>
                      <?php elseif ( $is_phr ) : ?>
                        <div style="display:flex;justify-content:space-between;font-size:11px;color:#0F6E5B;font-weight:800;margin-bottom:6px;">
                          <span><?php echo esc_html( $c['subtitle'] ); ?></span>
                          <span><?php echo esc_html( $c['brand_or_cat'] ); ?></span>
                        </div>
                      <?php endif; ?>

                      <a href="<?php echo esc_url( $c['link'] ); ?>" class="arka-prod-title <?php echo $is_gold ? 'font-gold-title' : ''; ?>" style="display:block;font-size:<?php echo $is_gold ? '19px' : ( $is_phr ? '15px' : '12.5px' ); ?>;font-weight:800;line-height:1.65;color:inherit;">
                        <?php echo esc_html( $c['title'] ); ?>
                      </a>

                      <?php if ( $is_gold && ! empty( $c['subtitle'] ) ) : ?>
                        <p style="font-size:12px;opacity:0.72;margin:6px 0 0;line-height:1.7;"><?php echo esc_html( $c['subtitle'] ); ?></p>
                      <?php elseif ( $is_phr && ! empty( $c['shades_csv'] ) ) : ?>
                        <p style="font-size:12px;opacity:0.75;margin:6px 0 0;line-height:1.7;"><?php echo esc_html( $c['shades_csv'] ); ?></p>
                      <?php endif; ?>

                      <?php if ( in_array( $v, array( 'cosmetics-shelf', 'cosmetics-grid' ), true ) && ! empty( $c['shades_csv'] ) ) :
                        $pairs = array_filter( array_map( 'trim', explode( ',', $c['shades_csv'] ) ) );
                      ?>
                        <div class="arka-swatches">
                          <?php foreach ( $pairs as $si => $pair ) : $kv = explode( ':', $pair ); ?>
                            <button type="button" class="arka-swatch-dot <?php echo 0 === $si ? 'active' : ''; ?>" style="background:<?php echo esc_attr( trim( $kv[1] ?? '#9E5B61' ) ); ?>;" data-shade="<?php echo esc_attr( trim( $kv[0] ?? '' ) ); ?>" title="<?php echo esc_attr( trim( $kv[0] ?? '' ) ); ?>"></button>
                          <?php endforeach; ?>
                          <span class="arka-active-shade-label" style="font-size:10px;opacity:0.65;"></span>
                        </div>
                      <?php elseif ( in_array( $v, array( 'cosmetics-shelf', 'cosmetics-grid' ), true ) ) : ?>
                        <div style="font-size:10px;opacity:0.6;margin-top:6px;"><?php echo esc_html( $c['brand_or_cat'] ); ?><?php echo $c['subtitle'] ? ' · ' . esc_html( $c['subtitle'] ) : ''; ?></div>
                      <?php endif; ?>

                      <?php if ( 'digital-laptop' === $v && ! empty( $c['specs_4lines'] ) ) :
                        $lines = array_slice( array_filter( array_map( 'trim', explode( "\\n", $c['specs_4lines'] ) ) ), 0, 4 );
                      ?>
                        <div class="arka-laptop-specs">
                          <?php foreach ( $lines as $ln ) : $kv = explode( '|', $ln ); ?>
                            <div class="arka-spec-line"><span style="color:#64748b;"><?php echo esc_html( trim( $kv[0] ?? '' ) ); ?></span><strong style="color:#0f172a;"><?php echo esc_html( trim( $kv[1] ?? '' ) ); ?></strong></div>
                          <?php endforeach; ?>
                        </div>
                      <?php endif; ?>
                    </div>
                  </div>

                  <div style="margin-top:10px;padding:<?php echo $is_phr ? '12px 20px;background:#F7FAF9;border-top:1px solid rgba(10,53,44,0.1);' : ( $is_gold ? '14px 20px 18px;border-top:1px solid rgba(201,162,75,0.25);' : '10px 0 0;border-top:1px solid #f4f4f5;' ); ?>">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                      <div>
                        <?php if ( $c['old_price'] > $c['price'] ) : ?>
                          <del class="tabular-nums" style="font-size:10px;opacity:0.5;display:block;"><?php echo esc_html( $toman( $c['old_price'] ) ); ?></del>
                        <?php elseif ( in_array( $v, array( 'cosmetics-shelf', 'cosmetics-grid' ), true ) ) : ?>
                          <span style="font-size:11px;font-weight:700;color:#52525b;">★ <?php echo esc_html( $fa( $c['rating'] ) ); ?></span>
                        <?php elseif ( $is_gold ) : ?>
                          <span style="font-size:10px;opacity:0.6;display:block;">بهای برآوردی با تابلو</span>
                        <?php endif; ?>
                        <strong class="tabular-nums" style="font-size:<?php echo $is_gold ? '13.5px' : '12.5px'; ?>;font-weight:900;color:<?php echo $is_gold ? '#E7CF8E' : esc_attr( $s['price_color'] ); ?>;">
                          <?php echo esc_html( $toman( $c['price'] ) ); ?>
                        </strong>
                      </div>
                      <button type="button"
                              class="arka-btn arka-add-cart-btn <?php echo $is_rx ? 'arka-rx-locked-btn' : ''; ?>"
                              data-product-id="<?php echo esc_attr( $c['woo_id'] ); ?>"
                              style="padding:<?php echo ( $is_gold || $is_phr ) ? '8px 14px' : '7px 10px'; ?>;font-size:11px;border-radius:<?php echo $is_gold ? '0' : '9'; ?>px;background:<?php echo $is_rx ? '#B45309' : esc_attr( $s['btn_bg'] ); ?>;color:<?php echo esc_attr( $s['btn_color'] ); ?>;">
                        <?php echo esc_html( $is_rx ? 'ثبت نسخه برای خرید' : $c['btn_text'] ); ?>
                      </button>
                    </div>
                  </div>
                </article>
              <?php endforeach; ?>
            </div>
          </div>
        <?php endif; ?>
      </div>
    </section>
    <?php
  }

  protected function content_template() {
    ?>
    <#
    var themeUri = ( window.ArkaWP && ArkaWP.themeUri ) ? ArkaWP.themeUri : '';
    var imgUrl = function(m) {
      var u = (m && m.url) ? m.url : '';
      if (!u) return '';
      return (u.indexOf('http') === 0 || u.indexOf('/') === 0) ? u : themeUri + '/assets/images/' + u;
    };
    view.addInlineEditingAttributes( 'section_kicker', 'none' );
    view.addInlineEditingAttributes( 'section_title', 'none' );
    var v = settings.card_variant || 'cosmetics-grid';
    var cols = Math.max(2, Math.min(5, Number(settings.columns || 4)));
    var isGold = ( 'gold-catalog' === v );
    var isCafe = ( 'cafe-beans' === v );
    #>
    <section class="arka-w arka-catalog-wrap" style="padding:26px 0;background:{{ settings.section_bg }};color:{{ settings.text_color }};">
      <div class="arka-container">
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:18px;">
          <div>
            <# if ( settings.section_kicker ) { #>
              <div {{{ view.getRenderAttributeString( 'section_kicker' ) }}} style="font-size:12px;font-weight:800;color:{{ settings.accent_color }};">{{{ settings.section_kicker }}}</div>
            <# } #>
            <# if ( settings.section_title ) { #>
              <h2 {{{ view.getRenderAttributeString( 'section_title' ) }}} class="{{ isGold ? 'font-gold-display' : (isCafe ? 'font-classic-display' : '') }}" style="font-size:{{ (isGold||isCafe) ? '32px' : '19px' }};font-weight:900;margin:0;">{{{ settings.section_title }}}</h2>
            <# } #>
          </div>
        </div>
        <div class="arka-prod-grid" style="--arka-cols:{{ cols }};">
          <# _.each( settings.items || [], function(c) { #>
            <article class="arka-prod-card {{ isGold ? 'style-gold' : '' }}">
              <div class="arka-prod-thumb"><img src="{{ imgUrl(c.image) }}" alt="{{ c.title }}"></div>
              <div style="padding:10px;">
                <strong style="display:block;font-size:13px;">{{ c.title }}</strong>
                <span style="font-size:12px;color:{{ settings.accent_color }};font-weight:900;">{{ Number(c.price || 0).toLocaleString() }} تومان</span>
              </div>
            </article>
          <# }); #>
        </div>
      </div>
    </section>
    <?php
  }
}
`,
  };
}
