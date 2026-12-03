export function getWpWidgetsPart1(): Record<string, string> {
  return {
    "inc/elementor-widgets/class-arka-header-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Header_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-header'; }
  public function get_title() { return 'هدر و منوی کامل آرکا'; }
  public function get_icon() { return 'eicon-nav-menu'; }
  public function get_categories() { return array( 'arka-studio' ); }

  protected function register_controls() {
    $this->start_controls_section( 'sec_promo', array( 'label' => 'نوار اطلاع‌رسانی بالا' ) );
    $this->add_control( 'show_promo', array(
      'label' => 'نمایش نوار بالا', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes',
    ) );
    $this->add_control( 'promo_text', array(
      'label' => 'متن نوار بالا', 'type' => Controls_Manager::TEXT,
      'default' => 'ارسال رایگان سفارش‌های بالای ۲ میلیون تومان · ضمانت اصالت کالا',
    ) );
    $this->add_control( 'promo_bg', array(
      'label' => 'رنگ پس‌زمینه نوار بالا', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239',
    ) );
    $this->add_control( 'promo_color', array(
      'label' => 'رنگ متن نوار بالا', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_brand', array( 'label' => 'لوگو، سرچ و دکمه‌های هدر' ) );
    $this->add_control( 'demo_theme', array(
      'label' => 'پالت طراحی دمو', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics',
      'options' => array(
        'cosmetics' => 'لوازم آرایشی آرکا',
        'digital'   => 'کالای دیجیتال آرکا مال',
        'beauty'    => 'خانه زیبایی آرکا',
        'gold'      => 'طلا و جواهر آرکا',
        'pharmacy'  => 'داروخانه آرکا',
        'cafe'      => 'کافه و رُستری آرکا',
      ),
    ) );
    $this->add_control( 'logo_image', array(
      'label' => 'تصویر لوگو (اختیاری)', 'type' => Controls_Manager::MEDIA,
    ) );
    $this->add_control( 'logo_text', array(
      'label' => 'نام برند در هدر', 'type' => Controls_Manager::TEXT, 'default' => 'آرکا',
    ) );
    $this->add_control( 'logo_sub', array(
      'label' => 'زیرعنوان لوگو', 'type' => Controls_Manager::TEXT, 'default' => 'بیوتی استور',
    ) );
    $this->add_control( 'show_search', array(
      'label' => 'نمایش نوار جستجو', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes',
    ) );
    $this->add_control( 'search_placeholder', array(
      'label' => 'متن راهنمای جستجو', 'type' => Controls_Manager::TEXT,
      'default' => 'جستجوی محصول، برند یا کد کالا...',
    ) );
    $this->add_control( 'show_cart', array(
      'label' => 'نمایش دکمه سبد خرید ووکامرس', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes',
    ) );
    $this->add_control( 'cta_text', array(
      'label' => 'متن دکمه ویژه هدر', 'type' => Controls_Manager::TEXT, 'default' => 'حساب کاربری',
    ) );
    $this->add_control( 'cta_url', array(
      'label' => 'لینک دکمه ویژه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#account' ),
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_menu', array( 'label' => 'آیتم‌های منو' ) );
    $rep = new Repeater();
    $rep->add_control( 'label', array( 'label' => 'عنوان لینک', 'type' => Controls_Manager::TEXT, 'default' => 'محصولات' ) );
    $rep->add_control( 'url', array( 'label' => 'آدرس لینک', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $this->add_control( 'menu_items', array(
      'label' => 'لینک‌های ناوبری (قابل جابه‌جایی)',
      'type' => Controls_Manager::REPEATER,
      'fields' => $rep->get_controls(),
      'default' => array(
        array( 'label' => 'صفحه اصلی', 'url' => array( 'url' => '#' ) ),
        array( 'label' => 'پیشنهادهای ویژه', 'url' => array( 'url' => '#offers' ) ),
        array( 'label' => 'برندها', 'url' => array( 'url' => '#brands' ) ),
        array( 'label' => 'مجله تخصصی', 'url' => array( 'url' => '#mag' ) ),
        array( 'label' => 'تماس با ما', 'url' => array( 'url' => '#footer' ) ),
      ),
      'title_field' => '{{{ label }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array(
      'label' => 'تنظیمات رنگ و تایپوگرافی', 'tab' => Controls_Manager::TAB_STYLE,
    ) );
    $this->add_control( 'header_bg', array(
      'label' => 'رنگ پس‌زمینه هدر', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF',
    ) );
    $this->add_control( 'header_text', array(
      'label' => 'رنگ متن هدر', 'type' => Controls_Manager::COLOR, 'default' => '#171416',
    ) );
    $this->add_control( 'cta_bg', array(
      'label' => 'رنگ پس‌زمینه دکمه ویژه', 'type' => Controls_Manager::COLOR, 'default' => '#171416',
    ) );
    $this->add_control( 'cta_color', array(
      'label' => 'رنگ متن دکمه ویژه', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF',
    ) );
    $this->add_control( 'cta_radius', array(
      'label' => 'گردی گوشه دکمه‌ها (px)', 'type' => Controls_Manager::SLIDER,
      'range' => array( 'px' => array( 'min' => 0, 'max' => 40 ) ),
      'default' => array( 'size' => 10 ),
    ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'nav_typography', 'selector' => '{{WRAPPER}} .arka-nav-list a',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $demo = ! empty( $s['demo_theme'] ) ? $s['demo_theme'] : 'cosmetics';
    $radius = isset( $s['cta_radius']['size'] ) ? intval( $s['cta_radius']['size'] ) : 10;
    $cart_url = function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#cart';
    $cart_count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
    ?>
    <header class="arka-w arka-header-wrap arka-demo-<?php echo esc_attr( $demo ); ?>" style="background:<?php echo esc_attr( $s['header_bg'] ); ?>;color:<?php echo esc_attr( $s['header_text'] ); ?>;">
      <?php if ( 'yes' === $s['show_promo'] && ! empty( $s['promo_text'] ) ) : ?>
        <div class="arka-promo-bar" style="background:<?php echo esc_attr( $s['promo_bg'] ); ?>;color:<?php echo esc_attr( $s['promo_color'] ); ?>;">
          <?php echo esc_html( $s['promo_text'] ); ?>
        </div>
      <?php endif; ?>

      <div class="arka-header-row">
        <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-brand-wordmark" style="color:<?php echo esc_attr( $s['header_text'] ); ?>;">
          <?php if ( ! empty( $s['logo_image']['url'] ) ) : ?>
            <img src="<?php echo esc_url( $s['logo_image']['url'] ); ?>" alt="<?php echo esc_attr( $s['logo_text'] ); ?>" style="height:36px;width:auto;">
          <?php else : ?>
            <span><?php echo esc_html( $s['logo_text'] ); ?></span>
            <?php if ( ! empty( $s['logo_sub'] ) ) : ?>
              <span style="font-size:11px;font-weight:700;opacity:0.65;"><?php echo esc_html( $s['logo_sub'] ); ?></span>
            <?php endif; ?>
          <?php endif; ?>
        </a>

        <?php if ( 'yes' === $s['show_search'] ) : ?>
          <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-search-form">
            <input type="search" name="s" placeholder="<?php echo esc_attr( $s['search_placeholder'] ); ?>" value="<?php echo esc_attr( get_search_query() ); ?>">
            <?php if ( class_exists( 'WooCommerce' ) ) : ?><input type="hidden" name="post_type" value="product"><?php endif; ?>
            <button type="submit" style="background:<?php echo esc_attr( $s['cta_bg'] ); ?>;color:<?php echo esc_attr( $s['cta_color'] ); ?>;">جستجو</button>
          </form>
        <?php endif; ?>

        <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">
          <?php if ( ! empty( $s['cta_text'] ) ) : ?>
            <a href="<?php echo esc_url( $s['cta_url']['url'] ?? '#' ); ?>" class="arka-btn" style="padding:8px 14px;font-size:12px;border-radius:<?php echo esc_attr( $radius ); ?>px;background:<?php echo esc_attr( $s['cta_bg'] ); ?>;color:<?php echo esc_attr( $s['cta_color'] ); ?>;">
              <?php echo esc_html( $s['cta_text'] ); ?>
            </a>
          <?php endif; ?>

          <?php if ( 'yes' === $s['show_cart'] ) : ?>
            <a href="<?php echo esc_url( $cart_url ); ?>" class="arka-btn" style="padding:8px 14px;font-size:12px;border-radius:<?php echo esc_attr( $radius ); ?>px;border:1px solid rgba(128,128,128,0.28);background:transparent;color:<?php echo esc_attr( $s['header_text'] ); ?>;">
              سبد خرید (<span class="arka-cart-count"><?php echo esc_html( function_exists( 'arka_to_fa' ) ? arka_to_fa( $cart_count ) : $cart_count ); ?></span>)
            </a>
          <?php endif; ?>
        </div>
      </div>

      <?php if ( ! empty( $s['menu_items'] ) ) : ?>
        <nav class="arka-nav-strip">
          <ul class="arka-nav-list">
            <?php foreach ( $s['menu_items'] as $item ) : ?>
              <li>
                <a href="<?php echo esc_url( $item['url']['url'] ?? '#' ); ?>"><?php echo esc_html( $item['label'] ); ?></a>
              </li>
            <?php endforeach; ?>
          </ul>
        </nav>
      <?php endif; ?>
    </header>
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
  public function get_title() { return 'هیرو و بنر اصلی آرکا'; }
  public function get_icon() { return 'eicon-banner'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      if ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) {
        return $url;
      }
      return ARKA_THEME_URI . '/assets/images/' . $url;
    }
    if ( is_string( $img ) && ! empty( $img ) ) {
      return strpos( $img, 'http' ) === 0 ? $img : ARKA_THEME_URI . '/assets/images/' . $img;
    }
    return ARKA_THEME_URI . '/assets/images/cosmetics_hero_editorial_1796303326874.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_content', array( 'label' => 'محتوای هیرو و دکمه‌ها' ) );
    $this->add_control( 'demo_theme', array(
      'label' => 'سبک بصری دمو', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics',
      'options' => array(
        'cosmetics' => 'آرایشی روشن و مدرن',
        'digital'   => 'کالای دیجیتال آبی رویال',
        'beauty'    => 'خانه زیبایی کرم و قوس‌دار',
        'gold'      => 'طلا و جواهر لاجوردی و طلایی',
        'pharmacy'  => 'داروخانه بالینی سبز زیتونی',
        'cafe'      => 'کافه رُستری کاغذ کتان',
      ),
    ) );
    $this->add_control( 'kicker', array(
      'label' => 'روتیتر (Kicker)', 'type' => Controls_Manager::TEXT, 'default' => 'کالکشن ویژه ۱۴۰۵ آرکا',
    ) );
    $this->add_control( 'headline', array(
      'label' => 'تیتر اصلی', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2,
      'default' => 'درخشش طبیعی پوست با سرم‌های علمی',
    ) );
    $this->add_control( 'subtitle', array(
      'label' => 'توضیحات زیر تیتر', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3,
      'default' => 'انتخاب تخصصی محصولات آرایشی، مراقبت پوستی و عطرهای اورجینال با مشاوره تخصصی.',
    ) );
    $this->add_control( 'hero_image', array(
      'label' => 'تصویر اصلی هیرو', 'type' => Controls_Manager::MEDIA,
      'default' => array( 'url' => 'cosmetics_hero_editorial_1796303326874.jpg' ),
    ) );
    $this->add_control( 'use_arch', array(
      'label' => 'قاب قوس‌دار برای تصویر (ویژه زیبایی/طلا)', 'type' => Controls_Manager::SWITCHER, 'default' => '',
    ) );
    $this->add_control( 'flip_columns', array(
      'label' => 'جابه‌جایی جای متن و تصویر', 'type' => Controls_Manager::SWITCHER, 'default' => '',
    ) );

    $btn_rep = new Repeater();
    $btn_rep->add_control( 'text', array( 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده محصولات' ) );
    $btn_rep->add_control( 'url', array( 'label' => 'لینک دکمه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $btn_rep->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه دکمه', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $btn_rep->add_control( 'text_color', array( 'label' => 'رنگ متن دکمه', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $btn_rep->add_control( 'border_color', array( 'label' => 'رنگ حاشیه دکمه', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $btn_rep->add_control( 'radius', array(
      'label' => 'گردی گوشه (px)', 'type' => Controls_Manager::NUMBER, 'default' => 12,
    ) );

    $this->add_control( 'buttons', array(
      'label' => 'دکمه‌های فراخوان (قابل افزودن، حذف و تغییر رنگ)',
      'type' => Controls_Manager::REPEATER,
      'fields' => $btn_rep->get_controls(),
      'default' => array(
        array( 'text' => 'خرید کالکشن جدید', 'url' => array( 'url' => '#products' ), 'bg_color' => '#9F1239', 'text_color' => '#FFFFFF', 'border_color' => 'transparent', 'radius' => 12 ),
        array( 'text' => 'مشاوره رایگان', 'url' => array( 'url' => '#tools' ), 'bg_color' => 'transparent', 'text_color' => '#171416', 'border_color' => '#171416', 'radius' => 12 ),
      ),
      'title_field' => '{{{ text }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array(
      'label' => 'استایل، رنگ و تایپوگرافی', 'tab' => Controls_Manager::TAB_STYLE,
    ) );
    $this->add_control( 'box_bg', array(
      'label' => 'پس‌زمینه کادر هیرو', 'type' => Controls_Manager::COLOR, 'default' => '#F3EFF1',
    ) );
    $this->add_control( 'box_text', array(
      'label' => 'رنگ متن کادر هیرو', 'type' => Controls_Manager::COLOR, 'default' => '#171416',
    ) );
    $this->add_control( 'kicker_color', array(
      'label' => 'رنگ روتیتر', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239',
    ) );
    $this->add_control( 'card_radius', array(
      'label' => 'گردی گوشه باکس هیرو (px)', 'type' => Controls_Manager::SLIDER,
      'range' => array( 'px' => array( 'min' => 0, 'max' => 48 ) ),
      'default' => array( 'size' => 18 ),
    ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'title_typography', 'selector' => '{{WRAPPER}} .arka-hero-title',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $demo = ! empty( $s['demo_theme'] ) ? $s['demo_theme'] : 'cosmetics';
    $img_url = $this->resolve_img( $s['hero_image'] );
    $flip = ( 'yes' === $s['flip_columns'] );
    $sharp = ( 'gold' === $demo );
    $radius = isset( $s['card_radius']['size'] ) ? intval( $s['card_radius']['size'] ) : 18;
    if ( $sharp ) { $radius = 0; }
    ?>
    <section class="arka-w arka-demo-<?php echo esc_attr( $demo ); ?>" style="padding:18px 0;">
      <div class="arka-hero-box">
        <div class="arka-hero-card <?php echo $sharp ? 'is-sharp' : ''; ?>" style="background:<?php echo esc_attr( $s['box_bg'] ); ?>;color:<?php echo esc_attr( $s['box_text'] ); ?>;border-radius:<?php echo esc_attr( $radius ); ?>px;">
          <div class="arka-hero-copy" style="<?php echo $flip ? 'order:2;' : 'order:1;'; ?>">
            <?php if ( ! empty( $s['kicker'] ) ) : ?>
              <span style="font-size:12px;font-weight:800;color:<?php echo esc_attr( $s['kicker_color'] ); ?>;">
                <?php echo esc_html( $s['kicker'] ); ?>
              </span>
            <?php endif; ?>
            <h1 class="arka-hero-title"><?php echo esc_html( $s['headline'] ); ?></h1>
            <?php if ( ! empty( $s['subtitle'] ) ) : ?>
              <p style="font-size:14px;line-height:1.85;opacity:0.86;margin:0;">
                <?php echo esc_html( $s['subtitle'] ); ?>
              </p>
            <?php endif; ?>
            <?php if ( ! empty( $s['buttons'] ) ) : ?>
              <div class="arka-hero-actions">
                <?php foreach ( $s['buttons'] as $btn ) :
                  $r = isset( $btn['radius'] ) ? intval( $btn['radius'] ) : 12;
                  if ( $sharp ) { $r = 0; }
                ?>
                  <a href="<?php echo esc_url( $btn['url']['url'] ?? '#' ); ?>"
                     class="arka-btn"
                     style="padding:11px 22px;font-size:13px;background:<?php echo esc_attr( $btn['bg_color'] ); ?>;color:<?php echo esc_attr( $btn['text_color'] ); ?>;border-color:<?php echo esc_attr( $btn['border_color'] ); ?>;border-radius:<?php echo esc_attr( $r ); ?>px;">
                    <?php echo esc_html( $btn['text'] ); ?>
                  </a>
                <?php endforeach; ?>
              </div>
            <?php endif; ?>
          </div>
          <div class="arka-hero-media <?php echo ( 'yes' === $s['use_arch'] ) ? 'arka-arch-frame' : ''; ?>" style="<?php echo $flip ? 'order:1;' : 'order:2;'; ?>">
            <img src="<?php echo esc_url( $img_url ); ?>" alt="<?php echo esc_attr( $s['headline'] ); ?>">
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
    $this->start_controls_section( 'sec_stories', array( 'label' => 'لیست استوری‌ها' ) );
    $this->add_control( 'section_title', array(
      'label' => 'عنوان ریل استوری', 'type' => Controls_Manager::TEXT, 'default' => 'داستان‌های امروز و پشت‌صحنه',
    ) );
    $this->add_control( 'ring_color', array(
      'label' => 'رنگ حلقه استوری', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239',
    ) );

    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'عنوان زیر دایره', 'type' => Controls_Manager::TEXT, 'default' => 'ترند جدید' ) );
    $rep->add_control( 'cover', array(
      'label' => 'تصویر استوری', 'type' => Controls_Manager::MEDIA,
      'default' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ),
    ) );
    $rep->add_control( 'slide_sub', array( 'label' => 'زیرعنوان داخل مودال', 'type' => Controls_Manager::TEXT, 'default' => 'معرفی تخصصی آرکا' ) );
    $rep->add_control( 'caption', array( 'label' => 'متن کامل داخل استوری', 'type' => Controls_Manager::TEXTAREA, 'default' => 'نمای نزدیک و تست رنگ روی پوست واقعی با ماندگاری ۲۴ ساعته.' ) );
    $rep->add_control( 'cta_text', array( 'label' => 'متن دکمه داخل استوری', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده محصول' ) );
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
    ?>
    <section class="arka-w arka-stories-wrapper" style="padding:18px 0;">
      <div class="arka-container">
        <?php if ( ! empty( $s['section_title'] ) ) : ?>
          <h3 style="font-size:15px;font-weight:900;margin:0 0 12px;"><?php echo esc_html( $s['section_title'] ); ?></h3>
        <?php endif; ?>
        <div class="arka-stories-rail">
          <?php foreach ( $s['stories'] as $st ) :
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
      </div>
      <div class="arka-story-modal">
        <div class="arka-story-dialog">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div class="arka-story-m-title" style="font-weight:900;font-size:16px;"></div>
              <div class="arka-story-m-sub" style="font-size:11px;opacity:0.8;"></div>
            </div>
            <button type="button" class="arka-story-close" style="background:rgba(255,255,255,0.2);border:0;color:#fff;width:32px;height:32px;border-radius:999px;cursor:pointer;">✕</button>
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
}
`,

    "inc/elementor-widgets/class-arka-woo-products-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Woo_Products_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-woo-products'; }
  public function get_title() { return 'محصولات ووکامرس و کاتالوگ آرکا'; }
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
    $this->start_controls_section( 'sec_header', array( 'label' => 'سربرگ و منبع محصولات' ) );
    $this->add_control( 'section_title', array(
      'label' => 'عنوان بخش', 'type' => Controls_Manager::TEXT, 'default' => 'منتخب محصولات و پیشنهادهای ویژه',
    ) );
    $this->add_control( 'view_all_text', array(
      'label' => 'متن لینک مشاهده همه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده همه کالاها ←',
    ) );
    $this->add_control( 'view_all_url', array(
      'label' => 'لینک مشاهده همه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#shop' ),
    ) );
    $this->add_control( 'data_source', array(
      'label' => 'منبع دریافت محصولات', 'type' => Controls_Manager::SELECT, 'default' => 'hybrid',
      'options' => array(
        'hybrid' => 'هوشمند (ووکامرس زنده + لیست دستی المنتور)',
        'woo'    => 'فقط محصولات ووکامرس',
        'custom' => 'فقط لیست دستی قابل ویرایش در المنتور',
      ),
    ) );
    $this->add_control( 'woo_limit', array(
      'label' => 'تعداد محصولات ووکامرس', 'type' => Controls_Manager::NUMBER, 'default' => 8,
    ) );
    $this->add_control( 'card_variant', array(
      'label' => 'استایل کارت محصول', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics',
      'options' => array(
        'cosmetics'      => 'آرایشی (دارای سواچ رنگ)',
        'digital'        => 'دیجیتال استاندارد (روشن)',
        'digital-laptop' => 'دیجیتال لپ‌تاپ (مشخصات ۴ خطی)',
        'gold'           => 'طلا و جواهر (لاجوردی تیز)',
        'pharmacy'       => 'داروخانه (دارای کد IRC)',
        'cafe'           => 'کافه رُستری (شاخص نقطه‌ای طعم)',
      ),
    ) );
    $this->add_control( 'layout_mode', array(
      'label' => 'نوع چیدمان', 'type' => Controls_Manager::SELECT, 'default' => 'grid',
      'options' => array( 'grid' => 'شبکه‌ای (Grid)', 'carousel' => 'اسکرول افقی (Row)' ),
    ) );
    $this->add_control( 'columns', array(
      'label' => 'تعداد ستون در دسکتاپ', 'type' => Controls_Manager::NUMBER, 'default' => 4, 'min' => 2, 'max' => 5,
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_items', array( 'label' => 'آیتم‌های دستی / پیش‌فرض دمو' ) );
    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'نام محصول', 'type' => Controls_Manager::TEXT, 'default' => 'سرم نیاسینامید ۱۰٪ آرکا' ) );
    $rep->add_control( 'brand_or_cat', array( 'label' => 'برند یا دسته‌بندی', 'type' => Controls_Manager::TEXT, 'default' => 'اوردینری' ) );
    $rep->add_control( 'image', array(
      'label' => 'تصویر محصول', 'type' => Controls_Manager::MEDIA,
      'default' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ),
    ) );
    $rep->add_control( 'price', array( 'label' => 'قیمت فعلی (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 890000 ) );
    $rep->add_control( 'old_price', array( 'label' => 'قیمت قبل از تخفیف', 'type' => Controls_Manager::NUMBER, 'default' => 1120000 ) );
    $rep->add_control( 'discount_pct', array( 'label' => 'درصد تخفیف (اختیاری)', 'type' => Controls_Manager::NUMBER, 'default' => 20 ) );
    $rep->add_control( 'irc_or_badge', array( 'label' => 'کد IRC / نشان ویژه', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'shades_csv', array(
      'label' => 'سواچ رنگ (فرمت: نام:#کد، نام۲:#کد۲)', 'type' => Controls_Manager::TEXT, 'default' => '',
    ) );
    $rep->add_control( 'specs_4lines', array(
      'label' => 'مشخصات ۴ خطی لپ‌تاپ (هر خط: کلید|مقدار)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 4, 'default' => '',
    ) );
    $rep->add_control( 'tasting_dots', array( 'label' => 'شدت طعم کافه (۱ تا ۵)', 'type' => Controls_Manager::NUMBER, 'default' => 4 ) );
    $rep->add_control( 'btn_text', array( 'label' => 'متن دکمه خرید', 'type' => Controls_Manager::TEXT, 'default' => 'افزودن به سبد' ) );
    $rep->add_control( 'link_url', array( 'label' => 'لینک صفحه محصول', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
    $rep->add_control( 'woo_id', array( 'label' => 'آی‌دی محصول ووکامرس (اختیاری)', 'type' => Controls_Manager::NUMBER, 'default' => 0 ) );

    $this->add_control( 'items', array(
      'label' => 'محصولات', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'سرم نیاسینامید ۱۰٪ آرکا', 'brand_or_cat' => 'مراقبت پوست', 'price' => 890000, 'old_price' => 1120000, 'discount_pct' => 20, 'image' => array( 'url' => 'cosmetics_skincare_dropper_1796303325499.jpg' ) ),
        array( 'title' => 'رژ لب مخملی ولوت', 'brand_or_cat' => 'آرایش لب', 'price' => 1240000, 'old_price' => 1450000, 'discount_pct' => 14, 'shades_csv' => 'رز چوبی:#9E5B61,قرمز یاقوتی:#7A263C,نود هلویی:#C48C7D', 'image' => array( 'url' => 'cosmetics_makeup_kit_1796303326826.jpg' ) ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array(
      'label' => 'رنگ‌بندی و استایل کارت و دکمه', 'tab' => Controls_Manager::TAB_STYLE,
    ) );
    $this->add_control( 'btn_bg', array( 'label' => 'رنگ پس‌زمینه دکمه', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'btn_color', array( 'label' => 'رنگ متن دکمه', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'price_color', array( 'label' => 'رنگ قیمت', 'type' => Controls_Manager::COLOR, 'default' => '#0F172A' ) );
    $this->add_control( 'badge_bg', array( 'label' => 'رنگ نشان تخفیف', 'type' => Controls_Manager::COLOR, 'default' => '#E11D48' ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'prod_title_typo', 'selector' => '{{WRAPPER}} .arka-prod-title',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $variant = ! empty( $s['card_variant'] ) ? $s['card_variant'] : 'cosmetics';
    $cols = max( 2, min( 5, intval( $s['columns'] ?: 4 ) ) );
    $cards = array();

    if ( class_exists( 'WooCommerce' ) && in_array( $s['data_source'], array( 'woo', 'hybrid' ), true ) ) {
      $wc_products = wc_get_products( array( 'limit' => intval( $s['woo_limit'] ?: 8 ), 'status' => 'publish' ) );
      foreach ( $wc_products as $p ) {
        $reg = (float) $p->get_regular_price();
        $cur = (float) $p->get_price();
        $disc = ( $reg > 0 && $cur > 0 && $cur < $reg ) ? round( ( ( $reg - $cur ) / $reg ) * 100 ) : 0;
        $cards[] = array(
          'title'        => $p->get_name(),
          'brand_or_cat' => wp_strip_all_tags( wc_get_product_category_list( $p->get_id() ) ),
          'image_url'    => get_the_post_thumbnail_url( $p->get_id(), 'medium_large' ) ?: ARKA_THEME_URI . '/assets/images/cosmetics_makeup_kit_1796303326826.jpg',
          'price'        => $cur,
          'old_price'    => ( $reg > $cur ) ? $reg : 0,
          'discount_pct' => $disc,
          'irc_or_badge' => $p->get_sku(),
          'shades_csv'   => '',
          'specs_4lines' => '',
          'tasting_dots' => 4,
          'btn_text'     => 'افزودن به سبد',
          'link'         => get_permalink( $p->get_id() ),
          'woo_id'       => $p->get_id(),
        );
      }
    }

    if ( 'custom' === $s['data_source'] || ( 'hybrid' === $s['data_source'] && empty( $cards ) ) ) {
      foreach ( (array) $s['items'] as $item ) {
        $cards[] = array(
          'title'        => $item['title'],
          'brand_or_cat' => $item['brand_or_cat'],
          'image_url'    => $this->resolve_img( $item['image'] ),
          'price'        => floatval( $item['price'] ),
          'old_price'    => floatval( $item['old_price'] ),
          'discount_pct' => intval( $item['discount_pct'] ),
          'irc_or_badge' => $item['irc_or_badge'],
          'shades_csv'   => $item['shades_csv'],
          'specs_4lines' => $item['specs_4lines'],
          'tasting_dots' => intval( $item['tasting_dots'] ),
          'btn_text'     => $item['btn_text'] ?: 'افزودن به سبد',
          'link'         => $item['link_url']['url'] ?? '#',
          'woo_id'       => intval( $item['woo_id'] ),
        );
      }
    }

    $card_cls = 'arka-prod-card';
    if ( 'gold' === $variant ) { $card_cls .= ' style-gold'; }
    if ( 'cafe' === $variant ) { $card_cls .= ' style-cafe'; }
    $wrap_cls = ( 'carousel' === $s['layout_mode'] ) ? 'arka-prod-row' : 'arka-prod-grid';
    $fa = function( $v ) { return function_exists( 'arka_to_fa' ) ? arka_to_fa( $v ) : $v; };
    $toman = function( $v ) { return function_exists( 'arka_format_toman' ) ? arka_format_toman( $v ) : number_format( $v ) . ' تومان'; };
    ?>
    <section class="arka-w" style="padding:24px 0;">
      <div class="arka-container">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;gap:12px;">
          <h2 style="font-size:20px;font-weight:900;margin:0;"><?php echo esc_html( $s['section_title'] ); ?></h2>
          <?php if ( ! empty( $s['view_all_text'] ) ) : ?>
            <a href="<?php echo esc_url( $s['view_all_url']['url'] ?? '#' ); ?>" style="font-size:12px;font-weight:800;text-decoration:none;color:inherit;opacity:0.8;">
              <?php echo esc_html( $s['view_all_text'] ); ?>
            </a>
          <?php endif; ?>
        </div>

        <div class="<?php echo esc_attr( $wrap_cls ); ?>" style="--arka-cols:<?php echo esc_attr( $cols ); ?>;">
          <?php foreach ( $cards as $c ) : ?>
            <article class="<?php echo esc_attr( $card_cls ); ?>">
              <div>
                <div class="arka-prod-thumb">
                  <img src="<?php echo esc_url( $c['image_url'] ); ?>" alt="<?php echo esc_attr( $c['title'] ); ?>">
                  <?php if ( $c['discount_pct'] > 0 ) : ?>
                    <span class="arka-discount-badge" style="background:<?php echo esc_attr( $s['badge_bg'] ); ?>;">
                      ٪<?php echo esc_html( $fa( $c['discount_pct'] ) ); ?> تخفیف
                    </span>
                  <?php endif; ?>
                  <?php if ( ! empty( $c['irc_or_badge'] ) ) : ?>
                    <span class="arka-irc-tag"><?php echo esc_html( $c['irc_or_badge'] ); ?></span>
                  <?php endif; ?>
                </div>

                <?php if ( ! empty( $c['brand_or_cat'] ) ) : ?>
                  <div style="font-size:11px;font-weight:700;opacity:0.65;margin-bottom:4px;"><?php echo esc_html( $c['brand_or_cat'] ); ?></div>
                <?php endif; ?>

                <a href="<?php echo esc_url( $c['link'] ); ?>" class="arka-prod-title" style="display:block;font-size:13px;font-weight:800;text-decoration:none;color:inherit;line-height:1.6;">
                  <?php echo esc_html( $c['title'] ); ?>
                </a>

                <?php if ( 'cosmetics' === $variant && ! empty( $c['shades_csv'] ) ) :
                  $pairs = array_filter( array_map( 'trim', explode( ',', $c['shades_csv'] ) ) );
                ?>
                  <div class="arka-swatches">
                    <?php foreach ( $pairs as $idx => $pair ) :
                      $parts = explode( ':', $pair );
                      $s_name = trim( $parts[0] ?? 'رنگ' );
                      $s_hex = trim( $parts[1] ?? '#9E5B61' );
                    ?>
                      <button type="button" class="arka-swatch-dot <?php echo 0 === $idx ? 'active' : ''; ?>"
                              style="background:<?php echo esc_attr( $s_hex ); ?>;"
                              data-shade="<?php echo esc_attr( $s_name ); ?>"
                              title="<?php echo esc_attr( $s_name ); ?>"></button>
                    <?php endforeach; ?>
                    <span class="arka-active-shade-label" style="font-size:10px;opacity:0.7;"></span>
                  </div>
                <?php endif; ?>

                <?php if ( 'digital-laptop' === $variant && ! empty( $c['specs_4lines'] ) ) :
                  $lines = array_slice( array_filter( array_map( 'trim', explode( "\\n", $c['specs_4lines'] ) ) ), 0, 4 );
                ?>
                  <div class="arka-laptop-specs">
                    <?php foreach ( $lines as $line ) :
                      $kv = explode( '|', $line );
                    ?>
                      <div class="arka-spec-line">
                        <span class="arka-spec-k"><?php echo esc_html( trim( $kv[0] ?? '' ) ); ?></span>
                        <span class="arka-spec-v"><?php echo esc_html( trim( $kv[1] ?? '' ) ); ?></span>
                      </div>
                    <?php endforeach; ?>
                  </div>
                <?php endif; ?>

                <?php if ( 'cafe' === $variant ) :
                  $dots = max( 1, min( 5, intval( $c['tasting_dots'] ) ) );
                ?>
                  <div style="display:flex;align-items:center;gap:8px;margin-top:8px;">
                    <span style="font-size:10px;opacity:0.7;">غلظت رُست:</span>
                    <span class="arka-tasting-dots">
                      <?php for ( $i = 1; $i <= 5; $i++ ) : ?>
                        <span class="<?php echo $i <= $dots ? 'arka-dot-filled' : 'arka-dot-empty'; ?>"></span>
                      <?php endfor; ?>
                    </span>
                  </div>
                <?php endif; ?>
              </div>

              <div style="margin-top:12px;padding-top:10px;border-top:1px solid rgba(128,128,128,0.14);">
                <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px;">
                  <span class="tabular-nums" style="font-size:14px;font-weight:900;color:<?php echo 'gold' === $variant ? '#C9A24B' : esc_attr( $s['price_color'] ); ?>;">
                    <?php echo esc_html( $toman( $c['price'] ) ); ?>
                  </span>
                  <?php if ( $c['old_price'] > $c['price'] ) : ?>
                    <del class="tabular-nums" style="font-size:11px;opacity:0.5;"><?php echo esc_html( $toman( $c['old_price'] ) ); ?></del>
                  <?php endif; ?>
                </div>
                <button type="button"
                        class="arka-btn arka-add-cart-btn"
                        data-product-id="<?php echo esc_attr( $c['woo_id'] ); ?>"
                        data-title="<?php echo esc_attr( $c['title'] ); ?>"
                        style="width:100%;padding:9px 12px;font-size:12px;border-radius:<?php echo ( 'gold' === $variant || 'cafe' === $variant ) ? '0' : '10'; ?>px;background:<?php echo esc_attr( $s['btn_bg'] ); ?>;color:<?php echo esc_attr( $s['btn_color'] ); ?>;">
                  <?php echo esc_html( $c['btn_text'] ); ?>
                </button>
              </div>
            </article>
          <?php endforeach; ?>
        </div>
      </div>
    </section>
    <?php
  }
}
`,
  };
}
