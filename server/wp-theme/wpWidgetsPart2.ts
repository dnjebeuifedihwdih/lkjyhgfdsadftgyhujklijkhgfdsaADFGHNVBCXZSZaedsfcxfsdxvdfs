export function getWpWidgetsPart2(): Record<string, string> {
  return {
    "inc/elementor-widgets/class-arka-banners-categories-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;

class Arka_Banners_Categories_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-banners-categories'; }
  public function get_title() { return 'دسته‌بندی‌ها، برندها و بنرهای آرکا'; }
  public function get_icon() { return 'eicon-gallery-grid'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    return ARKA_THEME_URI . '/assets/images/digital_light_phone_hero_1796301878615.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_cfg', array( 'label' => 'حالت نمایش و عنوان' ) );
    $this->add_control( 'section_title', array( 'label' => 'عنوان بخش (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'display_mode', array(
      'label' => 'نوع نمایش بخش', 'type' => Controls_Manager::SELECT, 'default' => 'category-tiles',
      'options' => array(
        'brand-circles'  => 'دایره‌های برندها (لوازم آرایشی)',
        'category-tiles' => 'کاشی‌های دسته‌بندی مربعی (دیجیتال / آرایشی)',
        'promo-duo'      => 'بنرهای تبلیغاتی دوتایی',
        'promo-trio'     => 'بنرهای کاربردی سه‌تایی',
        'full-banner'    => 'بنر عریض تمام‌عرض',
      ),
    ) );

    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'عنوان اصلی', 'type' => Controls_Manager::TEXT, 'default' => 'گوشی موبایل' ) );
    $rep->add_control( 'subtitle', array( 'label' => 'زیرعنوان / توضیح', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'latin_badge', array( 'label' => 'نشان کوتاه لاتین (برای دایره برند)', 'type' => Controls_Manager::TEXT, 'default' => 'LOREAL' ) );
    $rep->add_control( 'image', array(
      'label' => 'تصویر', 'type' => Controls_Manager::MEDIA,
      'default' => array( 'url' => 'digital_light_phone_hero_1796301878615.jpg' ),
    ) );
    $rep->add_control( 'btn_text', array( 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده' ) );
    $rep->add_control( 'link_url', array( 'label' => 'لینک مقصد', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $rep->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه آیتم', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $rep->add_control( 'text_color', array( 'label' => 'رنگ متن آیتم', 'type' => Controls_Manager::COLOR, 'default' => '#0F172A' ) );

    $this->add_control( 'items', array(
      'label' => 'آیتم‌ها (قابل جابه‌جایی، افزودن و ویرایش)',
      'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'موبایل', 'image' => array( 'url' => 'digital_light_phone_hero_1796301878615.jpg' ) ),
        array( 'title' => 'لپ‌تاپ', 'image' => array( 'url' => 'digital_light_laptop_1796301877367.jpg' ) ),
        array( 'title' => 'هدفون و صدا', 'image' => array( 'url' => 'digital_light_headphones_1796301877442.jpg' ) ),
        array( 'title' => 'ساعت هوشمند', 'image' => array( 'url' => 'digital_light_watch_1796301878540.jpg' ) ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array(
      'label' => 'ابعاد و گوشه‌ها', 'tab' => Controls_Manager::TAB_STYLE,
    ) );
    $this->add_control( 'tile_radius', array(
      'label' => 'گردی گوشه کارت‌ها (px)', 'type' => Controls_Manager::SLIDER,
      'range' => array( 'px' => array( 'min' => 0, 'max' => 36 ) ), 'default' => array( 'size' => 14 ),
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $mode = $s['display_mode'] ?: 'category-tiles';
    $radius = isset( $s['tile_radius']['size'] ) ? intval( $s['tile_radius']['size'] ) : 14;
    ?>
    <section class="arka-w" style="padding:18px 0;">
      <div class="arka-container">
        <?php if ( ! empty( $s['section_title'] ) ) : ?>
          <h2 style="font-size:19px;font-weight:900;margin:0 0 14px;"><?php echo esc_html( $s['section_title'] ); ?></h2>
        <?php endif; ?>

        <?php if ( 'brand-circles' === $mode ) : ?>
          <div class="arka-brand-circles">
            <?php foreach ( $s['items'] as $it ) : ?>
              <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#' ); ?>" class="arka-brand-circle">
                <span class="arka-brand-badge" style="background:<?php echo esc_attr( $it['bg_color'] ); ?>;color:<?php echo esc_attr( $it['text_color'] ); ?>;">
                  <?php echo esc_html( $it['latin_badge'] ?: $it['title'] ); ?>
                </span>
                <span style="font-size:11px;font-weight:700;"><?php echo esc_html( $it['title'] ); ?></span>
              </a>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'category-tiles' === $mode ) : ?>
          <div class="arka-cat-grid">
            <?php foreach ( $s['items'] as $it ) : ?>
              <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#' ); ?>" class="arka-cat-tile" style="border-radius:<?php echo esc_attr( $radius ); ?>px;background:<?php echo esc_attr( $it['bg_color'] ); ?>;color:<?php echo esc_attr( $it['text_color'] ); ?>;">
                <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>">
                <span style="font-size:12px;font-weight:800;"><?php echo esc_html( $it['title'] ); ?></span>
              </a>
            <?php endforeach; ?>
          </div>

        <?php else :
          $cols = ( 'promo-duo' === $mode ) ? 'repeat(auto-fit, minmax(300px, 1fr))' : ( 'promo-trio' === $mode ? 'repeat(auto-fit, minmax(250px, 1fr))' : '1fr' );
        ?>
          <div style="display:grid;grid-template-columns:<?php echo esc_attr( $cols ); ?>;gap:16px;">
            <?php foreach ( $s['items'] as $it ) : ?>
              <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#' ); ?>"
                 style="display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:16px;padding:24px;border-radius:<?php echo esc_attr( $radius ); ?>px;background:<?php echo esc_attr( $it['bg_color'] ); ?>;color:<?php echo esc_attr( $it['text_color'] ); ?>;text-decoration:none;border:1px solid rgba(0,0,0,0.08);overflow:hidden;">
                <div>
                  <?php if ( ! empty( $it['subtitle'] ) ) : ?>
                    <div style="font-size:11px;font-weight:800;opacity:0.75;margin-bottom:6px;"><?php echo esc_html( $it['subtitle'] ); ?></div>
                  <?php endif; ?>
                  <h3 style="font-size:18px;font-weight:900;margin:0 0 12px;line-height:1.4;"><?php echo esc_html( $it['title'] ); ?></h3>
                  <?php if ( ! empty( $it['btn_text'] ) ) : ?>
                    <span class="arka-btn" style="padding:8px 16px;border-radius:10px;background:<?php echo esc_attr( $it['text_color'] ); ?>;color:<?php echo esc_attr( $it['bg_color'] ); ?>;font-size:12px;">
                      <?php echo esc_html( $it['btn_text'] ); ?>
                    </span>
                  <?php endif; ?>
                </div>
                <div style="aspect-ratio:4/3;border-radius:12px;overflow:hidden;">
                  <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
                </div>
              </a>
            <?php endforeach; ?>
          </div>
        <?php endif; ?>
      </div>
    </section>
    <?php
  }
}
`,

    "inc/elementor-widgets/class-arka-interactive-tools-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;

class Arka_Interactive_Tools_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-interactive-tools'; }
  public function get_title() { return 'ابزارهای تعاملی تخصصی آرکا'; }
  public function get_icon() { return 'eicon-cogs'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    return ARKA_THEME_URI . '/assets/images/beauty_hero_editorial_1796300285100.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_tool', array( 'label' => 'نوع ابزار تعاملی' ) );
    $this->add_control( 'tool_type', array(
      'label' => 'انتخاب ابزار', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics_routine',
      'options' => array(
        'gold_calculator'      => 'محاسبه‌گر شفاف فاکتور طلا (۱۸/۲۱/۲۴ عیار)',
        'digital_installments' => 'ماشین‌حساب خرید اقساطی دیجیتال',
        'cosmetics_routine'    => 'روتین‌ساز پوست و مو با تب‌ها',
        'beauty_before_after'  => 'اسلایدر مقایسه قبل و بعد سالن زیبایی',
        'pharmacy_rx'          => 'فرم ثبت نسخه الکترونیک داروخانه',
      ),
    ) );
    $this->add_control( 'title', array( 'label' => 'عنوان بخش', 'type' => Controls_Manager::TEXT, 'default' => 'روتین‌ساز سه‌مرحله‌ای پوست آرکا' ) );
    $this->add_control( 'subtitle', array( 'label' => 'توضیح ابزار', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => 'نوع پوست خود را انتخاب کنید تا ست پیشنهادی با تخفیف ویژه نمایش داده شود.' ) );
    $this->add_control( 'gold_base_price', array( 'label' => 'نرخ هر گرم طلای ۱۸ عیار (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 6420000 ) );
    $this->add_control( 'digital_default_price', array( 'label' => 'مبلغ پیش‌فرض خرید قسطی (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 68500000 ) );
    $this->add_control( 'before_img', array( 'label' => 'تصویر قبل (ویژه قبل و بعد)', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'beauty_hero_editorial_1796300285100.jpg' ) ) );
    $this->add_control( 'after_img', array( 'label' => 'تصویر بعد (ویژه قبل و بعد)', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'beauty_lookbook_atelier_1796300287473.jpg' ) ) );

    $rep = new Repeater();
    $rep->add_control( 'tab_label', array( 'label' => 'عنوان تب (مثلاً: پوست چرب و مستعد آکنه)', 'type' => Controls_Manager::TEXT, 'default' => 'پوست چرب و مختلط' ) );
    $rep->add_control( 'step_items', array( 'label' => 'مراحل روتین (هر خط یک محصول)', 'type' => Controls_Manager::TEXTAREA, 'default' => "۱. فوم شستشوی سالیسیلیک\n۲. سرم نیاسینامید ۱۰٪\n۳. ضدآفتاب فلوئید بدون چربی" ) );
    $rep->add_control( 'bundle_price', array( 'label' => 'قیمت پکیج کامل (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 2480000 ) );
    $this->add_control( 'routines', array(
      'label' => 'تب‌های روتین پوستی', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'tab_label' => 'پوست چرب و مختلط', 'step_items' => "۱. فوم شستشوی متعادل‌کننده\n۲. سرم نیاسینامید و زینک\n۳. ضدآفتاب سبک مات", 'bundle_price' => 2480000 ),
        array( 'tab_label' => 'پوست خشک و دهیدراته', 'step_items' => "۱. شوینده کرمی سرامید\n۲. سرم هیالورونیک اسید ۲٪\n۳. کرم ترمیم‌کننده شب", 'bundle_price' => 2890000 ),
      ),
      'title_field' => '{{{ tab_label }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ و کادر', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'box_bg', array( 'label' => 'رنگ پس‌زمینه باکس', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'box_text', array( 'label' => 'رنگ متن باکس', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ دکمه‌ها و شاخص', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $type = $s['tool_type'];
    $toman = function( $v ) { return function_exists( 'arka_format_toman' ) ? arka_format_toman( $v ) : number_format( $v ) . ' تومان'; };
    ?>
    <section class="arka-w" style="padding:26px 0;" id="tools">
      <div class="arka-container">
        <div class="arka-tool-box" style="background:<?php echo esc_attr( $s['box_bg'] ); ?>;color:<?php echo esc_attr( $s['box_text'] ); ?>;">
          <h2 style="font-size:21px;font-weight:900;margin:0 0 8px;"><?php echo esc_html( $s['title'] ); ?></h2>
          <?php if ( ! empty( $s['subtitle'] ) ) : ?>
            <p style="font-size:13px;opacity:0.8;margin:0 0 20px;line-height:1.7;"><?php echo esc_html( $s['subtitle'] ); ?></p>
          <?php endif; ?>

          <?php if ( 'gold_calculator' === $type ) :
            $base = floatval( $s['gold_base_price'] ?: 6420000 );
          ?>
            <div class="arka-gold-calc-wrap" data-base18="<?php echo esc_attr( $base ); ?>" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;align-items:center;">
              <div style="display:flex;flex-direction:column;gap:14px;">
                <label style="font-size:12px;font-weight:700;">وزن اثر (گرم): <span class="arka-gc-weight-val">۸.۵ گرم</span>
                  <input type="range" class="arka-gc-weight" min="1" max="60" step="0.5" value="8.5" style="width:100%;margin-top:6px;">
                </label>
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
                  <label style="font-size:11px;">عیار
                    <select class="arka-gc-karat" style="width:100%;padding:8px;border:1px solid rgba(201,162,75,0.4);background:transparent;color:inherit;margin-top:4px;">
                      <option value="18">۱۸ عیار</option><option value="21">۲۱ عیار</option><option value="24">۲۴ عیار</option>
                    </select>
                  </label>
                  <label style="font-size:11px;">اجرت (%)
                    <input type="number" class="arka-gc-ajrat" value="14" style="width:100%;padding:8px;border:1px solid rgba(201,162,75,0.4);background:transparent;color:inherit;margin-top:4px;">
                  </label>
                  <label style="font-size:11px;">سود (%)
                    <input type="number" class="arka-gc-profit" value="7" style="width:100%;padding:8px;border:1px solid rgba(201,162,75,0.4);background:transparent;color:inherit;margin-top:4px;">
                  </label>
                </div>
              </div>
              <div style="padding:18px;border:1px dashed <?php echo esc_attr( $s['accent_color'] ); ?>;display:flex;flex-direction:column;gap:10px;font-size:13px;">
                <div style="display:flex;justify-content:space-between;"><span>ارزش طلای خام:</span><strong class="arka-gc-raw"><?php echo esc_html( $toman( $base * 8.5 ) ); ?></strong></div>
                <div style="display:flex;justify-content:space-between;"><span>اجرت + سود قانونی:</span><strong class="arka-gc-ajrat-amt"><?php echo esc_html( $toman( $base * 8.5 * 0.22 ) ); ?></strong></div>
                <div style="display:flex;justify-content:space-between;"><span>مالیات ارزش افزوده اجرت:</span><strong class="arka-gc-tax"><?php echo esc_html( $toman( $base * 8.5 * 0.022 ) ); ?></strong></div>
                <div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid rgba(201,162,75,0.3);font-size:16px;color:<?php echo esc_attr( $s['accent_color'] ); ?>;">
                  <strong>مبلغ نهایی فاکتور:</strong><strong class="arka-gc-total"><?php echo esc_html( $toman( $base * 8.5 * 1.242 ) ); ?></strong>
                </div>
              </div>
            </div>

          <?php elseif ( 'digital_installments' === $type ) :
            $p0 = floatval( $s['digital_default_price'] ?: 68500000 );
          ?>
            <div class="arka-dig-calc-wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;align-items:center;">
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;">
                <label style="font-size:12px;">مبلغ کالا (تومان)
                  <input type="number" class="arka-dc-price" value="<?php echo esc_attr( $p0 ); ?>" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:10px;margin-top:6px;">
                </label>
                <label style="font-size:12px;">پیش‌پرداخت (%)
                  <input type="number" class="arka-dc-down" value="35" min="10" max="80" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:10px;margin-top:6px;">
                </label>
                <label style="font-size:12px;">مدت بازپرداخت
                  <select class="arka-dc-months" style="width:100%;padding:9px;border:1px solid #cbd5e1;border-radius:10px;margin-top:6px;">
                    <option value="6">۶ ماهه</option><option value="12" selected>۱۲ ماهه</option><option value="18">۱۸ ماهه</option>
                  </select>
                </label>
              </div>
              <div style="background:#f8fafc;padding:18px;border-radius:14px;display:flex;justify-content:space-around;gap:16px;text-align:center;">
                <div><div style="font-size:11px;opacity:0.65;">مبلغ پیش‌پرداخت</div><strong class="arka-dc-down-amt" style="font-size:16px;"><?php echo esc_html( $toman( $p0 * 0.35 ) ); ?></strong></div>
                <div><div style="font-size:11px;opacity:0.65;">قسط ماهانه تخمینی</div><strong class="arka-dc-monthly" style="font-size:16px;color:<?php echo esc_attr( $s['accent_color'] ); ?>;"><?php echo esc_html( $toman( ( $p0 * 0.65 * 1.17 ) / 12 ) ); ?></strong></div>
              </div>
            </div>

          <?php elseif ( 'cosmetics_routine' === $type ) : ?>
            <div class="arka-routine-wrap">
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
                <?php foreach ( $s['routines'] as $i => $rt ) : ?>
                  <button type="button" class="arka-routine-tab arka-btn <?php echo 0 === $i ? 'active' : ''; ?>" data-idx="<?php echo esc_attr( $i ); ?>"
                          style="padding:9px 16px;border-radius:10px;font-size:12px;border:1px solid <?php echo esc_attr( $s['accent_color'] ); ?>;background:<?php echo 0 === $i ? esc_attr( $s['accent_color'] ) : 'transparent'; ?>;color:<?php echo 0 === $i ? '#fff' : esc_attr( $s['box_text'] ); ?>;">
                    <?php echo esc_html( $rt['tab_label'] ); ?>
                  </button>
                <?php endforeach; ?>
              </div>
              <?php foreach ( $s['routines'] as $i => $rt ) : ?>
                <div class="arka-routine-panel" data-idx="<?php echo esc_attr( $i ); ?>" style="display:<?php echo 0 === $i ? 'block' : 'none'; ?>;padding:18px;border-radius:14px;background:rgba(0,0,0,0.03);">
                  <div style="white-space:pre-line;line-height:2;font-size:13px;font-weight:700;margin-bottom:12px;"><?php echo esc_html( $rt['step_items'] ); ?></div>
                  <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid rgba(0,0,0,0.08);">
                    <strong style="color:<?php echo esc_attr( $s['accent_color'] ); ?>;">قیمت ست ۳ مرحله‌ای: <?php echo esc_html( $toman( $rt['bundle_price'] ) ); ?></strong>
                    <button type="button" class="arka-btn arka-add-cart-btn" data-title="<?php echo esc_attr( $rt['tab_label'] ); ?>" style="padding:10px 20px;border-radius:10px;background:<?php echo esc_attr( $s['accent_color'] ); ?>;color:#fff;font-size:12px;">افزودن کل روتین به سبد</button>
                  </div>
                </div>
              <?php endforeach; ?>
            </div>

          <?php elseif ( 'beauty_before_after' === $type ) : ?>
            <div class="arka-ba-wrap">
              <div class="arka-before-after">
                <img src="<?php echo esc_url( $this->resolve_img( $s['after_img'] ) ); ?>" alt="After">
                <div class="arka-before-layer" style="clip-path:inset(0 50% 0 0);">
                  <img src="<?php echo esc_url( $this->resolve_img( $s['before_img'] ) ); ?>" alt="Before">
                </div>
                <div class="arka-ba-handle" style="left:50%;"></div>
              </div>
              <input type="range" class="arka-ba-range" min="5" max="95" value="50" style="width:100%;margin-top:14px;accent-color:<?php echo esc_attr( $s['accent_color'] ); ?>;">
            </div>

          <?php else : ?>
            <form onsubmit="event.preventDefault();this.querySelector('.arka-rx-msg').style.display='block';" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
              <input type="text" required placeholder="کد ملی بیمار" style="padding:11px 14px;border-radius:10px;border:1px solid #cbd5e1;">
              <input type="text" required placeholder="کد رهگیری نسخه تامین اجتماعی / سلامت" style="padding:11px 14px;border-radius:10px;border:1px solid #cbd5e1;">
              <input type="tel" required placeholder="شماره همراه جهت تماس داروساز" style="padding:11px 14px;border-radius:10px;border:1px solid #cbd5e1;">
              <button type="submit" class="arka-btn" style="padding:11px 18px;border-radius:10px;background:<?php echo esc_attr( $s['accent_color'] ); ?>;color:#fff;font-size:13px;">ثبت فوری و استعلام نسخه</button>
              <div class="arka-rx-msg" style="display:none;grid-column:1/-1;padding:10px 14px;border-radius:10px;background:#ecfdf5;color:#065f46;font-size:12px;font-weight:700;">کد نسخه ثبت شد؛ داروساز مسئول فنی تا ۱۰ دقیقه آینده تایید نهایی را پیامک می‌کند.</div>
            </form>
          <?php endif; ?>
        </div>
      </div>
    </section>
    <?php
  }
}
`,

    "inc/elementor-widgets/class-arka-editorial-list-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;

class Arka_Editorial_List_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-editorial-list'; }
  public function get_title() { return 'منوی خط‌نقطه‌ای، جدول مقایسه، مجله و اعتماد آرکا'; }
  public function get_icon() { return 'eicon-post-list'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    return ARKA_THEME_URI . '/assets/images/digital_light_laptop_1796301877367.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_cfg', array( 'label' => 'نوع لیست ادیتوریال' ) );
    $this->add_control( 'section_title', array( 'label' => 'عنوان بخش', 'type' => Controls_Manager::TEXT, 'default' => 'مزایا و خدمات آرکا' ) );
    $this->add_control( 'list_style', array(
      'label' => 'قالب نمایش لیست', 'type' => Controls_Manager::SELECT, 'default' => 'trust-strip',
      'options' => array(
        'trust-strip'         => 'نوار مزایا و اعتماد (۴ ستونه)',
        'cafe-dotted-menu'    => 'منوی خط‌نقطه‌ای کافه و رستوران',
        'digital-magazine'    => 'کارت‌های مجله تخصصی (تصویر + خلاصه)',
        'digital-compare'     => 'جدول مقایسه فنی محصولات',
        'beauty-services'     => 'جدول خدمات و قیمت آتلیه',
      ),
    ) );

    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'عنوان / نام ردیف', 'type' => Controls_Manager::TEXT, 'default' => 'ضمانت اصالت ۱۰۰٪ کالا' ) );
    $rep->add_control( 'subtitle', array( 'label' => 'توضیح کوتاه / یادداشت', 'type' => Controls_Manager::TEXT, 'default' => 'با هولوگرام رسمی و لیبل اصالت' ) );
    $rep->add_control( 'metric', array( 'label' => 'قیمت / برچسب زمان / ستون ۱', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'col2', array( 'label' => 'ستون ۲ (برای جدول مقایسه)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'col3', array( 'label' => 'ستون ۳ (برای جدول مقایسه)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'image', array( 'label' => 'تصویر (ویژه مجله)', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'digital_light_laptop_1796301877367.jpg' ) ) );
    $rep->add_control( 'link_url', array( 'label' => 'لینک (اختیاری)', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );

    $this->add_control( 'items', array(
      'label' => 'ردیف‌ها و آیتم‌ها', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'ضمانت اصالت و تاریخ انقضای بلندمدت', 'subtitle' => 'تضمین مرجوعی تا ۷ روز' ),
        array( 'title' => 'ارسال اکسپرس همان‌روز تهران', 'subtitle' => 'بسته‌بندی ایمن و ضدضربه' ),
        array( 'title' => 'مشاوره رایگان تخصصی', 'subtitle' => 'پاسخگویی در ۷ روز هفته' ),
        array( 'title' => 'پرداخت امن و قسطی آنلاین', 'subtitle' => 'درگاه شاپرک و اقساط بدون ضامن' ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'text_color', array( 'label' => 'رنگ متن', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $style = $s['list_style'] ?: 'trust-strip';
    ?>
    <section class="arka-w" style="padding:22px 0;">
      <div class="arka-container">
        <?php if ( ! empty( $s['section_title'] ) ) : ?>
          <h2 style="font-size:20px;font-weight:900;margin:0 0 16px;"><?php echo esc_html( $s['section_title'] ); ?></h2>
        <?php endif; ?>

        <?php if ( 'cafe-dotted-menu' === $style || 'beauty-services' === $style ) : ?>
          <div class="arka-dotted-menu" style="background:<?php echo esc_attr( $s['bg_color'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;padding:24px;border-radius:12px;">
            <?php foreach ( $s['items'] as $it ) : ?>
              <div class="arka-menu-row">
                <div>
                  <strong style="font-size:15px;"><?php echo esc_html( $it['title'] ); ?></strong>
                  <?php if ( ! empty( $it['subtitle'] ) ) : ?>
                    <div style="font-size:12px;opacity:0.7;margin-top:3px;"><?php echo esc_html( $it['subtitle'] ); ?></div>
                  <?php endif; ?>
                </div>
                <span class="arka-menu-leader"></span>
                <strong class="tabular-nums" style="font-size:14px;"><?php echo esc_html( $it['metric'] ); ?></strong>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'digital-magazine' === $style ) : ?>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px;">
            <?php foreach ( $s['items'] as $it ) : ?>
              <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#' ); ?>" style="background:<?php echo esc_attr( $s['bg_color'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;border:1px solid rgba(0,0,0,0.09);border-radius:14px;overflow:hidden;text-decoration:none;display:block;">
                <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>" style="width:100%;aspect-ratio:16/10;object-fit:cover;display:block;">
                <div style="padding:16px;">
                  <?php if ( ! empty( $it['metric'] ) ) : ?><div style="font-size:11px;font-weight:700;opacity:0.6;margin-bottom:6px;"><?php echo esc_html( $it['metric'] ); ?></div><?php endif; ?>
                  <h3 style="font-size:15px;font-weight:900;margin:0 0 6px;line-height:1.5;"><?php echo esc_html( $it['title'] ); ?></h3>
                  <p style="font-size:12px;opacity:0.75;margin:0;line-height:1.6;"><?php echo esc_html( $it['subtitle'] ); ?></p>
                </div>
              </a>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'digital-compare' === $style ) : ?>
          <div style="overflow-x:auto;background:<?php echo esc_attr( $s['bg_color'] ); ?>;border:1px solid #e2e8f0;border-radius:14px;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              <tbody>
                <?php foreach ( $s['items'] as $it ) : ?>
                  <tr style="border-bottom:1px solid #f1f5f9;">
                    <th style="text-align:right;padding:12px 16px;font-weight:800;"><?php echo esc_html( $it['title'] ); ?></th>
                    <td style="padding:12px 16px;"><?php echo esc_html( $it['metric'] ); ?></td>
                    <td style="padding:12px 16px;"><?php echo esc_html( $it['col2'] ); ?></td>
                    <td style="padding:12px 16px;"><?php echo esc_html( $it['col3'] ); ?></td>
                  </tr>
                <?php endforeach; ?>
              </tbody>
            </table>
          </div>

        <?php else : ?>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;">
            <?php foreach ( $s['items'] as $it ) : ?>
              <div style="background:<?php echo esc_attr( $s['bg_color'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;border:1px solid rgba(0,0,0,0.08);border-radius:14px;padding:18px;">
                <div style="font-size:14px;font-weight:900;margin-bottom:4px;"><?php echo esc_html( $it['title'] ); ?></div>
                <div style="font-size:12px;opacity:0.72;"><?php echo esc_html( $it['subtitle'] ); ?></div>
              </div>
            <?php endforeach; ?>
          </div>
        <?php endif; ?>
      </div>
    </section>
    <?php
  }
}
`,

    "inc/elementor-widgets/class-arka-footer-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;

class Arka_Footer_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-footer'; }
  public function get_title() { return 'فوتر کامل و قابل ویرایش آرکا'; }
  public function get_icon() { return 'eicon-footer'; }
  public function get_categories() { return array( 'arka-studio' ); }

  protected function register_controls() {
    $this->start_controls_section( 'sec_info', array( 'label' => 'اطلاعات تماس و برند فوتر' ) );
    $this->add_control( 'show_hotline', array( 'label' => 'نمایش نوار پشتیبانی سریع بالا', 'type' => Controls_Manager::SWITCHER, 'default' => 'yes' ) );
    $this->add_control( 'hotline_text', array( 'label' => 'متن نوار پشتیبانی', 'type' => Controls_Manager::TEXT, 'default' => 'نیاز به مشاوره پیش از خرید دارید؟ تماس با کارشناسان:' ) );
    $this->add_control( 'phone', array( 'label' => 'شماره تماس', 'type' => Controls_Manager::TEXT, 'default' => '۰۲۱-۸۸۹۴۲۱۰۵' ) );
    $this->add_control( 'brand_name', array( 'label' => 'نام برند در فوتر', 'type' => Controls_Manager::TEXT, 'default' => 'آرکا استودیو' ) );
    $this->add_control( 'about_text', array( 'label' => 'معرفی کوتاه و نشانی', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => 'تهران، خیابان جردن، برج تجارت، طبقه ۴ · فروش رسمی با ضمانت اصالت کالا' ) );
    $this->add_control( 'disclaimer', array( 'label' => 'تذکر قانونی / پزشکی (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'copyright', array( 'label' => 'متن کپی‌رایت پایین فوتر', 'type' => Controls_Manager::TEXT, 'default' => '© ۱۴۰۵ آرکا · تمامی حقوق محفوظ است.' ) );

    $rep1 = new Repeater();
    $rep1->add_control( 'label', array( 'label' => 'متن لینک', 'type' => Controls_Manager::TEXT, 'default' => 'درباره ما' ) );
    $rep1->add_control( 'url', array( 'label' => 'آدرس', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
    $this->add_control( 'col1_links', array(
      'label' => 'لینک‌های ستون اول', 'type' => Controls_Manager::REPEATER, 'fields' => $rep1->get_controls(),
      'default' => array( array( 'label' => 'قوانین و مقررات' ), array( 'label' => 'رویه‌های ارسال' ), array( 'label' => 'پیگیری سفارش' ) ),
      'title_field' => '{{{ label }}}',
    ) );

    $rep2 = new Repeater();
    $rep2->add_control( 'label', array( 'label' => 'متن لینک', 'type' => Controls_Manager::TEXT, 'default' => 'فروشگاه' ) );
    $rep2->add_control( 'url', array( 'label' => 'آدرس', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
    $this->add_control( 'col2_links', array(
      'label' => 'لینک‌های ستون دوم', 'type' => Controls_Manager::REPEATER, 'fields' => $rep2->get_controls(),
      'default' => array( array( 'label' => 'پرفروش‌ترین‌ها' ), array( 'label' => 'پرسش‌های متداول' ), array( 'label' => 'تماس با ما' ) ),
      'title_field' => '{{{ label }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌بندی فوتر', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'footer_bg', array( 'label' => 'رنگ پس‌زمینه فوتر', 'type' => Controls_Manager::COLOR, 'default' => '#141416' ) );
    $this->add_control( 'footer_text', array( 'label' => 'رنگ متن فوتر', 'type' => Controls_Manager::COLOR, 'default' => '#E4E4E7' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ شماره تماس و تاکید', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    ?>
    <footer class="arka-w" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ); ?>;color:<?php echo esc_attr( $s['footer_text'] ); ?>;">
      <?php if ( 'yes' === $s['show_hotline'] ) : ?>
        <div style="border-bottom:1px solid rgba(255,255,255,0.1);padding:14px 20px;">
          <div class="arka-container" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
            <span style="font-size:13px;font-weight:700;"><?php echo esc_html( $s['hotline_text'] ); ?></span>
            <a href="tel:<?php echo esc_attr( $s['phone'] ); ?>" class="tabular-nums" style="font-size:16px;font-weight:900;color:<?php echo esc_attr( $s['accent_color'] ); ?>;text-decoration:none;"><?php echo esc_html( $s['phone'] ); ?></a>
          </div>
        </div>
      <?php endif; ?>

      <div class="arka-container" style="padding-top:42px;padding-bottom:36px;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:28px;">
        <div>
          <h3 style="font-size:20px;font-weight:900;margin:0 0 10px;"><?php echo esc_html( $s['brand_name'] ); ?></h3>
          <p style="font-size:12px;line-height:1.85;opacity:0.78;margin:0;"><?php echo esc_html( $s['about_text'] ); ?></p>
        </div>
        <div>
          <div style="font-size:13px;font-weight:900;margin-bottom:12px;">دسترسی سریع</div>
          <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;font-size:12px;">
            <?php foreach ( (array) $s['col1_links'] as $lnk ) : ?>
              <li><a href="<?php echo esc_url( $lnk['url']['url'] ?? '#' ); ?>" style="color:inherit;text-decoration:none;opacity:0.8;"><?php echo esc_html( $lnk['label'] ); ?></a></li>
            <?php endforeach; ?>
          </ul>
        </div>
        <div>
          <div style="font-size:13px;font-weight:900;margin-bottom:12px;">خدمات مشتریان</div>
          <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;font-size:12px;">
            <?php foreach ( (array) $s['col2_links'] as $lnk ) : ?>
              <li><a href="<?php echo esc_url( $lnk['url']['url'] ?? '#' ); ?>" style="color:inherit;text-decoration:none;opacity:0.8;"><?php echo esc_html( $lnk['label'] ); ?></a></li>
            <?php endforeach; ?>
          </ul>
        </div>
        <div style="border:1px solid rgba(255,255,255,0.16);border-radius:14px;padding:16px;text-align:center;">
          <div style="font-size:12px;font-weight:800;margin-bottom:6px;">نماد اعتماد و مجوز رسمی</div>
          <div style="font-size:11px;opacity:0.7;">کد اینماد و درگاه پرداخت امن زرین‌پال / شاپرک</div>
        </div>
      </div>

      <?php if ( ! empty( $s['disclaimer'] ) ) : ?>
        <div class="arka-container" style="padding-bottom:16px;font-size:11px;opacity:0.75;"><?php echo esc_html( $s['disclaimer'] ); ?></div>
      <?php endif; ?>

      <div style="border-top:1px solid rgba(255,255,255,0.1);padding:16px 20px;font-size:11px;opacity:0.7;">
        <div class="arka-container" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
          <span><?php echo esc_html( $s['copyright'] ); ?></span>
          <span>طراحی‌شده با سیستم قالب آرکا پرو (سازگار با المنتور و ووکامرس)</span>
        </div>
      </div>
    </footer>
    <?php
  }
}
`,
  };
}
