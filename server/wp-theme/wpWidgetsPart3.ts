export function getWpWidgetsPart3(): Record<string, string> {
  return {
    "inc/elementor-widgets/class-arka-showcase-sections-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Showcase_Sections_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-showcase-sections'; }
  public function get_title() { return 'بخش‌های نمایشی اختصاصی آرکا (آکاردئون، قبل و بعد، تیم، منشور و سوالات)'; }
  public function get_icon() { return 'eicon-accordion'; }
  public function get_categories() { return array( 'arka-studio' ); }

  private function resolve_img( $img ) {
    if ( is_array( $img ) && ! empty( $img['url'] ) ) {
      $url = $img['url'];
      return ( strpos( $url, 'http' ) === 0 || strpos( $url, '/' ) === 0 ) ? $url : ARKA_THEME_URI . '/assets/images/' . $url;
    }
    return ARKA_THEME_URI . '/assets/images/beauty_hero_editorial_1796300285100.jpg';
  }

  protected function register_controls() {
    $this->start_controls_section( 'sec_cfg', array( 'label' => 'نوع بخش نمایشی و سربرگ' ) );
    $this->add_control( 'section_id', array( 'label' => 'شناسه HTML', 'type' => Controls_Manager::TEXT, 'default' => 'showcase' ) );
    $this->add_control( 'section_mode', array(
      'label' => 'قالب بخش (مطابق پیش‌نمایش)', 'type' => Controls_Manager::SELECT, 'default' => 'faq-accordion',
      'options' => array(
        'beauty-spin-badge'       => 'زیبایی: مُهر دایره‌ای چرخان رزرو نوبت',
        'beauty-marquee'          => 'زیبایی: نوار متحرک کج خدمات (-1deg)',
        'beauty-services-index'   => 'زیبایی: فهرست خدمات آکاردئونی تیره (با Lalezar و زیرخدمات)',
        'beauty-lookbook'         => 'زیبایی: لوک‌بوک افقی مقایسه قبل و بعد تعاملی',
        'beauty-process-cards'    => 'زیبایی: ۴ کارت آیین مراحل با چرخش تایپوگرافی',
        'beauty-team'             => 'زیبایی: کادر مرجانی تیم خلاق آتلیه',
        'beauty-pricing-bridal'   => 'زیبایی: منوی تب‌دار تعرفه‌ها + بلیت VIP عروس',
        'beauty-gallery'          => 'زیبایی: گالری نامتقارن ۵ قابه',
        'beauty-testimonials'     => 'زیبایی: تخته یادداشت‌های کج مشتریان',
        'gold-specimen-tabs'      => 'طلا: تب‌های تعاملی انتخاب نمونه اثر در هیرو',
        'gold-craft-table'        => 'طلا: جدول ۴ ایستگاه کارگاه زرگری',
        'gold-charter'            => 'طلا: منشور ۴ستونه ضمانت‌نامه زرین',
        'pharmacy-clinical-search'=> 'داروخانه: کادر جستجوی بالینی زنده با پیشنهاد فوری',
        'pharmacy-dispatch'       => 'داروخانه: تایم‌لاین ۴ مرحله‌ای زنجیره سرد',
        'pharmacy-notes'          => 'داروخانه: ۳ کارت یادداشت علمی داروساز',
        'faq-accordion'           => 'عمومی: آکاردئون پرسش‌های پرتکرار',
        'seo-expandable'          => 'دیجیتال: متن راهنمای خرید بازشونده (SEO)',
      ),
    ) );
    $this->add_control( 'kicker', array( 'label' => 'روتیتر / متن حلقه', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'title', array( 'label' => 'عنوان اصلی بخش', 'type' => Controls_Manager::TEXT, 'default' => 'پرسش‌های پرتکرار' ) );
    $this->add_control( 'subtitle', array( 'label' => 'توضیح / جملات مارکی (با | جدا کنید)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => '' ) );

    $rep = new Repeater();
    $rep->add_control( 'num_or_tag', array( 'label' => 'شماره (۰۱) / برچسب دسته / نام اولیه', 'type' => Controls_Manager::TEXT, 'default' => '۰۱' ) );
    $rep->add_control( 'title', array( 'label' => 'عنوان اصلی / سوال / نام عضو', 'type' => Controls_Manager::TEXT, 'default' => 'عنوان آیتم' ) );
    $rep->add_control( 'latin_or_role', array( 'label' => 'زیرعنوان لاتین / سمت / مجری / تجربه', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'price_or_metric', array( 'label' => 'قیمت پایه / زمان مطالعه / عنوان قبل', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'description', array( 'label' => 'شرح کامل / پاسخ / نقل‌قول / نکته قبل', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => '' ) );
    $rep->add_control( 'extra_lines', array( 'label' => 'زیرخدمات (نام|مدت|قیمت در هر خط) یا متن بعد', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => '' ) );
    $rep->add_control( 'image', array( 'label' => 'تصویر (برای گالری یا تب طلا)', 'type' => Controls_Manager::MEDIA ) );
    $rep->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه کارت', 'type' => Controls_Manager::COLOR, 'default' => '#E8546B' ) );
    $rep->add_control( 'fg_color', array( 'label' => 'رنگ متن کارت', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $rep->add_control( 'accent_color', array( 'label' => 'رنگ سوم / حاشیه / زاویه', 'type' => Controls_Manager::TEXT, 'default' => '#F6A87C' ) );

    $this->add_control( 'items', array(
      'label' => 'آیتم‌های بخش (کاملاً قابل ویرایش و جابه‌جایی)', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'ضمانت اصالت و سلامت کالا چیست؟', 'description' => 'تمامی کالاها با برچسب اصالت و ضمانت مرجوعی ارائه می‌شوند.' ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_bridal_ticket', array( 'label' => 'تنظیمات بلیت عروس (حالت تعرفه‌ها و بلیت عروس)' ) );
    $this->add_control( 'ticket_kicker', array( 'label' => 'روتیتر بلیت', 'type' => Controls_Manager::TEXT, 'default' => 'بلیت اختصاصی عروس' ) );
    $this->add_control( 'ticket_latin', array( 'label' => 'متن لاتین بلیت', 'type' => Controls_Manager::TEXT, 'default' => 'Royal Editorial Bridal Experience' ) );
    $this->add_control( 'ticket_title', array( 'label' => 'عنوان پکیج عروس', 'type' => Controls_Manager::TEXT, 'default' => 'پکیج جامع عروس آرکا ۱۴۰۵' ) );
    $this->add_control( 'ticket_price', array( 'label' => 'قیمت پکیج (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 24500000 ) );
    $this->add_control( 'ticket_includes', array( 'label' => 'موارد شامل‌شده (هر خط یک مورد)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 5, 'default' => "مشاوره اختصاصی و تست کامل میکاپ پیش از مراسم\nدوره آماده‌سازی دو هفته‌ای پوست و آبرسانی شیشه‌ای\nطراحی و اجرای مو + نصب حرفه‌ای تاج و تور\nاکستنشن مژه تار به تار و مانیکور ناخن\nهمراهی کارشناس میکاپ تا پایان عکاسی فضای باز" ) );
    $this->add_control( 'ticket_btn', array( 'label' => 'متن دکمه رزرو عروس', 'type' => Controls_Manager::TEXT, 'default' => 'رزرو مشاوره پکیج عروس' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها و فونت', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'section_bg', array( 'label' => 'رنگ پس‌زمینه کل بخش', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $this->add_control( 'text_color', array( 'label' => 'رنگ متن بخش', 'type' => Controls_Manager::COLOR, 'default' => '#1A0F14' ) );
    $this->add_control( 'accent_main', array( 'label' => 'رنگ تاکید بخش', 'type' => Controls_Manager::COLOR, 'default' => '#E8546B' ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'head_typo', 'selector' => '{{WRAPPER}} h2, {{WRAPPER}} h3',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $m = $s['section_mode'] ?: 'faq-accordion';
    $toman = function( $v ) { return function_exists( 'arka_format_toman' ) ? arka_format_toman( $v ) : number_format( $v ) . ' تومان'; };
    $this->add_inline_editing_attributes( 'kicker', 'none' );
    $this->add_inline_editing_attributes( 'title', 'none' );
    $this->add_inline_editing_attributes( 'subtitle', 'none' );
    $this->add_inline_editing_attributes( 'ticket_kicker', 'none' );
    $this->add_inline_editing_attributes( 'ticket_title', 'none' );
    ?>

    <?php if ( 'beauty-spin-badge' === $m ) : ?>
      <a href="<?php echo esc_url( $s['section_id'] ? '#' . ltrim( $s['section_id'], '#' ) : '#beauty-booking' ); ?>"
         class="arka-beauty-badge-spin"
         style="position:relative;left:auto;bottom:auto;background:<?php echo esc_attr( $s['accent_main'] ?: '#E8546B' ); ?>;color:<?php echo esc_attr( $s['text_color'] ?: '#FFFFFF' ); ?>;"
         aria-label="<?php echo esc_attr( $s['kicker'] ?: 'رزرو نوبت' ); ?>">
        <svg viewBox="0 0 100 100" class="arka-spin-slow" style="width:94px;height:94px;">
          <defs><path id="bCirclePathWidget" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" /></defs>
          <text fill="currentColor" font-size="9.5" font-weight="700"><textPath href="#bCirclePathWidget"><?php echo esc_html( $s['kicker'] ?: 'رزرو نوبت • خانه زیبایی آرکا •' ); ?></textPath></text>
        </svg>
        <span style="position:absolute;font-size:20px;"><?php echo esc_html( $s['title'] ?: '📅' ); ?></span>
      </a>
      <?php return; ?>

    <?php elseif ( 'beauty-marquee' === $m ) :
      $raw_m = $s['subtitle'] ?: 'میکاپ ادیتوریال و عروس | شینیون مجسمه‌وار و بافت | تراپی پوست شیشه‌ای | رنگ و لایت اختصاصی بدون آسیب | طراحی ابرو با هندسه چهره';
      $m_items = array_filter( array_map( 'trim', explode( '|', $raw_m ) ) );
    ?>
      <div class="arka-w arka-beauty-marquee" style="background:<?php echo esc_attr( $s['section_bg'] ?: '#1A0F14' ); ?>;color:<?php echo esc_attr( $s['text_color'] ?: '#F4EBDD' ); ?>;border-color:<?php echo esc_attr( $s['accent_main'] ?: '#E8546B' ); ?>;">
        <div class="arka-marquee-track">
          <?php foreach ( array_merge( $m_items, $m_items ) as $mi ) : ?>
            <span style="font-size:14px;font-weight:800;">✦ <?php echo esc_html( $mi ); ?></span>
          <?php endforeach; ?>
        </div>
      </div>
      <?php return; ?>

    <?php elseif ( 'gold-specimen-tabs' === $m ) : ?>
      <div class="arka-w" style="display:flex;flex-wrap:wrap;gap:18px;border-bottom:1px solid rgba(201,162,75,0.22);padding-bottom:10px;">
        <?php foreach ( (array) $s['items'] as $idx => $sl ) : ?>
          <button type="button" class="arka-gold-spec-tab <?php echo 0 === $idx ? 'active' : ''; ?>"
                  data-img="<?php echo esc_url( $this->resolve_img( $sl['image'] ) ); ?>"
                  data-title="<?php echo esc_attr( $sl['description'] ?: $sl['title'] ); ?>">
            <?php echo esc_html( $sl['title'] ); ?>
          </button>
        <?php endforeach; ?>
      </div>
      <?php return; ?>

    <?php elseif ( 'pharmacy-clinical-search' === $m ) :
      $sugs = array_filter( array_map( 'trim', explode( '|', $s['subtitle'] ?: 'فلوئید ضدآفتاب SPF50|سافت‌ژل امگا ۳ بدون بو|سرم بالینی هیالورونیک|لوسیون ملایم کودک|پماد موضعی ترمیم پوست' ) ) );
    ?>
      <form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>" class="arka-w arka-phr-search-box">
        <span style="padding-right:8px;color:#0F6E5B;">🔍</span>
        <input type="search" name="s" class="arka-phr-live-input" autocomplete="off"
               placeholder="<?php echo esc_attr( $s['title'] ?: 'جستجوی ضدآفتاب، مکمل، سرم یا کد IRC...' ); ?>"
               style="flex:1;height:40px;border:0;background:transparent;font-size:13px;outline:none;min-width:0;">
        <?php if ( class_exists( 'WooCommerce' ) ) : ?><input type="hidden" name="post_type" value="product"><?php endif; ?>
        <button type="submit" style="padding:9px 16px;border-radius:8px;border:0;background:<?php echo esc_attr( $s['accent_main'] ?: '#0F6E5B' ); ?>;color:#fff;font-size:12px;font-weight:700;">
          <?php echo esc_html( $s['kicker'] ?: 'جستجو' ); ?>
        </button>
        <div class="arka-phr-suggestions">
          <?php foreach ( $sugs as $sg ) : ?>
            <button type="button" class="arka-phr-sug-btn" data-term="<?php echo esc_attr( $sg ); ?>"
                    style="display:block;width:100%;text-align:right;padding:8px 12px;border:0;border-radius:7px;background:transparent;font-size:12px;font-weight:700;color:#0A352C;">
              🔎 <?php echo esc_html( $sg ); ?>
            </button>
          <?php endforeach; ?>
        </div>
      </form>
      <?php return; ?>
    <?php endif; ?>

    <section id="<?php echo esc_attr( $s['section_id'] ); ?>" class="arka-w" style="padding:36px 0;background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;">
      <div class="arka-container">

        <?php if ( 'beauty-services-index' === $m ) : ?>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:34px;">
            <div>
              <p <?php echo $this->get_render_attribute_string( 'kicker' ); ?> style="font-size:12px;font-weight:800;color:#F6A87C;margin:0 0 6px;"><?php echo esc_html( $s['kicker'] ); ?></p>
              <h2 <?php echo $this->get_render_attribute_string( 'title' ); ?> class="font-beauty-display" style="font-size:clamp(34px,4.5vw,56px);margin:0;color:#F4EBDD;"><?php echo esc_html( $s['title'] ); ?></h2>
            </div>
            <p <?php echo $this->get_render_attribute_string( 'subtitle' ); ?> style="font-size:12px;opacity:0.7;max-width:290px;margin:0;"><?php echo esc_html( $s['subtitle'] ); ?></p>
          </div>
          <div style="border-top:1px solid rgba(255,255,255,0.16);border-bottom:1px solid rgba(255,255,255,0.16);">
            <?php foreach ( (array) $s['items'] as $idx => $it ) :
              $subs = array_filter( array_map( 'trim', explode( "\\n", $it['extra_lines'] ) ) );
            ?>
              <div class="arka-srv-row">
                <button type="button" class="arka-srv-trigger">
                  <div style="display:flex;align-items:baseline;gap:14px;">
                    <span class="font-mono-tech tabular-nums" style="font-size:12px;color:#F6A87C;"><?php echo esc_html( $it['num_or_tag'] ); ?></span>
                    <h3 class="font-beauty-display" style="font-size:clamp(26px,4vw,50px);margin:0;color:#F4EBDD;"><?php echo esc_html( $it['title'] ); ?></h3>
                  </div>
                  <div style="display:flex;align-items:center;gap:22px;font-size:13px;">
                    <span class="font-latin-serif" style="font-style:italic;font-size:16px;opacity:0.8;"><?php echo esc_html( $it['latin_or_role'] ); ?></span>
                    <strong class="tabular-nums" style="color:#F6A87C;"><?php echo esc_html( $it['price_or_metric'] ); ?></strong>
                  </div>
                </button>
                <div class="arka-srv-body" style="display:<?php echo 0 === $idx ? 'block' : 'none'; ?>;">
                  <div class="arka-srv-sublist">
                    <p style="font-size:14px;line-height:1.85;opacity:0.82;margin:0;"><?php echo esc_html( $it['description'] ); ?></p>
                    <div style="display:flex;flex-direction:column;gap:10px;">
                      <?php foreach ( $subs as $sub ) : $p = explode( '|', $sub ); ?>
                        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:14px 16px;border-radius:16px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);">
                          <div><strong style="font-size:14px;display:block;"><?php echo esc_html( trim( $p[0] ?? '' ) ); ?></strong><span style="font-size:11px;opacity:0.65;">مدت زمان: <?php echo esc_html( trim( $p[1] ?? '' ) ); ?></span></div>
                          <div style="display:flex;align-items:center;gap:12px;">
                            <strong class="tabular-nums" style="font-size:13px;color:#F6A87C;"><?php echo esc_html( trim( $p[2] ?? '' ) ); ?></strong>
                            <a href="#beauty-booking" class="arka-btn" style="padding:7px 14px;border-radius:999px;background:#E8546B;color:#fff;font-size:11px;">رزرو</a>
                          </div>
                        </div>
                      <?php endforeach; ?>
                    </div>
                  </div>
                </div>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'beauty-lookbook' === $m ) : ?>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:28px;">
            <div>
              <p <?php echo $this->get_render_attribute_string( 'kicker' ); ?> style="font-size:12px;font-weight:800;color:#E8546B;margin:0 0 6px;"><?php echo esc_html( $s['kicker'] ); ?></p>
              <h2 <?php echo $this->get_render_attribute_string( 'title' ); ?> class="font-beauty-display" style="font-size:clamp(32px,4vw,48px);margin:0;"><?php echo esc_html( $s['title'] ); ?></h2>
            </div>
            <span <?php echo $this->get_render_attribute_string( 'subtitle' ); ?> style="font-size:12px;opacity:0.75;"><?php echo esc_html( $s['subtitle'] ); ?></span>
          </div>
          <div style="display:flex;gap:20px;overflow-x:auto;padding-bottom:8px;">
            <?php foreach ( (array) $s['items'] as $it ) : ?>
              <div class="arka-ba-wrap" style="min-width:340px;flex:1;background:#FFFFFF;border-radius:28px;padding:18px;border:1px solid rgba(26,15,20,0.16);">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:12px;">
                  <strong><?php echo esc_html( $it['title'] ); ?></strong>
                  <span style="opacity:0.7;">اجرا: <?php echo esc_html( $it['latin_or_role'] ); ?></span>
                </div>
                <div class="arka-ba-stage">
                  <div class="arka-ba-after" style="background:linear-gradient(135deg, <?php echo esc_attr( $it['bg_color'] ); ?>, <?php echo esc_attr( $it['accent_color'] ?: '#F6A87C' ); ?>);color:<?php echo esc_attr( $it['fg_color'] ?: '#FFFFFF' ); ?>;">
                    <span style="width:fit-content;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.25);font-size:11px;font-weight:800;">پس از اجرا</span>
                    <div><strong style="font-size:18px;display:block;"><?php echo esc_html( $it['extra_lines'] ?: 'نتیجه نهایی درخشش' ); ?></strong><span style="font-size:12px;opacity:0.9;">درخشش طبیعی و تثبیت‌شده با تست نور استودیویی</span></div>
                  </div>
                  <div class="arka-ba-before" style="background:#FAF4EA;color:#1A0F14;">
                    <span style="width:fit-content;padding:4px 10px;border-radius:999px;background:rgba(26,15,20,0.12);font-size:11px;font-weight:800;">پیش از اجرا</span>
                    <div><strong style="font-size:18px;display:block;"><?php echo esc_html( $it['price_or_metric'] ?: 'وضعیت اولیه' ); ?></strong><span style="font-size:12px;opacity:0.78;"><?php echo esc_html( $it['description'] ); ?></span></div>
                  </div>
                  <div class="arka-ba-divider"><div class="arka-ba-knob">↔</div></div>
                  <input type="range" class="arka-ba-range" min="10" max="90" value="52">
                </div>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'beauty-process-cards' === $m ) : ?>
          <div style="text-align:center;max-width:620px;margin:0 auto 36px;">
            <p style="font-size:12px;font-weight:800;color:#8A9A6B;margin:0 0 6px;"><?php echo esc_html( $s['kicker'] ); ?></p>
            <h2 class="font-beauty-display" style="font-size:clamp(32px,4vw,48px);margin:0;"><?php echo esc_html( $s['title'] ); ?></h2>
          </div>
          <div style="max-width:960px;margin:0 auto;display:flex;flex-direction:column;gap:20px;">
            <?php foreach ( (array) $s['items'] as $idx => $it ) : ?>
              <div style="border-radius:30px;padding:30px 36px;background:<?php echo esc_attr( $it['bg_color'] ); ?>;color:<?php echo esc_attr( $it['fg_color'] ); ?>;border:1px solid rgba(26,15,20,0.16);box-shadow:0 16px 32px rgba(26,15,20,0.14);transform:rotate(<?php echo $idx % 2 === 0 ? '-0.6deg' : '0.6deg'; ?>);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">
                <span class="font-beauty-display" style="font-size:48px;opacity:0.75;"><?php echo esc_html( $it['num_or_tag'] ); ?></span>
                <div style="max-width:560px;">
                  <h3 style="font-size:24px;font-weight:900;margin:0 0 8px;"><?php echo esc_html( $it['title'] ); ?></h3>
                  <p style="font-size:14px;line-height:1.8;opacity:0.9;margin:0;"><?php echo esc_html( $it['description'] ); ?></p>
                </div>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'beauty-team' === $m ) : ?>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:28px;">
            <h2 class="font-beauty-display" style="font-size:clamp(34px,4.5vw,56px);margin:0;color:#FFFFFF;"><?php echo esc_html( $s['title'] ); ?></h2>
            <p style="font-size:13px;color:rgba(255,255,255,0.88);max-width:420px;margin:0;"><?php echo esc_html( $s['subtitle'] ); ?></p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;">
            <?php foreach ( (array) $s['items'] as $it ) : ?>
              <div style="background:#1A0F14;color:#F4EBDD;border-radius:28px;padding:24px;border:2px solid #1A0F14;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
                  <div class="font-beauty-display" style="width:60px;height:60px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:22px;color:#fff;border:2px solid rgba(255,255,255,0.28);background:<?php echo esc_attr( $it['bg_color'] ); ?>;">
                    <?php echo esc_html( $it['num_or_tag'] ); ?>
                  </div>
                  <span style="font-size:12px;color:#F6A87C;"><?php echo esc_html( $it['price_or_metric'] ); ?></span>
                </div>
                <h3 style="font-size:19px;font-weight:900;margin:0;"><?php echo esc_html( $it['title'] ); ?></h3>
                <p style="font-size:12px;opacity:0.7;margin:4px 0 0;"><?php echo esc_html( $it['latin_or_role'] ); ?></p>
                <p style="margin:14px 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,0.14);font-size:13px;line-height:1.8;">«<?php echo esc_html( $it['description'] ); ?>»</p>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'beauty-pricing-bridal' === $m ) :
          $inc = array_filter( array_map( 'trim', explode( "\\n", $s['ticket_includes'] ) ) );
        ?>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:32px;align-items:start;">
            <div class="arka-pricing-wrap">
              <h2 <?php echo $this->get_render_attribute_string( 'title' ); ?> class="font-beauty-display" style="font-size:38px;margin:0 0 18px;"><?php echo esc_html( $s['title'] ); ?></h2>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
                <?php foreach ( (array) $s['items'] as $ti => $it ) : ?>
                  <button type="button" class="arka-price-tab" data-idx="<?php echo esc_attr( $ti ); ?>"
                          style="padding:8px 16px;border-radius:999px;border:1px solid rgba(26,15,20,0.18);font-size:12px;font-weight:800;background:<?php echo 0 === $ti ? '#1A0F14' : '#FFFFFF'; ?>;color:<?php echo 0 === $ti ? '#F4EBDD' : '#1A0F14'; ?>;">
                    <?php echo esc_html( $it['title'] ); ?>
                  </button>
                <?php endforeach; ?>
              </div>
              <?php foreach ( (array) $s['items'] as $ti => $it ) :
                $subs = array_filter( array_map( 'trim', explode( "\\n", $it['extra_lines'] ) ) );
              ?>
                <div class="arka-price-panel" data-idx="<?php echo esc_attr( $ti ); ?>" style="display:<?php echo 0 === $ti ? 'block' : 'none'; ?>;background:#FFFFFF;border-radius:26px;border:1px solid rgba(26,15,20,0.16);overflow:hidden;">
                  <?php foreach ( $subs as $si => $sub ) : $p = explode( '|', $sub ); ?>
                    <div style="padding:18px 22px;display:flex;justify-content:space-between;align-items:center;gap:12px;<?php echo $si > 0 ? 'border-top:1px solid rgba(26,15,20,0.1);' : ''; ?>">
                      <div><strong style="font-size:14px;display:block;"><?php echo esc_html( trim( $p[0] ?? '' ) ); ?></strong><span style="font-size:11px;opacity:0.65;"><?php echo esc_html( trim( $p[1] ?? '' ) ); ?></span></div>
                      <strong class="tabular-nums" style="font-size:14px;color:#E8546B;"><?php echo esc_html( trim( $p[2] ?? '' ) ); ?></strong>
                    </div>
                  <?php endforeach; ?>
                </div>
              <?php endforeach; ?>
            </div>

            <div style="background:#1A0F14;color:#F4EBDD;border-radius:30px;padding:30px;border:2px solid #E8546B;box-shadow:0 24px 48px rgba(26,15,20,0.28);">
              <div style="display:flex;justify-content:space-between;font-size:12px;color:#F6A87C;padding-bottom:14px;border-bottom:1px dashed rgba(255,255,255,0.28);">
                <span <?php echo $this->get_render_attribute_string( 'ticket_kicker' ); ?>><?php echo esc_html( $s['ticket_kicker'] ); ?></span>
                <span class="font-latin-serif" style="font-style:italic;"><?php echo esc_html( $s['ticket_latin'] ); ?></span>
              </div>
              <h3 <?php echo $this->get_render_attribute_string( 'ticket_title' ); ?> class="font-beauty-display" style="font-size:34px;margin:18px 0 8px;color:#fff;"><?php echo esc_html( $s['ticket_title'] ); ?></h3>
              <p class="tabular-nums" style="font-size:24px;font-weight:900;color:#F6A87C;margin:0 0 18px;"><?php echo esc_html( $toman( $s['ticket_price'] ) ); ?></p>
              <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px;font-size:13px;">
                <?php foreach ( $inc as $li ) : ?>
                  <li style="display:flex;gap:8px;align-items:flex-start;"><span style="color:#E8546B;font-weight:900;">✦</span><span><?php echo esc_html( $li ); ?></span></li>
                <?php endforeach; ?>
              </ul>
              <a href="#beauty-booking" class="arka-btn" style="margin-top:24px;width:100%;padding:14px;border-radius:999px;background:#E8546B;color:#fff;font-size:13px;"><?php echo esc_html( $s['ticket_btn'] ); ?></a>
            </div>
          </div>

        <?php elseif ( 'beauty-gallery' === $m ) : ?>
          <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:24px;">
            <div>
              <p style="font-size:12px;font-weight:800;color:#8A9A6B;margin:0 0 4px;"><?php echo esc_html( $s['kicker'] ); ?></p>
              <h2 class="font-beauty-display" style="font-size:38px;margin:0;"><?php echo esc_html( $s['title'] ); ?></h2>
            </div>
            <span style="font-size:12px;opacity:0.7;"><?php echo esc_html( $s['subtitle'] ); ?></span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;">
            <?php foreach ( (array) $s['items'] as $it ) :
              $has_img = ! empty( $it['image']['url'] );
            ?>
              <div style="border-radius:26px;overflow:hidden;border:1px solid rgba(26,15,20,0.16);background:<?php echo esc_attr( $it['bg_color'] ); ?>;min-height:260px;position:relative;display:flex;flex-direction:column;justify-content:space-between;">
                <?php if ( $has_img ) : ?>
                  <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>" style="width:100%;height:260px;object-fit:cover;display:block;">
                <?php else : ?>
                  <div style="padding:24px;color:<?php echo esc_attr( $it['fg_color'] ?: '#FFFFFF' ); ?>;">
                    <span class="font-latin-serif" style="font-style:italic;font-size:14px;opacity:0.8;">Arka Atelier</span>
                    <div class="font-beauty-display" style="font-size:26px;margin-top:16px;"><?php echo esc_html( $it['title'] ); ?></div>
                  </div>
                <?php endif; ?>
                <div style="padding:14px 18px;background:linear-gradient(to top,rgba(0,0,0,0.82),transparent);color:#fff;position:absolute;inset-x:0;bottom:0;left:0;right:0;">
                  <strong style="display:block;font-size:14px;"><?php echo esc_html( $it['title'] ); ?></strong>
                  <span style="font-size:11px;opacity:0.78;"><?php echo esc_html( $it['latin_or_role'] ); ?></span>
                </div>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'beauty-testimonials' === $m ) : ?>
          <div style="background:rgba(246,168,124,0.34);border-top:1px solid rgba(26,15,20,0.16);border-bottom:1px solid rgba(26,15,20,0.16);padding:42px 24px;border-radius:24px;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:28px;">
              <h2 class="font-beauty-display" style="font-size:38px;margin:0;"><?php echo esc_html( $s['title'] ); ?></h2>
              <span style="font-size:12px;font-weight:700;opacity:0.75;"><?php echo esc_html( $s['subtitle'] ); ?></span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:20px;">
              <?php foreach ( (array) $s['items'] as $idx => $it ) :
                $rot = $it['accent_color'] ?: ( 0 === $idx ? '-2deg' : ( 1 === $idx ? '2.2deg' : '-1.5deg' ) );
              ?>
                <div style="background:#fff;border-radius:24px;padding:22px;border:2px solid #1A0F14;box-shadow:0 12px 24px rgba(0,0,0,0.12);transform:rotate(<?php echo esc_attr( $rot ); ?>);">
                  <p style="font-size:13.5px;line-height:1.85;margin:0;">«<?php echo esc_html( $it['description'] ); ?>»</p>
                  <div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(26,15,20,0.12);display:flex;justify-content:space-between;font-size:12px;font-weight:800;">
                    <span><?php echo esc_html( $it['title'] ); ?></span>
                    <span style="color:#E8546B;"><?php echo esc_html( $it['latin_or_role'] ); ?></span>
                  </div>
                </div>
              <?php endforeach; ?>
            </div>
          </div>

        <?php elseif ( 'gold-craft-table' === $m ) : ?>
          <div style="margin-bottom:22px;">
            <span style="font-size:12px;font-weight:800;color:#C9A24B;display:block;"><?php echo esc_html( $s['kicker'] ); ?></span>
            <h2 class="font-gold-display" style="font-size:36px;font-weight:700;margin:4px 0 0;color:#F5EFE2;"><?php echo esc_html( $s['title'] ); ?></h2>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));border:1px solid rgba(201,162,75,0.38);background:#06141B;">
            <?php foreach ( (array) $s['items'] as $idx => $it ) : ?>
              <div style="padding:24px;<?php echo $idx > 0 ? 'border-right:1px solid rgba(201,162,75,0.28);' : ''; ?>display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                    <span class="font-gold-display" style="font-size:36px;color:#C9A24B;"><?php echo esc_html( $it['num_or_tag'] ); ?></span>
                    <span style="color:#2BA8A0;">✦</span>
                  </div>
                  <h3 class="font-gold-title" style="font-size:20px;font-weight:700;color:#F5EFE2;margin:0;"><?php echo esc_html( $it['title'] ); ?></h3>
                  <span style="display:block;font-size:12px;color:#C9A24B;margin-top:4px;"><?php echo esc_html( $it['latin_or_role'] ); ?></span>
                </div>
                <p style="font-size:12px;color:rgba(245,239,226,0.75);line-height:1.8;margin:18px 0 0;padding-top:14px;border-top:1px solid rgba(255,255,255,0.1);"><?php echo esc_html( $it['description'] ); ?></p>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'gold-charter' === $m ) : ?>
          <div style="background:#F5EFE2;color:#081C26;padding:34px;border:2px solid #C9A24B;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;border-bottom:1px solid rgba(8,28,38,0.2);padding-bottom:16px;margin-bottom:24px;">
              <div>
                <span style="font-size:12px;font-weight:800;color:#3D0C16;"><?php echo esc_html( $s['kicker'] ); ?></span>
                <h3 class="font-gold-display" style="font-size:32px;font-weight:700;margin:4px 0 0;"><?php echo esc_html( $s['title'] ); ?></h3>
              </div>
              <span class="font-mono-tech" style="font-size:12px;opacity:0.65;">ARKA CHARTER</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px;">
              <?php foreach ( (array) $s['items'] as $it ) : ?>
                <div style="padding:16px;border:1px solid rgba(8,28,38,0.2);background:rgba(255,255,255,0.65);">
                  <span style="font-size:18px;color:#3D0C16;display:block;margin-bottom:8px;"><?php echo esc_html( $it['num_or_tag'] ?: '✦' ); ?></span>
                  <strong style="font-size:14px;display:block;margin-bottom:6px;"><?php echo esc_html( $it['title'] ); ?></strong>
                  <p style="font-size:12px;opacity:0.78;line-height:1.7;margin:0;"><?php echo esc_html( $it['description'] ); ?></p>
                </div>
              <?php endforeach; ?>
            </div>
          </div>

        <?php elseif ( 'pharmacy-dispatch' === $m ) : ?>
          <div style="margin-bottom:24px;">
            <p style="font-size:12px;font-weight:800;color:#A7F3D0;margin:0 0 6px;"><?php echo esc_html( $s['kicker'] ); ?></p>
            <h2 style="font-size:clamp(24px,3.2vw,36px);font-weight:900;margin:0;color:#FFFFFF;"><?php echo esc_html( $s['title'] ); ?></h2>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;">
            <?php foreach ( (array) $s['items'] as $it ) : ?>
              <div style="border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);padding:20px;color:#FFFFFF;">
                <span class="font-mono-tech" style="display:inline-block;padding:4px 10px;border-radius:6px;background:#0F6E5B;color:#A7F3D0;font-size:12px;font-weight:800;margin-bottom:10px;"><?php echo esc_html( $it['num_or_tag'] ); ?></span>
                <h3 style="font-size:15px;font-weight:800;margin:0 0 6px;"><?php echo esc_html( $it['title'] ); ?></h3>
                <p style="font-size:12px;opacity:0.78;line-height:1.75;margin:0;"><?php echo esc_html( $it['description'] ); ?></p>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'pharmacy-notes' === $m ) : ?>
          <h2 style="font-size:24px;font-weight:900;margin:0 0 20px;color:#0A352C;"><?php echo esc_html( $s['title'] ); ?></h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;">
            <?php foreach ( (array) $s['items'] as $it ) : ?>
              <article style="border-radius:14px;background:#FFFFFF;border:1px solid rgba(10,53,44,0.14);padding:22px;">
                <div style="font-size:11px;font-weight:800;color:#0F6E5B;margin-bottom:8px;"><?php echo esc_html( $it['num_or_tag'] ); ?> · <?php echo esc_html( $it['price_or_metric'] ); ?></div>
                <h3 style="font-size:15px;font-weight:900;margin:0 0 8px;line-height:1.55;"><?php echo esc_html( $it['title'] ); ?></h3>
                <p style="font-size:12px;opacity:0.76;line-height:1.8;margin:0;"><?php echo esc_html( $it['description'] ); ?></p>
              </article>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'seo-expandable' === $m ) : ?>
          <div style="border-radius:14px;background:#FFFFFF;border:1px solid #e2e8f0;padding:22px;font-size:12.5px;color:#475569;line-height:1.9;">
            <h3 <?php echo $this->get_render_attribute_string( 'title' ); ?> style="font-size:14px;font-weight:800;color:#0F172A;margin:0 0 8px;"><?php echo esc_html( $s['title'] ); ?></h3>
            <p <?php echo $this->get_render_attribute_string( 'subtitle' ); ?> class="arka-seo-text" style="margin:0 0 8px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;"><?php echo esc_html( $s['subtitle'] ); ?></p>
            <button type="button" class="arka-seo-toggle" style="background:none;border:0;padding:0;color:#1653E0;font-size:12px;font-weight:800;">نمایش بیشتر ▼</button>
          </div>

        <?php else : ?>
          <!-- FAQ Accordion -->
          <h2 <?php echo $this->get_render_attribute_string( 'title' ); ?> class="font-beauty-display" style="font-size:28px;margin:0 0 18px;"><?php echo esc_html( $s['title'] ); ?></h2>
          <div>
            <?php foreach ( (array) $s['items'] as $idx => $it ) : ?>
              <div class="arka-faq-item <?php echo 0 === $idx ? 'open' : ''; ?>">
                <button type="button" class="arka-faq-btn">
                  <span><?php echo esc_html( $it['title'] ); ?></span>
                  <span class="arka-faq-icon" style="color:<?php echo esc_attr( $s['accent_main'] ); ?>;font-size:18px;"><?php echo 0 === $idx ? '−' : '+'; ?></span>
                </button>
                <div class="arka-faq-ans"><?php echo esc_html( $it['description'] ); ?></div>
              </div>
            <?php endforeach; ?>
          </div>
        <?php endif; ?>
      </div>
    </section>
    <?php
  }

  protected function content_template() {
    ?>
    <#
    var m = settings.section_mode || 'faq-accordion';
    view.addInlineEditingAttributes( 'kicker', 'none' );
    view.addInlineEditingAttributes( 'title', 'none' );
    view.addInlineEditingAttributes( 'subtitle', 'none' );
    view.addInlineEditingAttributes( 'ticket_kicker', 'none' );
    view.addInlineEditingAttributes( 'ticket_title', 'none' );
    if ( 'beauty-spin-badge' === m ) { #>
      <a href="#beauty-booking" class="arka-beauty-badge-spin" style="position:relative;left:auto;bottom:auto;background:{{ settings.accent_main || '#E8546B' }};color:{{ settings.text_color || '#FFFFFF' }};">
        <svg viewBox="0 0 100 100" class="arka-spin-slow" style="width:94px;height:94px;">
          <defs><path id="bCirclePathTpl" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" /></defs>
          <text fill="currentColor" font-size="9.5" font-weight="700"><textPath href="#bCirclePathTpl">{{ settings.kicker || 'رزرو نوبت • خانه زیبایی آرکا •' }}</textPath></text>
        </svg>
        <span style="position:absolute;font-size:20px;">{{ settings.title || '📅' }}</span>
      </a>
    <# } else if ( 'beauty-marquee' === m ) {
      var mArr = String(settings.subtitle || 'میکاپ ادیتوریال و عروس | شینیون مجسمه‌وار').split('|'); #>
      <div class="arka-w arka-beauty-marquee" style="background:{{ settings.section_bg || '#1A0F14' }};color:{{ settings.text_color || '#F4EBDD' }};border-color:{{ settings.accent_main || '#E8546B' }};">
        <div class="arka-marquee-track">
          <# _.each( mArr.concat(mArr), function(mi) { #>
            <span style="font-size:14px;font-weight:800;">✦ {{ mi.trim() }}</span>
          <# }); #>
        </div>
      </div>
    <# } else if ( 'gold-specimen-tabs' === m ) { #>
      <div class="arka-w" style="display:flex;flex-wrap:wrap;gap:18px;border-bottom:1px solid rgba(201,162,75,0.22);padding-bottom:10px;">
        <# _.each( settings.items || [], function(sl, idx) { #>
          <button type="button" class="arka-gold-spec-tab {{ 0 === idx ? 'active' : '' }}">{{ sl.title }}</button>
        <# }); #>
      </div>
    <# } else if ( 'pharmacy-clinical-search' === m ) { #>
      <div class="arka-w arka-phr-search-box">
        <span style="padding-right:8px;color:#0F6E5B;">🔍</span>
        <input type="search" readonly placeholder="{{ settings.title || 'جستجوی ضدآفتاب، مکمل، سرم یا کد IRC...' }}" style="flex:1;height:40px;border:0;background:transparent;font-size:13px;outline:none;">
        <button type="button" style="padding:9px 16px;border-radius:8px;border:0;background:{{ settings.accent_main || '#0F6E5B' }};color:#fff;font-size:12px;font-weight:700;">{{ settings.kicker || 'جستجو' }}</button>
      </div>
    <# } else { #>
      <section class="arka-w" style="padding:36px 0;background:{{ settings.section_bg }};color:{{ settings.text_color }};">
        <div class="arka-container">
          <# if ( 'beauty-services-index' === m ) { #>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:34px;">
              <div>
                <p {{{ view.getRenderAttributeString( 'kicker' ) }}} style="font-size:12px;font-weight:800;color:#F6A87C;margin:0 0 6px;">{{{ settings.kicker }}}</p>
                <h2 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-beauty-display" style="font-size:clamp(34px,4.5vw,56px);margin:0;color:#F4EBDD;">{{{ settings.title }}}</h2>
              </div>
              <p {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="font-size:12px;opacity:0.7;max-width:290px;margin:0;">{{{ settings.subtitle }}}</p>
            </div>
            <div style="border-top:1px solid rgba(255,255,255,0.16);border-bottom:1px solid rgba(255,255,255,0.16);">
              <# _.each( settings.items || [], function(it) { #>
                <div class="arka-srv-row">
                  <div class="arka-srv-trigger">
                    <div style="display:flex;align-items:baseline;gap:14px;">
                      <span class="font-mono-tech" style="font-size:12px;color:#F6A87C;">{{ it.num_or_tag }}</span>
                      <h3 class="font-beauty-display" style="font-size:clamp(26px,4vw,50px);margin:0;color:#F4EBDD;">{{ it.title }}</h3>
                    </div>
                    <div style="display:flex;align-items:center;gap:22px;font-size:13px;">
                      <span class="font-latin-serif" style="font-style:italic;font-size:16px;opacity:0.8;">{{ it.latin_or_role }}</span>
                      <strong style="color:#F6A87C;">{{ it.price_or_metric }}</strong>
                    </div>
                  </div>
                </div>
              <# }); #>
            </div>
          <# } else if ( 'beauty-lookbook' === m ) { #>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:28px;">
              <div>
                <p {{{ view.getRenderAttributeString( 'kicker' ) }}} style="font-size:12px;font-weight:800;color:#E8546B;margin:0 0 6px;">{{{ settings.kicker }}}</p>
                <h2 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-beauty-display" style="font-size:clamp(32px,4vw,48px);margin:0;">{{{ settings.title }}}</h2>
              </div>
              <span {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="font-size:12px;opacity:0.75;">{{{ settings.subtitle }}}</span>
            </div>
            <div style="display:flex;gap:20px;overflow-x:auto;">
              <# _.each( settings.items || [], function(it) { #>
                <div style="min-width:300px;flex:1;background:#FFFFFF;border-radius:28px;padding:18px;border:1px solid rgba(26,15,20,0.16);">
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:12px;">
                    <strong>{{ it.title }}</strong><span>اجرا: {{ it.latin_or_role }}</span>
                  </div>
                  <div style="height:220px;border-radius:20px;background:linear-gradient(135deg, {{ it.bg_color }}, {{ it.accent_color || '#F6A87C' }});color:#fff;padding:18px;display:flex;flex-direction:column;justify-content:space-between;">
                    <span>اسلایدر مقایسه قبل / بعد</span><strong>{{ it.extra_lines }}</strong>
                  </div>
                </div>
              <# }); #>
            </div>
          <# } else if ( 'beauty-pricing-bridal' === m ) { #>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px;">
              <div>
                <h2 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-beauty-display" style="font-size:38px;margin:0 0 18px;">{{{ settings.title }}}</h2>
                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
                  <# _.each( settings.items || [], function(it, ti) { #>
                    <span style="padding:8px 16px;border-radius:999px;border:1px solid rgba(26,15,20,0.18);font-size:12px;font-weight:800;background:{{ 0===ti ? '#1A0F14' : '#fff' }};color:{{ 0===ti ? '#F4EBDD' : '#1A0F14' }};">{{ it.title }}</span>
                  <# }); #>
                </div>
              </div>
              <div style="background:#1A0F14;color:#F4EBDD;border-radius:30px;padding:30px;border:2px solid #E8546B;">
                <span {{{ view.getRenderAttributeString( 'ticket_kicker' ) }}} style="font-size:12px;color:#F6A87C;">{{{ settings.ticket_kicker }}}</span>
                <h3 {{{ view.getRenderAttributeString( 'ticket_title' ) }}} class="font-beauty-display" style="font-size:34px;margin:14px 0 8px;color:#fff;">{{{ settings.ticket_title }}}</h3>
                <a href="#beauty-booking" class="arka-btn" style="margin-top:18px;width:100%;padding:14px;border-radius:999px;background:#E8546B;color:#fff;font-size:13px;">{{ settings.ticket_btn }}</a>
              </div>
            </div>
          <# } else if ( 'seo-expandable' === m ) { #>
            <div style="border-radius:14px;background:#FFFFFF;border:1px solid #e2e8f0;padding:22px;font-size:12.5px;color:#475569;line-height:1.9;">
              <h3 {{{ view.getRenderAttributeString( 'title' ) }}} style="font-size:14px;font-weight:800;color:#0F172A;margin:0 0 8px;">{{{ settings.title }}}</h3>
              <p {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="margin:0 0 8px;">{{{ settings.subtitle }}}</p>
            </div>
          <# } else { #>
            <h2 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-beauty-display" style="font-size:28px;margin:0 0 18px;">{{{ settings.title }}}</h2>
            <# _.each( settings.items || [], function(it) { #>
              <div class="arka-faq-item open"><div class="arka-faq-btn"><span>{{ it.title }}</span><span>+</span></div></div>
            <# }); #>
          <# } #>
        </div>
      </section>
    <# } #>
    <?php
  }
}
`,
  };
}
