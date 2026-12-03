export function getWpWidgetsPart2(): Record<string, string> {
  return {
    "inc/elementor-widgets/class-arka-banners-categories-widget.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

use Elementor\\Controls_Manager;
use Elementor\\Repeater;
use Elementor\\Group_Control_Typography;

class Arka_Banners_Categories_Widget extends \\Elementor\\Widget_Base {

  public function get_name() { return 'arka-banners-categories'; }
  public function get_title() { return 'دسته‌بندی‌ها، برندها، تالارها و بنرهای آرکا'; }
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
    $this->start_controls_section( 'sec_cfg', array( 'label' => 'نوع نمایش و عنوان بخش' ) );
    $this->add_control( 'section_id', array( 'label' => 'شناسه HTML بخش', 'type' => Controls_Manager::TEXT, 'default' => 'categories' ) );
    $this->add_control( 'display_mode', array(
      'label' => 'طرح بخش', 'type' => Controls_Manager::SELECT, 'default' => 'category-tiles',
      'options' => array(
        'brand-circles'        => 'دایره‌های برندها (لوازم آرایشی)',
        'category-tiles'       => 'کاشی‌های دسته‌بندی ۸ ستونه (آرایشی / دیجیتال)',
        'promo-duo'            => 'بنرهای تبلیغاتی دوتایی (گرافیک داخلی)',
        'promo-trio'           => 'بنرهای کاربردی سه‌تایی (گیمرها / مهندسی / حسابدارها)',
        'full-banner'          => 'بنر عریض تمام‌عرض (تخفیف ۴۰٪ / LOQ / استایل‌یاب)',
        'gold-collections'     => 'تالارهای هفت‌گانه طلا با نشان ترنج',
        'gold-bridal-monograph'=> 'ویژه سرویس عروس لاجوردی/زرشکی (طلا)',
      ),
    ) );
    $this->add_control( 'section_kicker', array( 'label' => 'روتیتر (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'section_title', array( 'label' => 'عنوان بخش', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'view_all_text', array( 'label' => 'متن راهنما / نمایش همه', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'view_all_url', array( 'label' => 'لینک نمایش همه', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $this->add_control( 'show_banner_image', array( 'label' => 'نمایش تصویر کنار بنر عریض (مانند ARKA LOQ)', 'type' => Controls_Manager::SWITCHER, 'default' => '' ) );

    $rep = new Repeater();
    $rep->add_control( 'title', array( 'label' => 'عنوان اصلی', 'type' => Controls_Manager::TEXT, 'default' => 'گوشی موبایل' ) );
    $rep->add_control( 'subtitle', array( 'label' => 'روتیتر / تعداد اثر / توضیح', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'latin_badge', array( 'label' => 'نشان کوتاه لاتین (دایره برند)', 'type' => Controls_Manager::TEXT, 'default' => 'LUMIN' ) );
    $rep->add_control( 'filter_val', array( 'label' => 'فیلتر دسته هنگام کلیک (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'image', array(
      'label' => 'تصویر', 'type' => Controls_Manager::MEDIA,
      'default' => array( 'url' => 'digital_light_phone_hero_1796301878615.jpg' ),
    ) );
    $rep->add_control( 'btn_text', array( 'label' => 'متن دکمه', 'type' => Controls_Manager::TEXT, 'default' => 'مشاهده و خرید' ) );
    $rep->add_control( 'link_url', array( 'label' => 'لینک مقصد', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $rep->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه شروع', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $rep->add_control( 'bg_color_end', array( 'label' => 'رنگ پس‌زمینه دوم (گرادینت)', 'type' => Controls_Manager::COLOR, 'default' => '' ) );
    $rep->add_control( 'text_color', array( 'label' => 'رنگ متن آیتم', 'type' => Controls_Manager::COLOR, 'default' => '#0F172A' ) );
    $rep->add_control( 'accent_color', array( 'label' => 'رنگ دکمه / تاکید آیتم', 'type' => Controls_Manager::COLOR, 'default' => '#1653E0' ) );

    $this->add_control( 'items', array(
      'label' => 'آیتم‌ها (قابل جابه‌جایی و ویرایش کامل)',
      'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'موبایل', 'image' => array( 'url' => 'digital_light_phone_hero_1796301878615.jpg' ) ),
        array( 'title' => 'لپ‌تاپ', 'image' => array( 'url' => 'digital_light_laptop_1796301877367.jpg' ) ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_bridal', array( 'label' => 'تنظیمات بخش عروس طلا (در حالت ویژه عروس)' ) );
    $this->add_control( 'bridal_kicker', array( 'label' => 'روتیتر عروس', 'type' => Controls_Manager::TEXT, 'default' => 'تالار تشریفات و سرویس عروس' ) );
    $this->add_control( 'bridal_title', array( 'label' => 'تیتر بزرگ عروس', 'type' => Controls_Manager::TEXT, 'default' => 'شکوه عروسی ایرانی در طوق‌های زرین آرکا' ) );
    $this->add_control( 'bridal_desc', array( 'label' => 'توضیح تکمیلی', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => 'هر سرویس عروس در گالری آرکا بر اساس قد، یقه لباس و رنگ پوست شما شخصی‌سازی می‌شود.' ) );
    $this->add_control( 'bridal_img', array( 'label' => 'تصویر سرویس عروس', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'gold_bridal_parure_1796300285414.jpg' ) ) );
    $this->add_control( 'vip_1_title', array( 'label' => 'تیتر مزیت ۱', 'type' => Controls_Manager::TEXT, 'default' => 'پرو اختصاصی در سالن VIP' ) );
    $this->add_control( 'vip_1_desc', array( 'label' => 'توضیح مزیت ۱', 'type' => Controls_Manager::TEXT, 'default' => 'امکان امتحان مدل‌ها با نورپردازی شبیه تالار' ) );
    $this->add_control( 'vip_2_title', array( 'label' => 'تیتر مزیت ۲', 'type' => Controls_Manager::TEXT, 'default' => 'تعویض بدون کسر اجرت تا ۳۰ روز' ) );
    $this->add_control( 'vip_2_desc', array( 'label' => 'توضیح مزیت ۲', 'type' => Controls_Manager::TEXT, 'default' => 'ویژه خریداران سرویس کامل عروس و داماد' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها و ابعاد بخش', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'section_bg', array( 'label' => 'رنگ پس‌زمینه کل بخش', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $this->add_control( 'section_text', array( 'label' => 'رنگ متن سربرگ', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'section_accent', array( 'label' => 'رنگ تاکید بخش', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->add_control( 'tile_radius', array(
      'label' => 'گردی گوشه کارت‌ها (px)', 'type' => Controls_Manager::SLIDER,
      'range' => array( 'px' => array( 'min' => 0, 'max' => 36 ) ), 'default' => array( 'size' => 14 ),
    ) );
    $this->add_group_control( Group_Control_Typography::get_type(), array(
      'name' => 'sec_heading_typo', 'selector' => '{{WRAPPER}} h2, {{WRAPPER}} h3',
    ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $mode = $s['display_mode'] ?: 'category-tiles';
    $radius = isset( $s['tile_radius']['size'] ) ? intval( $s['tile_radius']['size'] ) : 14;
    $this->add_inline_editing_attributes( 'section_kicker', 'none' );
    $this->add_inline_editing_attributes( 'section_title', 'none' );
    $this->add_inline_editing_attributes( 'view_all_text', 'none' );
    $this->add_inline_editing_attributes( 'bridal_kicker', 'none' );
    $this->add_inline_editing_attributes( 'bridal_title', 'none' );
    $this->add_inline_editing_attributes( 'bridal_desc', 'none' );
    ?>
    <section id="<?php echo esc_attr( $s['section_id'] ); ?>" class="arka-w" style="padding:20px 0;background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['section_text'] ); ?>;position:relative;overflow:hidden;">

      <?php if ( 'gold-bridal-monograph' === $mode ) : ?>
        <div style="background:#3D0C16;border-top:1px solid rgba(201,162,75,0.45);border-bottom:1px solid rgba(201,162,75,0.45);padding:64px 0;position:relative;">
          <div class="arka-girih-bg"></div>
          <div class="arka-container" style="position:relative;z-index:2;display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:40px;align-items:center;">
            <div style="max-width:440px;">
              <div class="gold-arch-portal" style="aspect-ratio:3/4;border:2px solid rgba(201,162,75,0.8);box-shadow:0 24px 48px rgba(0,0,0,0.4);">
                <img src="<?php echo esc_url( $this->resolve_img( $s['bridal_img'] ) ); ?>" alt="<?php echo esc_attr( $s['bridal_title'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:20px;color:#F5EFE2;">
              <span <?php echo $this->get_render_attribute_string( 'bridal_kicker' ); ?> style="font-size:12px;font-weight:800;color:#E7CF8E;"><?php echo esc_html( $s['bridal_kicker'] ); ?></span>
              <h2 <?php echo $this->get_render_attribute_string( 'bridal_title' ); ?> class="font-gold-display" style="font-size:clamp(34px,4.5vw,56px);font-weight:700;line-height:1.14;margin:0;color:#F5EFE2;">
                <?php echo esc_html( $s['bridal_title'] ); ?>
              </h2>
              <p <?php echo $this->get_render_attribute_string( 'bridal_desc' ); ?> style="font-size:15px;line-height:1.9;color:rgba(245,239,226,0.86);margin:0;"><?php echo esc_html( $s['bridal_desc'] ); ?></p>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));border:1px solid rgba(201,162,75,0.4);background:rgba(0,0,0,0.28);">
                <div style="padding:18px;border-left:1px solid rgba(201,162,75,0.28);">
                  <strong style="display:block;font-size:14px;color:#E7CF8E;"><?php echo esc_html( $s['vip_1_title'] ); ?></strong>
                  <span style="display:block;font-size:12px;opacity:0.8;margin-top:6px;"><?php echo esc_html( $s['vip_1_desc'] ); ?></span>
                </div>
                <div style="padding:18px;">
                  <strong style="display:block;font-size:14px;color:#E7CF8E;"><?php echo esc_html( $s['vip_2_title'] ); ?></strong>
                  <span style="display:block;font-size:12px;opacity:0.8;margin-top:6px;"><?php echo esc_html( $s['vip_2_desc'] ); ?></span>
                </div>
              </div>
            </div>
          </div>
        </div>

      <?php else : ?>
        <div class="arka-container">
          <?php if ( ! empty( $s['section_title'] ) ) : ?>
            <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px;<?php echo 'gold-collections' === $mode ? 'border-bottom:1px solid rgba(201,162,75,0.26);padding-bottom:14px;' : ''; ?>">
              <div>
                <?php if ( ! empty( $s['section_kicker'] ) ) : ?>
                  <div <?php echo $this->get_render_attribute_string( 'section_kicker' ); ?> style="font-size:12px;font-weight:800;color:<?php echo esc_attr( $s['section_accent'] ); ?>;margin-bottom:4px;"><?php echo esc_html( $s['section_kicker'] ); ?></div>
                <?php endif; ?>
                <h2 <?php echo $this->get_render_attribute_string( 'section_title' ); ?> class="<?php echo 'gold-collections' === $mode ? 'font-gold-display' : ''; ?>" style="font-size:<?php echo 'gold-collections' === $mode ? '34px' : '18px'; ?>;font-weight:900;margin:0;color:<?php echo 'gold-collections' === $mode ? '#E7CF8E' : 'inherit'; ?>;">
                  <?php echo esc_html( $s['section_title'] ); ?>
                </h2>
              </div>
              <?php if ( ! empty( $s['view_all_text'] ) ) : ?>
                <a href="<?php echo esc_url( $s['view_all_url']['url'] ?? '#products' ); ?>" <?php echo $this->get_render_attribute_string( 'view_all_text' ); ?> style="font-size:12px;font-weight:800;color:<?php echo esc_attr( $s['section_accent'] ); ?>;">
                  <?php echo esc_html( $s['view_all_text'] ); ?>
                </a>
              <?php endif; ?>
            </div>
          <?php endif; ?>

          <?php if ( 'brand-circles' === $mode ) : ?>
            <div class="arka-brand-circles">
              <?php foreach ( (array) $s['items'] as $it ) : ?>
                <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#products' ); ?>" class="arka-brand-circle" data-filter="<?php echo esc_attr( $it['filter_val'] ?: $it['title'] ); ?>">
                  <span class="arka-brand-badge font-latin-serif" style="background:<?php echo esc_attr( $it['bg_color'] ); ?>;color:<?php echo esc_attr( $it['text_color'] ); ?>;">
                    <?php echo esc_html( $it['latin_badge'] ?: $it['title'] ); ?>
                  </span>
                  <span style="font-size:11px;font-weight:700;"><?php echo esc_html( $it['title'] ); ?></span>
                </a>
              <?php endforeach; ?>
            </div>

          <?php elseif ( 'category-tiles' === $mode ) : ?>
            <div class="arka-cat-grid">
              <?php foreach ( (array) $s['items'] as $it ) : ?>
                <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#products' ); ?>" class="arka-cat-tile" data-filter="<?php echo esc_attr( $it['filter_val'] ?: $it['title'] ); ?>" style="border-radius:<?php echo esc_attr( $radius ); ?>px;background:<?php echo esc_attr( $it['bg_color'] ?: '#FFFFFF' ); ?>;color:<?php echo esc_attr( $it['text_color'] ?: '#0F172A' ); ?>;">
                  <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>">
                  <span style="font-size:11px;font-weight:800;"><?php echo esc_html( $it['title'] ); ?></span>
                </a>
              <?php endforeach; ?>
            </div>

          <?php elseif ( 'gold-collections' === $mode ) : ?>
            <div class="arka-gold-ledger">
              <?php foreach ( (array) $s['items'] as $ci => $it ) : ?>
                <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#gold-catalog' ); ?>" class="arka-gold-ledger-cell <?php echo 0 === $ci ? 'active' : ''; ?>" data-filter="<?php echo esc_attr( $it['filter_val'] ?: $it['title'] ); ?>">
                  <svg viewBox="0 0 48 48" style="width:38px;height:38px;opacity:0.8;" fill="none"><polygon points="24,4 30,18 44,24 30,30 24,44 18,30 4,24 18,18" stroke="#C9A24B" stroke-width="1.3"/><circle cx="24" cy="24" r="5" fill="#C9A24B" opacity="0.65"/></svg>
                  <div style="margin-top:18px;">
                    <h3 class="font-gold-title" style="font-size:19px;font-weight:700;color:#F5EFE2;margin:0;"><?php echo esc_html( $it['title'] ); ?></h3>
                    <span class="tabular-nums" style="display:block;font-size:11px;color:#C9A24B;margin-top:4px;"><?php echo esc_html( $it['subtitle'] ); ?></span>
                  </div>
                </a>
              <?php endforeach; ?>
            </div>

          <?php elseif ( 'full-banner' === $mode ) :
            foreach ( (array) $s['items'] as $it ) :
              $bg = ! empty( $it['bg_color_end'] ) ? 'linear-gradient(to left,' . $it['bg_color'] . ',' . $it['bg_color_end'] . ')' : ( $it['bg_color'] ?: '#0E131D' );
          ?>
            <?php if ( 'yes' === $s['show_banner_image'] ) : ?>
              <div style="border-radius:<?php echo esc_attr( $radius ); ?>px;overflow:hidden;background:<?php echo esc_attr( $bg ); ?>;color:<?php echo esc_attr( $it['text_color'] ); ?>;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));align-items:center;">
                <div style="padding:36px 40px;">
                  <div style="font-size:13px;font-weight:700;opacity:0.8;margin-bottom:6px;"><?php echo esc_html( $it['subtitle'] ); ?></div>
                  <h2 class="font-mono-tech" style="font-size:clamp(28px,4vw,46px);font-weight:900;margin:0 0 8px;"><?php echo esc_html( $it['title'] ); ?></h2>
                  <p style="font-size:12px;opacity:0.75;margin:0;"><?php echo esc_html( $it['latin_badge'] ); ?></p>
                </div>
                <div style="height:230px;overflow:hidden;">
                  <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
                </div>
              </div>
            <?php else : ?>
              <div style="border-radius:<?php echo esc_attr( $radius ); ?>px;overflow:hidden;background:<?php echo esc_attr( $bg ); ?>;color:<?php echo esc_attr( $it['text_color'] ); ?>;padding:34px 40px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px;">
                <div>
                  <?php if ( ! empty( $it['subtitle'] ) ) : ?>
                    <div style="font-size:12px;font-weight:700;opacity:0.88;margin-bottom:6px;"><?php echo esc_html( $it['subtitle'] ); ?></div>
                  <?php endif; ?>
                  <h2 class="<?php echo ! empty( $it['latin_badge'] ) ? esc_attr( $it['latin_badge'] ) : ''; ?>" style="font-size:clamp(24px,3.6vw,42px);font-weight:900;margin:0;line-height:1.25;">
                    <?php echo esc_html( $it['title'] ); ?>
                  </h2>
                </div>
                <?php if ( ! empty( $it['btn_text'] ) ) : ?>
                  <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#tools' ); ?>" class="arka-btn" style="padding:13px 26px;border-radius:<?php echo 'font-beauty-display' === $it['latin_badge'] ? '999px' : '12px'; ?>;background:<?php echo esc_attr( $it['accent_color'] ?: '#FFFFFF' ); ?>;color:<?php echo esc_attr( '#1A0F14' === $it['accent_color'] ? '#F4EBDD' : '#9F1239' ); ?>;font-size:13px;">
                    <?php echo esc_html( $it['btn_text'] ); ?>
                  </a>
                <?php endif; ?>
              </div>
            <?php endif; ?>
          <?php endforeach; ?>

          <?php else :
            $gridCols = ( 'promo-duo' === $mode ) ? 'repeat(auto-fit,minmax(320px,1fr))' : 'repeat(auto-fit,minmax(250px,1fr))';
          ?>
            <div style="display:grid;grid-template-columns:<?php echo esc_attr( $gridCols ); ?>;gap:16px;">
              <?php foreach ( (array) $s['items'] as $it ) :
                $bg = ! empty( $it['bg_color_end'] ) ? 'linear-gradient(to left,' . $it['bg_color'] . ',' . $it['bg_color_end'] . ')' : ( $it['bg_color'] ?: '#ECE6DE' );
              ?>
                <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#products' ); ?>" data-filter="<?php echo esc_attr( $it['filter_val'] ); ?>"
                   style="display:grid;grid-template-columns:1.2fr 1fr;align-items:center;gap:16px;padding:22px;border-radius:<?php echo esc_attr( $radius ); ?>px;background:<?php echo esc_attr( $bg ); ?>;color:<?php echo esc_attr( $it['text_color'] ?: '#171416' ); ?>;border:1px solid rgba(0,0,0,0.08);overflow:hidden;">
                  <div>
                    <?php if ( ! empty( $it['subtitle'] ) ) : ?>
                      <div style="font-size:11px;font-weight:800;color:<?php echo esc_attr( $it['accent_color'] ?: 'inherit' ); ?>;margin-bottom:6px;"><?php echo esc_html( $it['subtitle'] ); ?></div>
                    <?php endif; ?>
                    <h3 style="font-size:17px;font-weight:900;margin:0 0 12px;line-height:1.4;"><?php echo esc_html( $it['title'] ); ?></h3>
                    <?php if ( ! empty( $it['btn_text'] ) ) : ?>
                      <span class="arka-btn" style="padding:7px 14px;border-radius:<?php echo 'promo-trio' === $mode ? '999px' : '9px'; ?>;background:<?php echo 'promo-trio' === $mode ? '#FFFFFF' : esc_attr( $it['accent_color'] ?: '#171416' ); ?>;color:<?php echo 'promo-trio' === $mode ? '#0F172A' : '#FFFFFF'; ?>;font-size:11px;">
                        <?php echo esc_html( $it['btn_text'] ); ?> ‹
                      </span>
                    <?php endif; ?>
                  </div>
                  <div style="height:<?php echo 'promo-trio' === $mode ? '96px' : '168px'; ?>;border-radius:12px;overflow:hidden;background:#fff;">
                    <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
                  </div>
                </a>
              <?php endforeach; ?>
            </div>
          <?php endif; ?>
        </div>
      <?php endif; ?>
    </section>
    <?php
  }

  protected function content_template() {
    ?>
    <#
    var mode = settings.display_mode || 'category-tiles';
    var radius = (settings.tile_radius && settings.tile_radius.size) ? settings.tile_radius.size : 14;
    var baseImg = '<?php echo esc_js( ARKA_THEME_URI ); ?>/assets/images/';
    function resImg(img) {
      if (img && img.url) {
        return (img.url.indexOf('http') === 0 || img.url.indexOf('/') === 0) ? img.url : baseImg + img.url;
      }
      return baseImg + 'digital_light_phone_hero_1796301878615.jpg';
    }
    view.addInlineEditingAttributes( 'section_kicker', 'none' );
    view.addInlineEditingAttributes( 'section_title', 'none' );
    view.addInlineEditingAttributes( 'view_all_text', 'none' );
    view.addInlineEditingAttributes( 'bridal_kicker', 'none' );
    view.addInlineEditingAttributes( 'bridal_title', 'none' );
    view.addInlineEditingAttributes( 'bridal_desc', 'none' );
    #>
    <section class="arka-w" style="padding:20px 0;background:{{ settings.section_bg }};color:{{ settings.section_text }};position:relative;overflow:hidden;">
      <# if ( 'gold-bridal-monograph' === mode ) { #>
        <div style="background:#3D0C16;border-top:1px solid rgba(201,162,75,0.45);border-bottom:1px solid rgba(201,162,75,0.45);padding:64px 0;position:relative;">
          <div class="arka-container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:40px;align-items:center;">
            <div style="max-width:440px;">
              <div class="gold-arch-portal" style="aspect-ratio:3/4;border:2px solid rgba(201,162,75,0.8);">
                <img src="{{ resImg(settings.bridal_img) }}" style="width:100%;height:100%;object-fit:cover;display:block;">
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:20px;color:#F5EFE2;">
              <span {{{ view.getRenderAttributeString( 'bridal_kicker' ) }}} style="font-size:12px;font-weight:800;color:#E7CF8E;">{{{ settings.bridal_kicker }}}</span>
              <h2 {{{ view.getRenderAttributeString( 'bridal_title' ) }}} class="font-gold-display" style="font-size:clamp(34px,4.5vw,56px);font-weight:700;line-height:1.14;margin:0;color:#F5EFE2;">{{{ settings.bridal_title }}}</h2>
              <p {{{ view.getRenderAttributeString( 'bridal_desc' ) }}} style="font-size:15px;line-height:1.9;color:rgba(245,239,226,0.86);margin:0;">{{{ settings.bridal_desc }}}</p>
            </div>
          </div>
        </div>
      <# } else { #>
        <div class="arka-container">
          <# if ( settings.section_title ) { #>
            <div style="display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:16px;">
              <div>
                <# if ( settings.section_kicker ) { #>
                  <div {{{ view.getRenderAttributeString( 'section_kicker' ) }}} style="font-size:12px;font-weight:800;color:{{ settings.section_accent }};margin-bottom:4px;">{{{ settings.section_kicker }}}</div>
                <# } #>
                <h2 {{{ view.getRenderAttributeString( 'section_title' ) }}} class="{{ 'gold-collections' === mode ? 'font-gold-display' : '' }}" style="font-size:{{ 'gold-collections' === mode ? '34px' : '18px' }};font-weight:900;margin:0;color:{{ 'gold-collections' === mode ? '#E7CF8E' : 'inherit' }};">{{{ settings.section_title }}}</h2>
              </div>
              <# if ( settings.view_all_text ) { #>
                <span {{{ view.getRenderAttributeString( 'view_all_text' ) }}} style="font-size:12px;font-weight:800;color:{{ settings.section_accent }};">{{{ settings.view_all_text }}}</span>
              <# } #>
            </div>
          <# } #>
          <# if ( 'brand-circles' === mode ) { #>
            <div class="arka-brand-circles">
              <# _.each( settings.items || [], function(it) { #>
                <div class="arka-brand-circle">
                  <span class="arka-brand-badge font-latin-serif" style="background:{{ it.bg_color }};color:{{ it.text_color }};">{{ it.latin_badge || it.title }}</span>
                  <span style="font-size:11px;font-weight:700;">{{ it.title }}</span>
                </div>
              <# }); #>
            </div>
          <# } else if ( 'category-tiles' === mode ) { #>
            <div class="arka-cat-grid">
              <# _.each( settings.items || [], function(it) { #>
                <div class="arka-cat-tile" style="border-radius:{{ radius }}px;background:{{ it.bg_color || '#FFFFFF' }};color:{{ it.text_color || '#0F172A' }};">
                  <img src="{{ resImg(it.image) }}">
                  <span style="font-size:11px;font-weight:800;">{{ it.title }}</span>
                </div>
              <# }); #>
            </div>
          <# } else if ( 'gold-collections' === mode ) { #>
            <div class="arka-gold-ledger">
              <# _.each( settings.items || [], function(it, ci) { #>
                <div class="arka-gold-ledger-cell {{ 0 === ci ? 'active' : '' }}">
                  <svg viewBox="0 0 48 48" style="width:38px;height:38px;opacity:0.8;" fill="none"><polygon points="24,4 30,18 44,24 30,30 24,44 18,30 4,24 18,18" stroke="#C9A24B" stroke-width="1.3"/><circle cx="24" cy="24" r="5" fill="#C9A24B" opacity="0.65"/></svg>
                  <div style="margin-top:18px;">
                    <h3 class="font-gold-title" style="font-size:19px;font-weight:700;color:#F5EFE2;margin:0;">{{ it.title }}</h3>
                    <span class="tabular-nums" style="display:block;font-size:11px;color:#C9A24B;margin-top:4px;">{{ it.subtitle }}</span>
                  </div>
                </div>
              <# }); #>
            </div>
          <# } else { #>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
              <# _.each( settings.items || [], function(it) { #>
                <div style="padding:24px;border-radius:{{ radius }}px;background:{{ it.bg_color || '#ECE6DE' }};color:{{ it.text_color || '#171416' }};">
                  <div style="font-size:11px;font-weight:800;margin-bottom:6px;">{{ it.subtitle }}</div>
                  <h3 style="font-size:18px;font-weight:900;margin:0 0 8px;">{{ it.title }}</h3>
                </div>
              <# }); #>
            </div>
          <# } #>
        </div>
      <# } #>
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
  public function get_title() { return 'ابزارها و ویجت‌های تعاملی اختصاصی آرکا (۹ ابزار کامل)'; }
  public function get_icon() { return 'eicon-cogs'; }
  public function get_categories() { return array( 'arka-studio' ); }

  protected function register_controls() {
    $this->start_controls_section( 'sec_tool', array( 'label' => 'انتخاب ابزار و عنوان' ) );
    $this->add_control( 'section_id', array( 'label' => 'شناسه HTML ابزار', 'type' => Controls_Manager::TEXT, 'default' => 'tools' ) );
    $this->add_control( 'tool_type', array(
      'label' => 'نوع ابزار تعاملی', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics_routine',
      'options' => array(
        'cosmetics_routine'    => 'آرایشی: روتین‌ساز سه‌مرحله‌ای پوست با تب‌ها',
        'digital_installments' => 'دیجیتال: شبیه‌ساز خرید اقساطی آنلاین',
        'beauty_booking'       => 'زیبایی: ویزارد رزرو نوبت ۴ مرحله‌ای + واتساپ',
        'gold_calculator'      => 'طلا: ترازوی شفاف فاکتور + نمودار دایره‌ای (۱۸/۲۱/۲۴ عیار)',
        'gold_savings'         => 'طلا: برنامه‌ریز پس‌انداز ماهانه طلا',
        'gold_consultation'    => 'طلا: نظرات مشتریان + فرم مشاوره VIP واتساپ',
        'pharmacy_rx'          => 'داروخانه: میز پذیرش نسخه الکترونیک (قفل‌گشای اقلام)',
        'pharmacy_miniapps'    => 'داروخانه: دستیار هوشمند (یادآور دارو / BMI / تداخلات)',
        'cafe_brew_lab'        => 'کافه: آزمایشگاه فرمول دم‌آوری V60 با تایمر زنده',
      ),
    ) );
    $this->add_control( 'kicker', array( 'label' => 'روتیتر (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'title', array( 'label' => 'عنوان اصلی بخش', 'type' => Controls_Manager::TEXT, 'default' => 'روتین‌ساز هوشمند بر اساس نوع پوست' ) );
    $this->add_control( 'subtitle', array( 'label' => 'توضیح بخش', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => 'نوع پوست خود را انتخاب کنید تا ست پیشنهادی آماده شود.' ) );
    $this->add_control( 'gold_base_price', array( 'label' => 'نرخ هر گرم طلای ۱۸ عیار (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 6420000 ) );
    $this->add_control( 'digital_default_price', array( 'label' => 'مبلغ پیش‌فرض کالای اقساطی (تومان)', 'type' => Controls_Manager::NUMBER, 'default' => 68500000 ) );
    $this->add_control( 'whatsapp_phone', array( 'label' => 'شماره واتساپ بدون + (مثلا 989123456789)', 'type' => Controls_Manager::TEXT, 'default' => '989123456789' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_repeaters', array( 'label' => 'داده‌های ابزار (روتین‌ها / نظرات / تداخلات / رزرو)' ) );
    $rep = new Repeater();
    $rep->add_control( 'tab_label', array( 'label' => 'عنوان تب / نام نظر / جفت دارو', 'type' => Controls_Manager::TEXT, 'default' => 'پوست چرب و منافذ باز' ) );
    $rep->add_control( 'meta_tag', array( 'label' => 'زیرعنوان / شهر / سطح تداخل', 'type' => Controls_Manager::TEXT, 'default' => 'توصیه روزانه' ) );
    $rep->add_control( 'step_items', array( 'label' => 'مراحل یا متن کامل', 'type' => Controls_Manager::TEXTAREA, 'default' => "۱. سرم نیاسینامید ۱۰٪\n۲. آبرسان هیالورونیک\n۳. ضدآفتاب SPF50" ) );
    $rep->add_control( 'bundle_price', array( 'label' => 'قیمت پکیج یا شاخص عددی', 'type' => Controls_Manager::NUMBER, 'default' => 2980000 ) );
    $this->add_control( 'routines', array(
      'label' => 'آیتم‌های ابزار (قابل ویرایش و افزودن)', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'tab_label' => 'پوست چرب و منافذ باز', 'meta_tag' => 'کنترل سبوم', 'step_items' => "۱. سرم روشن‌کننده نیاسینامید ۱۰٪ (۹۵۰,۰۰۰ تومان)\n۲. سرم آبرسان هیالورونیک ۲٪ (۱,۲۸۰,۰۰۰ تومان)\n۳. ضدآفتاب سبک SPF50 (۷۵۰,۰۰۰ تومان)", 'bundle_price' => 2980000 ),
        array( 'tab_label' => 'پوست خشک و دهیدراته', 'meta_tag' => 'قفل رطوبت', 'step_items' => "۱. سرم هیالورونیک اسید ۲٪ (۱,۲۸۰,۰۰۰ تومان)\n۲. کرم پپتید بازسازی‌کننده (۱,۵۹۰,۰۰۰ تومان)\n۳. رژلب مخملی بدون خشکی (۸۴۱,۵۰۰ تومان)", 'bundle_price' => 3711500 ),
      ),
      'title_field' => '{{{ tab_label }}}',
    ) );
    $this->add_control( 'booking_services_csv', array( 'label' => 'لیست خدمات رزرو زیبایی (با ویرگول)', 'type' => Controls_Manager::TEXT, 'default' => 'میکاپ و کانتور ادیتوریال,رنگ و لایت و استایلینگ مو,اسپا و تراپی پوست شیشه‌ای,طراحی هندسی ابرو و مژه' ) );
    $this->add_control( 'booking_stylists_csv', array( 'label' => 'لیست متخصصان زیبایی (با ویرگول)', 'type' => Controls_Manager::TEXT, 'default' => 'مهتا کریمی (میکاپ),آیدا سپهری (مو),سارا نصیری (پوست)' ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها و کادر', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'section_bg', array( 'label' => 'پس‌زمینه کل بخش', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $this->add_control( 'box_bg', array( 'label' => 'رنگ باکس ابزار', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'box_text', array( 'label' => 'رنگ متن باکس', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ اصلی و دکمه‌ها', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $type = $s['tool_type'];
    $fa = function( $v ) { return function_exists( 'arka_to_fa' ) ? arka_to_fa( $v ) : $v; };
    $toman = function( $v ) { return function_exists( 'arka_format_toman' ) ? arka_format_toman( $v ) : number_format( $v ) . ' تومان'; };
    $wa = preg_replace( '/\\D+/', '', $s['whatsapp_phone'] ?: '989123456789' );
    $this->add_inline_editing_attributes( 'kicker', 'none' );
    $this->add_inline_editing_attributes( 'title', 'none' );
    $this->add_inline_editing_attributes( 'subtitle', 'none' );
    ?>
    <section id="<?php echo esc_attr( $s['section_id'] ?: 'tools' ); ?>" class="arka-w" style="padding:28px 0;background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['box_text'] ); ?>;">
      <div class="arka-container">

        <?php if ( 'gold_calculator' === $type ) :
          $base = floatval( $s['gold_base_price'] ?: 6420000 );
          $raw0 = $base * 8.5;
          $aj0 = $raw0 * 0.14;
          $pr0 = ( $raw0 + $aj0 ) * 0.07;
          $tx0 = ( $aj0 + $pr0 ) * 0.10;
          $tot0 = $raw0 + $aj0 + $pr0 + $tx0;
        ?>
          <div class="arka-gold-calc-wrap" data-base18="<?php echo esc_attr( $base ); ?>" style="background:#F5EFE2;color:#081C26;padding:34px;border:2px solid #C9A24B;position:relative;">
            <div style="position:relative;z-index:2;">
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;border-bottom:1px solid rgba(8,28,38,0.2);padding-bottom:16px;margin-bottom:26px;">
                <div>
                  <span <?php echo $this->get_render_attribute_string( 'kicker' ); ?> style="font-size:12px;font-weight:800;color:#3D0C16;display:block;"><?php echo esc_html( $s['kicker'] ?: 'حسابرسی شفاف نرخ طلا و اجرت' ); ?></span>
                  <h2 <?php echo $this->get_render_attribute_string( 'title' ); ?> class="font-gold-display" style="font-size:34px;font-weight:700;margin:4px 0 0;"><?php echo esc_html( $s['title'] ); ?></h2>
                </div>
                <span class="font-mono-tech" style="font-size:11px;opacity:0.7;">XRF VERIFIED · تابلو <?php echo esc_html( $toman( $base ) ); ?></span>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:32px;align-items:start;">
                <div style="display:flex;flex-direction:column;gap:18px;">
                  <div>
                    <label style="font-size:12px;font-weight:800;display:block;margin-bottom:8px;">انتخاب عیار طلا</label>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                      <?php foreach ( array( 18 => '۱۸ عیار (۷۵۰)', 21 => '۲۱ عیار (۸۷۵)', 24 => '۲۴ عیار (۹۹۵)' ) as $kv => $kl ) : ?>
                        <button type="button" class="arka-gc-karat-btn <?php echo 18 === $kv ? 'active' : ''; ?>" data-karat="<?php echo esc_attr( $kv ); ?>"
                                style="padding:10px;border:1px solid rgba(8,28,38,0.25);font-size:12px;font-weight:800;background:<?php echo 18 === $kv ? '#081C26' : 'rgba(255,255,255,0.6)'; ?>;color:<?php echo 18 === $kv ? '#F5EFE2' : '#081C26'; ?>;">
                          <?php echo esc_html( $kl ); ?>
                        </button>
                      <?php endforeach; ?>
                    </div>
                  </div>

                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:6px;">
                      <span>وزن تقریبی قطعه (گرم)</span>
                      <span class="arka-gc-weight-val tabular-nums" style="font-size:15px;">۸.۵ گرم</span>
                    </div>
                    <input type="range" class="arka-gc-weight" min="1" max="60" step="0.5" value="8.5" style="width:100%;accent-color:#081C26;">
                  </div>

                  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-size:11px;font-weight:800;">
                    <label>درصد اجرت (%)<input type="number" class="arka-gc-ajrat" value="14" min="1" max="35" style="width:100%;height:38px;padding:0 10px;border:1px solid rgba(8,28,38,0.25);background:rgba(255,255,255,0.75);margin-top:4px;"></label>
                    <label>سود قانونی (%)<input type="number" class="arka-gc-profit" value="7" min="1" max="15" style="width:100%;height:38px;padding:0 10px;border:1px solid rgba(8,28,38,0.25);background:rgba(255,255,255,0.75);margin-top:4px;"></label>
                    <label>مالیات ارزش افزوده<select class="arka-gc-tax-rate" style="width:100%;height:38px;padding:0 8px;border:1px solid rgba(8,28,38,0.25);background:rgba(255,255,255,0.75);margin-top:4px;"><option value="9">۹٪</option><option value="10" selected>۱۰٪</option></select></label>
                  </div>
                </div>

                <div style="background:#081C26;color:#F5EFE2;padding:24px;border:1px solid rgba(201,162,75,0.6);">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:1px solid rgba(255,255,255,0.14);padding-bottom:18px;margin-bottom:18px;">
                    <div>
                      <span class="arka-gc-karat-label font-mono-tech" style="font-size:10px;color:#C9A24B;display:block;">XRF VERIFIED · ۱۸K</span>
                      <div style="font-size:12px;opacity:0.75;margin-top:4px;">بهای کل برآوردی فاکتور</div>
                      <strong class="arka-gc-total tabular-nums" style="font-size:24px;font-weight:900;color:#E7CF8E;"><?php echo esc_html( $toman( $tot0 ) ); ?></strong>
                    </div>
                    <div class="arka-gc-donut" style="width:84px;height:84px;border-radius:999px;background:conic-gradient(#C9A24B 0% 80%, #2BA8A0 80% 91%, #8C5B32 91% 98%, #9E2A2B 98% 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                      <div style="width:52px;height:52px;border-radius:999px;background:#081C26;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;color:#E7CF8E;">فاکتور</div>
                    </div>
                  </div>
                  <div style="display:flex;flex-direction:column;gap:10px;font-size:12px;">
                    <div style="display:flex;justify-content:space-between;"><span style="color:#C9A24B;">● ارزش طلای خام</span><strong class="arka-gc-raw tabular-nums"><?php echo esc_html( $toman( $raw0 ) ); ?></strong></div>
                    <div style="display:flex;justify-content:space-between;"><span style="color:#2BA8A0;">● اجرت ساخت هنرمند</span><strong class="arka-gc-ajrat-amt tabular-nums"><?php echo esc_html( $toman( $aj0 ) ); ?></strong></div>
                    <div style="display:flex;justify-content:space-between;"><span style="color:#E7CF8E;">● سود رسمی صنفی</span><strong class="arka-gc-profit-amt tabular-nums"><?php echo esc_html( $toman( $pr0 ) ); ?></strong></div>
                    <div style="display:flex;justify-content:space-between;"><span style="color:#F87171;">● مالیات (فقط بر اجرت و سود)</span><strong class="arka-gc-tax tabular-nums"><?php echo esc_html( $toman( $tx0 ) ); ?></strong></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        <?php elseif ( 'gold_savings' === $type ) :
          $base = floatval( $s['gold_base_price'] ?: 6420000 );
        ?>
          <div class="arka-gold-savings-wrap" data-base18="<?php echo esc_attr( $base ); ?>" style="background:#3D0C16;border:1px solid rgba(201,162,75,0.6);padding:34px;color:#F5EFE2;">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:30px;align-items:center;">
              <div>
                <span style="font-size:12px;font-weight:800;color:#E7CF8E;display:block;margin-bottom:6px;"><?php echo esc_html( $s['kicker'] ?: 'طرح اندوخته تدریجی زر' ); ?></span>
                <h3 class="font-gold-display" style="font-size:32px;font-weight:700;margin:0 0 10px;"><?php echo esc_html( $s['title'] ); ?></h3>
                <p style="font-size:13px;opacity:0.85;line-height:1.85;margin:0 0 18px;"><?php echo esc_html( $s['subtitle'] ); ?></p>
                <label style="display:block;font-size:12px;margin-bottom:14px;">مبلغ پس‌انداز ماهانه: <strong class="arka-gs-monthly-val" style="color:#E7CF8E;">۱۲,۰۰۰,۰۰۰ تومان</strong>
                  <input type="range" class="arka-gs-monthly" min="2" max="50" step="1" value="12" style="width:100%;accent-color:#C9A24B;margin-top:6px;">
                </label>
                <label style="display:block;font-size:12px;">تعداد ماه‌های سرمایه‌گذاری: <strong class="arka-gs-months-val" style="color:#E7CF8E;">۱۰ ماه</strong>
                  <input type="range" class="arka-gs-months" min="3" max="24" step="1" value="10" style="width:100%;accent-color:#C9A24B;margin-top:6px;">
                </label>
              </div>
              <div style="background:rgba(5,17,24,0.88);border:1px solid rgba(201,162,75,0.45);padding:28px;display:flex;flex-direction:column;gap:14px;">
                <span style="font-size:12px;opacity:0.75;">مجموع آورده نقدی در پایان دوره</span>
                <strong class="arka-gs-total tabular-nums" style="font-size:22px;color:#F5EFE2;"><?php echo esc_html( $toman( 120000000 ) ); ?></strong>
                <div style="border-top:1px solid rgba(201,162,75,0.28);padding-top:14px;">
                  <span style="font-size:12px;opacity:0.75;display:block;">معادل طلای ۱۸ عیار تحویلی</span>
                  <strong class="arka-gs-grams tabular-nums" style="font-size:32px;color:#E7CF8E;"><?php echo esc_html( $fa( number_format( 120000000 / $base, 2 ) ) ); ?> گرم</strong>
                </div>
              </div>
            </div>
          </div>

        <?php elseif ( 'gold_consultation' === $type ) : ?>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;align-items:start;">
            <div style="display:flex;flex-direction:column;gap:14px;">
              <h3 class="font-gold-display" style="font-size:30px;font-weight:700;color:#E7CF8E;margin:0;"><?php echo esc_html( $s['kicker'] ?: 'تجربه خریداران' ); ?></h3>
              <?php foreach ( (array) $s['routines'] as $t ) : ?>
                <div style="padding:22px;background:#F5EFE2;color:#081C26;border:1px solid #C9A24B;">
                  <p style="font-size:14px;line-height:1.85;margin:0 0 12px;">«<?php echo esc_html( $t['step_items'] ); ?>»</p>
                  <div style="font-size:12px;font-weight:800;color:#3D0C16;padding-top:10px;border-top:1px solid rgba(8,28,38,0.16);">
                    <?php echo esc_html( $t['tab_label'] ); ?> · <?php echo esc_html( $t['meta_tag'] ); ?>
                  </div>
                </div>
              <?php endforeach; ?>
            </div>
            <div class="arka-gold-consult-box" data-wa="<?php echo esc_attr( $wa ); ?>" style="background:#06141B;border:1px solid rgba(201,162,75,0.45);padding:30px;color:#F5EFE2;">
              <h3 class="font-gold-display" style="font-size:30px;font-weight:700;color:#E7CF8E;margin:0 0 8px;"><?php echo esc_html( $s['title'] ); ?></h3>
              <p style="font-size:12px;opacity:0.75;margin:0 0 20px;"><?php echo esc_html( $s['subtitle'] ); ?></p>
              <form class="arka-gold-consult-form" style="display:flex;flex-direction:column;gap:14px;">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                  <input type="text" required class="arka-gc-cname" placeholder="نام و نام خانوادگی" style="height:44px;padding:0 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(201,162,75,0.38);color:#fff;font-size:13px;">
                  <input type="tel" required class="arka-gc-cphone" placeholder="شماره تماس (۰۹۱۲۳۴۵۶۷۸۹)" style="height:44px;padding:0 14px;background:rgba(255,255,255,0.05);border:1px solid rgba(201,162,75,0.38);color:#fff;font-size:13px;">
                </div>
                <select class="arka-gc-ctopic" style="height:44px;padding:0 14px;background:#081C26;border:1px solid rgba(201,162,75,0.38);color:#fff;font-size:13px;">
                  <option value="خرید سرویس عروس">خرید سرویس عروس</option>
                  <option value="سفارش ساخت و قلم‌زنی اختصاصی">سفارش ساخت و قلم‌زنی اختصاصی</option>
                  <option value="خرید شمش و طرح پس‌انداز طلا">خرید شمش و طرح پس‌انداز طلا</option>
                </select>
                <button type="submit" class="arka-btn" style="padding:14px;background:#C9A24B;color:#081C26;font-size:13px;">ثبت و دریافت وقت مشاوره</button>
              </form>
              <div class="arka-gc-cresult" style="display:none;padding:24px;background:rgba(255,255,255,0.06);border:1px solid rgba(201,162,75,0.35);text-align:center;">
                <p style="font-weight:800;margin:0 0 12px;">✓ درخواست مشاوره آماده ارسال به واتساپ است</p>
                <a href="#" target="_blank" rel="noopener" class="arka-gc-wa-btn arka-btn" style="padding:12px 22px;background:#C9A24B;color:#081C26;font-size:12px;">ادامه در واتساپ</a>
              </div>
            </div>
          </div>

        <?php elseif ( 'beauty_booking' === $type ) :
          $srvs = array_filter( array_map( 'trim', explode( ',', $s['booking_services_csv'] ) ) );
          $stys = array_filter( array_map( 'trim', explode( ',', $s['booking_stylists_csv'] ) ) );
        ?>
          <div class="arka-booking-wiz" data-wa="<?php echo esc_attr( $wa ); ?>" style="background:#FFFFFF;border-radius:28px;border:1px solid rgba(26,15,20,0.16);padding:28px;color:#1A0F14;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;">
              <h2 class="font-beauty-display" style="font-size:34px;margin:0;"><?php echo esc_html( $s['title'] ); ?></h2>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <?php foreach ( array( 1 => '۱. خدمت', 2 => '۲. متخصص', 3 => '۳. زمان', 4 => '۴. تایید' ) as $st => $lb ) : ?>
                  <button type="button" class="arka-book-step-btn" data-step="<?php echo esc_attr( $st ); ?>" style="padding:6px 12px;border-radius:999px;border:0;font-size:11px;font-weight:800;background:<?php echo 1 === $st ? '#E8546B' : '#F4EBDD'; ?>;color:<?php echo 1 === $st ? '#FFFFFF' : '#1A0F14'; ?>;">
                    <?php echo esc_html( $lb ); ?>
                  </button>
                <?php endforeach; ?>
              </div>
            </div>

            <div class="arka-book-panel" data-step="1" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
              <?php foreach ( $srvs as $sv ) : ?>
                <button type="button" class="arka-book-opt" data-field="service" data-val="<?php echo esc_attr( $sv ); ?>" data-next="2" style="padding:14px;border-radius:16px;border:1px solid rgba(26,15,20,0.16);background:#fff;text-align:right;font-weight:800;font-size:13px;">
                  <?php echo esc_html( $sv ); ?>
                </button>
              <?php endforeach; ?>
            </div>

            <div class="arka-book-panel" data-step="2" style="display:none;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;">
              <?php foreach ( $stys as $sy ) : ?>
                <button type="button" class="arka-book-opt" data-field="stylist" data-val="<?php echo esc_attr( $sy ); ?>" data-next="3" style="padding:14px;border-radius:16px;border:1px solid rgba(26,15,20,0.16);background:#fff;text-align:right;font-weight:800;font-size:13px;">
                  <?php echo esc_html( $sy ); ?>
                </button>
              <?php endforeach; ?>
            </div>

            <div class="arka-book-panel" data-step="3" style="display:none;">
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                <?php foreach ( array( 'شنبه ۱۶ فروردین', 'یک‌شنبه ۱۷ فروردین', 'دوشنبه ۱۸ فروردین', 'چهارشنبه ۲۰ فروردین' ) as $dy ) : ?>
                  <button type="button" class="arka-book-opt" data-field="date" data-val="<?php echo esc_attr( $dy ); ?>" style="padding:9px 14px;border-radius:12px;border:1px solid rgba(26,15,20,0.16);background:#fff;font-size:12px;font-weight:700;"><?php echo esc_html( $dy ); ?></button>
                <?php endforeach; ?>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <?php foreach ( array( '۱۱:۰۰', '۱۴:۳۰', '۱۶:۰۰', '۱۸:۰۰' ) as $tm ) : ?>
                  <button type="button" class="arka-book-opt" data-field="time" data-val="<?php echo esc_attr( $tm ); ?>" data-next="4" style="padding:9px 16px;border-radius:12px;border:1px solid rgba(26,15,20,0.16);background:#fff;font-size:12px;font-weight:800;"><?php echo esc_html( $tm ); ?></button>
                <?php endforeach; ?>
              </div>
            </div>

            <div class="arka-book-panel" data-step="4" style="display:none;">
              <form class="arka-booking-form" style="display:flex;flex-direction:column;gap:12px;">
                <div style="background:#F4EBDD;padding:12px 16px;border-radius:14px;font-size:12px;">
                  خدمت: <strong class="arka-book-summary-service">میکاپ و کانتور</strong> · متخصص: <strong class="arka-book-summary-stylist">تیم آتلیه</strong> · زمان: <strong class="arka-book-summary-date">شنبه</strong> ساعت <strong class="arka-book-summary-time">۱۱:۰۰</strong>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                  <input type="text" required class="arka-bk-name" placeholder="نام و نام خانوادگی" style="height:44px;padding:0 14px;border-radius:14px;border:1px solid rgba(26,15,20,0.2);">
                  <input type="tel" required class="arka-bk-phone" placeholder="شماره تماس (۰۹۱۲...)" style="height:44px;padding:0 14px;border-radius:14px;border:1px solid rgba(26,15,20,0.2);">
                </div>
                <button type="submit" class="arka-btn" style="padding:13px;border-radius:14px;background:#1A0F14;color:#F4EBDD;font-size:13px;">تایید و ساخت پیام رزرو در واتساپ</button>
              </form>
              <div class="arka-bk-result" style="display:none;margin-top:14px;padding:16px;border-radius:16px;background:#E8F5E9;border:1px solid #8A9A6B;text-align:center;">
                <p style="font-weight:800;margin:0 0 10px;font-size:13px;">✓ پیش‌فاکتور رزرو شما آماده ارسال است</p>
                <a href="#" target="_blank" rel="noopener" class="arka-bk-wa-link arka-btn" style="padding:10px 22px;border-radius:999px;background:#E8546B;color:#fff;font-size:12px;">ارسال تایید در واتساپ</a>
              </div>
            </div>
          </div>

        <?php elseif ( 'pharmacy_rx' === $type ) : ?>
          <div id="pharmacy-rx" style="background:#FFFFFF;border-radius:16px;border:1px solid rgba(10,53,44,0.16);padding:26px;">
            <h2 style="font-size:20px;font-weight:900;margin:0 0 6px;color:#0A352C;"><?php echo esc_html( $s['title'] ); ?></h2>
            <p style="font-size:13px;opacity:0.75;margin:0 0 18px;"><?php echo esc_html( $s['subtitle'] ); ?></p>
            <form class="arka-rx-form" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px;">
              <input type="text" required placeholder="کد ملی بیمار (۱۰ رقمی)" style="height:44px;padding:0 14px;border-radius:10px;border:1px solid rgba(10,53,44,0.22);">
              <input type="text" required placeholder="کد رهگیری نسخه تامین اجتماعی / سلامت" style="height:44px;padding:0 14px;border-radius:10px;border:1px solid rgba(10,53,44,0.22);">
              <input type="tel" required placeholder="شماره همراه جهت تماس داروساز" style="height:44px;padding:0 14px;border-radius:10px;border:1px solid rgba(10,53,44,0.22);">
              <button type="submit" class="arka-btn" style="height:44px;border-radius:10px;background:#0F6E5B;color:#fff;font-size:13px;">ثبت نسخه و آزادسازی اقلام نسخه‌ای</button>
              <div class="arka-rx-msg" style="display:none;grid-column:1/-1;padding:12px 16px;border-radius:10px;background:#E6F3EF;color:#0A352C;font-size:12px;font-weight:800;">
                ✓ کد رهگیری نسخه ثبت و تایید اولیه شد. اکنون می‌توانید داروهای نسخه‌ای کاتالوگ را به سبد اضافه کنید.
              </div>
            </form>
          </div>

        <?php elseif ( 'pharmacy_miniapps' === $type ) : ?>
          <div class="arka-miniapps-wrap" style="background:#FFFFFF;border-radius:18px;border:1px solid rgba(10,53,44,0.16);overflow:hidden;">
            <div style="background:#E6F3EF;border-bottom:1px solid rgba(10,53,44,0.14);padding:16px 22px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
              <div>
                <h3 style="font-size:17px;font-weight:900;margin:0;color:#0A352C;"><?php echo esc_html( $s['title'] ); ?></h3>
                <p style="font-size:12px;opacity:0.75;margin:3px 0 0;"><?php echo esc_html( $s['subtitle'] ); ?></p>
              </div>
              <div style="display:flex;gap:4px;background:#fff;border:1px solid rgba(10,53,44,0.14);padding:4px;border-radius:10px;">
                <button type="button" class="arka-miniapp-tab" data-tab="meds" style="padding:7px 14px;border-radius:7px;border:0;font-size:12px;font-weight:800;background:#0A352C;color:#fff;">🕒 یادآور دارو</button>
                <button type="button" class="arka-miniapp-tab" data-tab="bmi" style="padding:7px 14px;border-radius:7px;border:0;font-size:12px;font-weight:800;background:transparent;color:#0A352C;">⚖ شاخص BMI</button>
                <button type="button" class="arka-miniapp-tab" data-tab="int" style="padding:7px 14px;border-radius:7px;border:0;font-size:12px;font-weight:800;background:transparent;color:#0A352C;">ℹ راهنمای تداخل</button>
              </div>
            </div>

            <div class="arka-miniapp-panel" data-tab="meds" style="padding:22px;">
              <form class="arka-add-med-form" style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
                <input type="text" class="arka-med-input" placeholder="نام مکمل یا دارو را اضافه کنید..." style="flex:1;min-width:220px;height:40px;padding:0 12px;border-radius:8px;border:1px solid rgba(10,53,44,0.2);">
                <select class="arka-med-period" style="height:40px;padding:0 12px;border-radius:8px;border:1px solid rgba(10,53,44,0.2);">
                  <option value="صبح · ۰۸:۳۰">صبح</option><option value="ظهر · ۱۳:۳۰">ظهر</option><option value="شب · ۲۱:۰۰">شب</option>
                </select>
                <button type="submit" class="arka-btn" style="height:40px;padding:0 16px;border-radius:8px;background:#0F6E5B;color:#fff;font-size:12px;">+ افزودن یادآور</button>
              </form>
              <div class="arka-med-list" style="border:1px solid rgba(10,53,44,0.12);border-radius:12px;overflow:hidden;">
                <button type="button" class="arka-med-row taken" style="width:100%;padding:14px;display:flex;justify-content:space-between;align-items:center;border:0;border-bottom:1px solid rgba(10,53,44,0.1);background:rgba(230,243,239,0.75);text-align:right;">
                  <div><div class="arka-med-title" style="font-weight:700;font-size:13px;text-decoration:line-through;opacity:0.65;">ویتامین D3 ۱۰۰۰ واحد</div><div style="font-size:11px;opacity:0.65;">صبح · ۰۹:۰۰ (همراه صبحانه)</div></div>
                  <span class="arka-med-check" style="font-size:16px;font-weight:900;color:#0F6E5B;">✓</span>
                </button>
                <button type="button" class="arka-med-row" style="width:100%;padding:14px;display:flex;justify-content:space-between;align-items:center;border:0;border-bottom:1px solid rgba(10,53,44,0.1);background:#fff;text-align:right;">
                  <div><div class="arka-med-title" style="font-weight:700;font-size:13px;">امگا ۳ بدون بوی ماهی</div><div style="font-size:11px;opacity:0.65;">ظهر · ۱۴:۰۰ (بعد از ناهار)</div></div>
                  <span class="arka-med-check" style="font-size:16px;font-weight:900;color:#cbd5e1;">○</span>
                </button>
                <button type="button" class="arka-med-row" style="width:100%;padding:14px;display:flex;justify-content:space-between;align-items:center;border:0;background:#fff;text-align:right;">
                  <div><div class="arka-med-title" style="font-weight:700;font-size:13px;">منیزیم گلیسینات ۴۰۰</div><div style="font-size:11px;opacity:0.65;">شب · ۲۲:۳۰ (پیش از خواب)</div></div>
                  <span class="arka-med-check" style="font-size:16px;font-weight:900;color:#cbd5e1;">○</span>
                </button>
              </div>
            </div>

            <div class="arka-miniapp-panel" data-tab="bmi" style="display:none;padding:22px;">
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;align-items:center;">
                <div style="display:flex;flex-direction:column;gap:14px;">
                  <label style="font-size:12px;font-weight:800;">قد: <span class="arka-bmi-h-val" style="color:#0F6E5B;">۱۷۰ سانتی‌متر</span>
                    <input type="range" class="arka-bmi-input arka-bmi-h" min="140" max="205" value="170" style="width:100%;accent-color:#0F6E5B;margin-top:6px;">
                  </label>
                  <label style="font-size:12px;font-weight:800;">وزن: <span class="arka-bmi-w-val" style="color:#0F6E5B;">۶۶ کیلوگرم</span>
                    <input type="range" class="arka-bmi-input arka-bmi-w" min="40" max="140" value="66" style="width:100%;accent-color:#0F6E5B;margin-top:6px;">
                  </label>
                </div>
                <div style="background:#F7FAF9;padding:20px;border-radius:14px;border:1px solid rgba(10,53,44,0.12);">
                  <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;">
                    <span style="font-size:12px;opacity:0.75;">شاخص توده بدنی شما</span>
                    <strong class="arka-bmi-score tabular-nums" style="font-size:28px;color:#0F6E5B;">۲۲.۸</strong>
                  </div>
                  <div style="height:10px;border-radius:999px;background:#e2e8f0;overflow:hidden;">
                    <div class="arka-bmi-bar" style="width:37%;height:100%;background:#0F6E5B;transition:width 0.25s;"></div>
                  </div>
                  <div class="arka-bmi-label" style="font-size:12px;font-weight:800;color:#0F6E5B;margin-top:10px;">محدوده نرمال وزنی</div>
                </div>
              </div>
            </div>

            <div class="arka-miniapp-panel" data-tab="int" style="display:none;padding:22px;">
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
                <?php foreach ( array(
                  array( 'آهن + کلسیم', 'فاصله زمانی ۲ ساعت توصیه می‌شود', 'مصرف هم‌زمان املاح کلسیم می‌تواند جذب آهن خوراکی را تا ۴۰ درصد کاهش دهد.' ),
                  array( 'ویتامین D + وعده چرب', 'جذب بالاتر با غذای اصلی', 'ویتامین D محلول در چربی است و همراه ناهار جذب بسیار بهتری دارد.' ),
                  array( 'زینک + مس', 'مصرف طولانی زینک نیازمند تعادل', 'مصرف مداوم و بیش‌ازحد مکمل روی بدون مشورت داروساز می‌تواند سطح مس بدن را کاهش دهد.' ),
                ) as $ii => $inf ) : ?>
                  <button type="button" class="arka-int-btn" data-level="<?php echo esc_attr( $inf[1] ); ?>" data-note="<?php echo esc_attr( $inf[2] ); ?>"
                          style="padding:8px 14px;border-radius:8px;border:1px solid rgba(10,53,44,0.2);font-size:12px;font-weight:800;background:<?php echo 0 === $ii ? '#0F6E5B' : '#fff'; ?>;color:<?php echo 0 === $ii ? '#fff' : '#0A352C'; ?>;">
                    <?php echo esc_html( $inf[0] ); ?>
                  </button>
                <?php endforeach; ?>
              </div>
              <div style="padding:18px;border-radius:12px;background:#FFFBEB;border:1px solid #FDE68A;color:#78350F;">
                <strong class="arka-int-level" style="display:block;font-size:13px;margin-bottom:6px;">فاصله زمانی ۲ ساعت توصیه می‌شود</strong>
                <p class="arka-int-note" style="margin:0;font-size:12px;line-height:1.8;">مصرف هم‌زمان املاح کلسیم می‌تواند جذب آهن خوراکی را تا ۴۰ درصد کاهش دهد.</p>
              </div>
            </div>
          </div>

        <?php elseif ( 'cafe_brew_lab' === $type ) : ?>
          <div class="arka-brew-lab" data-maxsec="170" style="background:#FFFFFF;border:1px solid rgba(62,39,30,0.22);padding:32px;color:#3E271E;">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:32px;align-items:start;">
              <div>
                <span style="font-size:12px;font-weight:800;color:#243A2E;display:block;"><?php echo esc_html( $s['kicker'] ?: 'آزمایشگاه فرمول دم‌آوری کافه آرکا' ); ?></span>
                <h2 class="font-classic-display" style="font-size:32px;font-weight:700;margin:4px 0 8px;"><?php echo esc_html( $s['title'] ); ?></h2>
                <p style="font-size:13px;opacity:0.8;margin:0 0 18px;"><?php echo esc_html( $s['subtitle'] ); ?></p>

                <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:16px;">
                  <?php foreach ( array(
                    array( 'v60', 'دم‌آوری دستی V60', 93, 170, 'متوسط رو به ریز (نمک خوراکی)' ),
                    array( 'chemex', 'کمکس گروهی', 94, 240, 'متوسط رو به درشت' ),
                    array( 'french', 'فرنچ‌پرس کلاسیک', 95, 240, 'درشت (شکر قهوه‌ای)' ),
                    array( 'espresso', 'اسپرسو دبل مدرن', 92, 28, 'بسیار ریز' ),
                  ) as $mi => $m ) : ?>
                    <button type="button" class="arka-brew-method <?php echo 0 === $mi ? 'active' : ''; ?>"
                            data-id="<?php echo esc_attr( $m[0] ); ?>" data-temp="<?php echo esc_attr( $m[2] ); ?>" data-sec="<?php echo esc_attr( $m[3] ); ?>" data-grind="<?php echo esc_attr( $m[4] ); ?>"
                            style="padding:10px;border:1px solid rgba(62,39,30,0.24);font-size:12px;font-weight:800;text-align:right;background:<?php echo 0 === $mi ? '#243A2E' : '#FAF7F2'; ?>;color:<?php echo 0 === $mi ? '#FAF7F2' : '#3E271E'; ?>;">
                      <?php echo esc_html( $m[1] ); ?>
                    </button>
                  <?php endforeach; ?>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                  <div>
                    <div style="font-size:11px;font-weight:800;margin-bottom:6px;">تعداد فنجان</div>
                    <div style="display:flex;gap:6px;">
                      <?php foreach ( array( 1, 2, 3, 4 ) as $ci => $cv ) : ?>
                        <button type="button" class="arka-brew-cups <?php echo 1 === $ci ? 'active' : ''; ?>" data-cups="<?php echo esc_attr( $cv ); ?>"
                                style="flex:1;padding:8px;border:1px solid rgba(62,39,30,0.22);font-size:12px;font-weight:800;background:<?php echo 1 === $ci ? '#3E271E' : '#FAF7F2'; ?>;color:<?php echo 1 === $ci ? '#FAF7F2' : '#3E271E'; ?>;">
                          <?php echo esc_html( $fa( $cv ) ); ?>
                        </button>
                      <?php endforeach; ?>
                    </div>
                  </div>
                  <div>
                    <div style="font-size:11px;font-weight:800;margin-bottom:6px;">شدت عصاره‌گیری</div>
                    <div style="display:flex;gap:6px;">
                      <?php foreach ( array( 'light' => 'ملایم', 'balanced' => 'متعادل', 'bold' => 'غلیظ' ) as $sk => $sl ) : ?>
                        <button type="button" class="arka-brew-str <?php echo 'balanced' === $sk ? 'active' : ''; ?>" data-str="<?php echo esc_attr( $sk ); ?>"
                                style="flex:1;padding:8px;border:1px solid rgba(62,39,30,0.22);font-size:12px;font-weight:800;background:<?php echo 'balanced' === $sk ? '#3E271E' : '#FAF7F2'; ?>;color:<?php echo 'balanced' === $sk ? '#FAF7F2' : '#3E271E'; ?>;">
                          <?php echo esc_html( $sl ); ?>
                        </button>
                      <?php endforeach; ?>
                    </div>
                  </div>
                </div>
              </div>

              <div style="background:#FAF7F2;border:1px solid rgba(62,39,30,0.2);padding:24px;display:flex;flex-direction:column;gap:18px;">
                <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid rgba(62,39,30,0.16);padding-bottom:10px;font-size:12px;font-weight:800;">
                  <span style="color:#243A2E;">نسخه برگه دم‌آوری</span>
                  <span class="arka-brew-ratio-label">نسبت قهوه به آب: ۱ به ۱۵</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;">
                  <div style="background:#fff;border:1px solid rgba(62,39,30,0.14);padding:12px;"><strong class="arka-brew-grams tabular-nums" style="display:block;font-size:22px;color:#243A2E;">۳۰g</strong><span style="font-size:11px;opacity:0.7;">قهوه تازه</span></div>
                  <div style="background:#fff;border:1px solid rgba(62,39,30,0.14);padding:12px;"><strong class="arka-brew-water tabular-nums" style="display:block;font-size:22px;color:#243A2E;">۴۵۰ml</strong><span style="font-size:11px;opacity:0.7;">آب معدنی</span></div>
                  <div style="background:#fff;border:1px solid rgba(62,39,30,0.14);padding:12px;"><strong class="arka-brew-temp tabular-nums" style="display:block;font-size:22px;color:#243A2E;">۹۳°C</strong><span style="font-size:11px;opacity:0.7;">دمای آب</span></div>
                </div>
                <div style="font-size:12px;display:flex;flex-direction:column;gap:7px;">
                  <div style="display:flex;justify-content:space-between;"><span style="opacity:0.7;">۱. شکوفایی (Bloom):</span><strong class="arka-brew-step1">۶۰ میلی‌لیتر در ۴۰ ثانیه نخست</strong></div>
                  <div style="display:flex;justify-content:space-between;"><span style="opacity:0.7;">۲. ریزش اصلی:</span><strong class="arka-brew-step2">تا ۴۵۰ میلی‌لیتر با دمای ۹۳ درجه</strong></div>
                  <div style="display:flex;justify-content:space-between;"><span style="opacity:0.7;">۳. زمان پیشنهادی:</span><strong class="arka-brew-step3">۱۷۰ ثانیه</strong></div>
                </div>
                <div style="border-top:1px solid rgba(62,39,30,0.16);padding-top:12px;display:flex;justify-content:space-between;align-items:center;">
                  <div><span style="font-size:11px;opacity:0.7;display:block;">تایمر باریستا</span><strong class="arka-brew-clock font-mono-tech tabular-nums" style="font-size:22px;">۰۰:۰۰</strong></div>
                  <div style="display:flex;gap:8px;">
                    <button type="button" class="arka-brew-timer-toggle arka-btn" style="padding:8px 18px;background:#243A2E;color:#FAF7F2;font-size:12px;">شروع</button>
                    <button type="button" class="arka-brew-timer-reset arka-btn" style="padding:8px 12px;background:#fff;border:1px solid rgba(62,39,30,0.22);font-size:12px;">↺</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        <?php elseif ( 'digital_installments' === $type ) :
          $p0 = floatval( $s['digital_default_price'] ?: 68500000 );
        ?>
          <div class="arka-dig-calc-wrap" style="background:<?php echo esc_attr( $s['box_bg'] ); ?>;border:1px solid #e2e8f0;border-radius:18px;padding:28px;">
            <h2 style="font-size:19px;font-weight:900;margin:0 0 6px;"><?php echo esc_html( $s['title'] ); ?></h2>
            <p style="font-size:13px;opacity:0.75;margin:0 0 20px;"><?php echo esc_html( $s['subtitle'] ); ?></p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;align-items:center;">
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font-size:12px;">
                <label>مبلغ کالا (تومان)<input type="number" class="arka-dc-price" value="<?php echo esc_attr( $p0 ); ?>" style="width:100%;height:40px;padding:0 10px;border:1px solid #cbd5e1;border-radius:10px;margin-top:6px;"></label>
                <label>پیش‌پرداخت (%)<input type="number" class="arka-dc-down" value="35" min="10" max="80" style="width:100%;height:40px;padding:0 10px;border:1px solid #cbd5e1;border-radius:10px;margin-top:6px;"></label>
                <label>تعداد اقساط<select class="arka-dc-months" style="width:100%;height:40px;padding:0 10px;border:1px solid #cbd5e1;border-radius:10px;margin-top:6px;"><option value="6">۶ ماهه</option><option value="12" selected>۱۲ ماهه</option><option value="18">۱۸ ماهه</option></select></label>
              </div>
              <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:18px;border-radius:14px;display:flex;justify-content:space-around;text-align:center;">
                <div><div style="font-size:11px;opacity:0.65;">مبلغ پیش‌پرداخت</div><strong class="arka-dc-down-amt tabular-nums" style="font-size:16px;"><?php echo esc_html( $toman( $p0 * 0.35 ) ); ?></strong></div>
                <div><div style="font-size:11px;opacity:0.65;">قسط ماهانه تخمینی</div><strong class="arka-dc-monthly tabular-nums" style="font-size:16px;color:<?php echo esc_attr( $s['accent_color'] ); ?>;"><?php echo esc_html( $toman( ( $p0 * 0.65 * 1.17 ) / 12 ) ); ?></strong></div>
              </div>
            </div>
          </div>

        <?php else : ?>
          <!-- Cosmetics Routine Builder -->
          <div class="arka-routine-wrap" data-accent="<?php echo esc_attr( $s['accent_color'] ); ?>" style="background:<?php echo esc_attr( $s['box_bg'] ); ?>;border:1px solid #e4e4e7;border-radius:18px;padding:28px;">
            <h2 style="font-size:20px;font-weight:900;margin:0 0 6px;"><?php echo esc_html( $s['title'] ); ?></h2>
            <p style="font-size:13px;opacity:0.75;margin:0 0 18px;"><?php echo esc_html( $s['subtitle'] ); ?></p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
              <?php foreach ( (array) $s['routines'] as $i => $rt ) : ?>
                <button type="button" class="arka-routine-tab arka-btn <?php echo 0 === $i ? 'active' : ''; ?>" data-idx="<?php echo esc_attr( $i ); ?>"
                        style="padding:9px 16px;border-radius:10px;font-size:12px;border:1px solid <?php echo esc_attr( $s['accent_color'] ); ?>;background:<?php echo 0 === $i ? esc_attr( $s['accent_color'] ) : 'transparent'; ?>;color:<?php echo 0 === $i ? '#FFFFFF' : esc_attr( $s['box_text'] ); ?>;">
                  <?php echo esc_html( $rt['tab_label'] ); ?>
                </button>
              <?php endforeach; ?>
            </div>
            <?php foreach ( (array) $s['routines'] as $i => $rt ) : ?>
              <div class="arka-routine-panel" data-idx="<?php echo esc_attr( $i ); ?>" style="display:<?php echo 0 === $i ? 'block' : 'none'; ?>;padding:20px;border-radius:14px;background:#F8F7F8;border:1px solid #e4e4e7;">
                <div style="white-space:pre-line;line-height:2.1;font-size:13px;font-weight:700;margin-bottom:14px;"><?php echo esc_html( $rt['step_items'] ); ?></div>
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding-top:12px;border-top:1px solid rgba(0,0,0,0.08);">
                  <strong class="tabular-nums" style="color:<?php echo esc_attr( $s['accent_color'] ); ?>;">قیمت ست ۳ مرحله‌ای: <?php echo esc_html( $toman( $rt['bundle_price'] ) ); ?></strong>
                  <button type="button" class="arka-btn arka-add-cart-btn" style="padding:10px 20px;border-radius:10px;background:<?php echo esc_attr( $s['accent_color'] ); ?>;color:#FFFFFF;font-size:12px;">افزودن کل روتین به سبد</button>
                </div>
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
    var type = settings.tool_type || 'cosmetics_routine';
    view.addInlineEditingAttributes( 'kicker', 'none' );
    view.addInlineEditingAttributes( 'title', 'none' );
    view.addInlineEditingAttributes( 'subtitle', 'none' );
    #>
    <section class="arka-w" style="padding:28px 0;background:{{ settings.section_bg }};color:{{ settings.box_text }};">
      <div class="arka-container">
        <# if ( 'gold_calculator' === type ) { #>
          <div style="background:#F5EFE2;color:#081C26;padding:34px;border:2px solid #C9A24B;">
            <span {{{ view.getRenderAttributeString( 'kicker' ) }}} style="font-size:12px;font-weight:800;color:#3D0C16;display:block;">{{{ settings.kicker || 'حسابرسی شفاف نرخ طلا و اجرت' }}}</span>
            <h2 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-gold-display" style="font-size:34px;font-weight:700;margin:4px 0 12px;">{{{ settings.title }}}</h2>
            <p {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="font-size:13px;opacity:0.8;margin:0 0 18px;">{{{ settings.subtitle }}}</p>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;">
              <div style="padding:18px;border:1px solid rgba(8,28,38,0.2);background:rgba(255,255,255,0.6);">کنترل‌های عیار ۱۸/۲۱/۲۴، وزن، اجرت و سود</div>
              <div style="background:#081C26;color:#F5EFE2;padding:22px;border:1px solid rgba(201,162,75,0.6);">پیشنمایش محاسبه‌گر شفاف فاکتور اتحادیه</div>
            </div>
          </div>
        <# } else if ( 'gold_savings' === type ) { #>
          <div style="background:#3D0C16;border:1px solid rgba(201,162,75,0.6);padding:34px;color:#F5EFE2;">
            <span {{{ view.getRenderAttributeString( 'kicker' ) }}} style="font-size:12px;font-weight:800;color:#E7CF8E;display:block;margin-bottom:6px;">{{{ settings.kicker || 'طرح اندوخته تدریجی زر' }}}</span>
            <h3 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-gold-display" style="font-size:32px;font-weight:700;margin:0 0 10px;">{{{ settings.title }}}</h3>
            <p {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="font-size:13px;opacity:0.85;margin:0;">{{{ settings.subtitle }}}</p>
          </div>
        <# } else if ( 'gold_consultation' === type ) { #>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:28px;">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <h3 {{{ view.getRenderAttributeString( 'kicker' ) }}} class="font-gold-display" style="font-size:30px;color:#E7CF8E;margin:0;">{{{ settings.kicker || 'تجربه خریداران' }}}</h3>
              <# _.each( settings.routines || [], function(t) { #>
                <div style="padding:20px;background:#F5EFE2;color:#081C26;border:1px solid #C9A24B;">«{{ t.step_items }}» — <strong>{{ t.tab_label }}</strong></div>
              <# }); #>
            </div>
            <div style="background:#06141B;border:1px solid rgba(201,162,75,0.45);padding:30px;color:#F5EFE2;">
              <h3 {{{ view.getRenderAttributeString( 'title' ) }}} class="font-gold-display" style="font-size:30px;color:#E7CF8E;margin:0 0 8px;">{{{ settings.title }}}</h3>
              <p {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="font-size:12px;opacity:0.75;margin:0;">{{{ settings.subtitle }}}</p>
            </div>
          </div>
        <# } else { #>
          <div style="background:{{ settings.box_bg || '#FFFFFF' }};border:1px solid rgba(0,0,0,0.14);border-radius:18px;padding:28px;">
            <# if ( settings.kicker ) { #><span {{{ view.getRenderAttributeString( 'kicker' ) }}} style="font-size:11px;font-weight:800;color:{{ settings.accent_color }};display:block;margin-bottom:4px;">{{{ settings.kicker }}}</span><# } #>
            <h2 {{{ view.getRenderAttributeString( 'title' ) }}} style="font-size:22px;font-weight:900;margin:0 0 6px;">{{{ settings.title }}}</h2>
            <p {{{ view.getRenderAttributeString( 'subtitle' ) }}} style="font-size:13px;opacity:0.75;margin:0;">{{{ settings.subtitle }}}</p>
          </div>
        <# } #>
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
  public function get_title() { return 'نوار مزایا، مجله دیجیتال و منوی خط‌نقطه‌ای کافه آرکا'; }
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
    $this->start_controls_section( 'sec_cfg', array( 'label' => 'نوع نمایش و سربرگ' ) );
    $this->add_control( 'section_id', array( 'label' => 'شناسه HTML', 'type' => Controls_Manager::TEXT, 'default' => 'editorial' ) );
    $this->add_control( 'section_kicker', array( 'label' => 'روتیتر (اختیاری)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'section_title', array( 'label' => 'عنوان بخش', 'type' => Controls_Manager::TEXT, 'default' => 'مزایا و خدمات آرکا' ) );
    $this->add_control( 'view_all_text', array( 'label' => 'متن سمت چپ تیتر (مجله)', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $this->add_control( 'list_style', array(
      'label' => 'قالب نمایش لیست', 'type' => Controls_Manager::SELECT, 'default' => 'trust-strip',
      'options' => array(
        'trust-strip'      => 'نوار مزایا و اعتماد (۴ یا ۵ ستونه)',
        'cafe-dotted-menu' => 'منوی ۲ ستونه خط‌نقطه‌ای کافه با سرستون',
        'digital-magazine' => 'کارت‌های مجله تخصصی دیجیتال (۴ ستونه)',
      ),
    ) );
    $this->add_control( 'columns', array( 'label' => 'تعداد ستون کارت‌های اعتماد/مجله', 'type' => Controls_Manager::NUMBER, 'default' => 4, 'min' => 2, 'max' => 5 ) );

    $rep = new Repeater();
    $rep->add_control( 'group_title', array( 'label' => 'نام گروه منو (ویژه منوی ۲ ستونه کافه)', 'type' => Controls_Manager::TEXT, 'default' => 'بارِ دم‌آوری تخصصی و اسپرسو' ) );
    $rep->add_control( 'title', array( 'label' => 'عنوان اصلی / نام ردیف', 'type' => Controls_Manager::TEXT, 'default' => 'ضمانت اصالت ۱۰۰٪ کالا' ) );
    $rep->add_control( 'subtitle', array( 'label' => 'توضیح کوتاه / یادداشت', 'type' => Controls_Manager::TEXT, 'default' => 'با هولوگرام رسمی و لیبل اصالت' ) );
    $rep->add_control( 'metric', array( 'label' => 'قیمت / زمان مطالعه / برچسب', 'type' => Controls_Manager::TEXT, 'default' => '' ) );
    $rep->add_control( 'col2', array( 'label' => 'تگ آبی مقاله / آیکون اموجی', 'type' => Controls_Manager::TEXT, 'default' => '✓' ) );
    $rep->add_control( 'col3', array( 'label' => 'تاریخ انتشار مقاله', 'type' => Controls_Manager::TEXT, 'default' => '۱۱ آذر ۱۴۰۵' ) );
    $rep->add_control( 'image', array( 'label' => 'تصویر (ویژه مجله)', 'type' => Controls_Manager::MEDIA, 'default' => array( 'url' => 'digital_light_laptop_1796301877367.jpg' ) ) );
    $rep->add_control( 'link_url', array( 'label' => 'لینک (اختیاری)', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );

    $this->add_control( 'items', array(
      'label' => 'آیتم‌ها و ردیف‌ها', 'type' => Controls_Manager::REPEATER, 'fields' => $rep->get_controls(),
      'default' => array(
        array( 'title' => 'امنیت کامل', 'subtitle' => 'دارای درگاه ایمن و مطمئن', 'col2' => '🛡' ),
        array( 'title' => 'بهترین قیمت', 'subtitle' => 'مطمئن باش کف قیمت بازار', 'col2' => '✓' ),
        array( 'title' => 'پشتیبانی خوب', 'subtitle' => 'همیشه آماده پاسخگویی', 'col2' => '🎧' ),
        array( 'title' => 'ارسال سریع', 'subtitle' => 'بسته‌بندی ایمن و فوری', 'col2' => '🚚' ),
      ),
      'title_field' => '{{{ title }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌ها', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'section_bg', array( 'label' => 'رنگ پس‌زمینه بخش', 'type' => Controls_Manager::COLOR, 'default' => 'transparent' ) );
    $this->add_control( 'bg_color', array( 'label' => 'رنگ پس‌زمینه کارت', 'type' => Controls_Manager::COLOR, 'default' => '#FFFFFF' ) );
    $this->add_control( 'text_color', array( 'label' => 'رنگ متن', 'type' => Controls_Manager::COLOR, 'default' => '#171416' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ تاکید / آیکون', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $style = $s['list_style'] ?: 'trust-strip';
    $cols = max( 2, min( 5, intval( $s['columns'] ?: 4 ) ) );
    $this->add_inline_editing_attributes( 'section_kicker', 'none' );
    $this->add_inline_editing_attributes( 'section_title', 'none' );
    $this->add_inline_editing_attributes( 'view_all_text', 'none' );
    ?>
    <section id="<?php echo esc_attr( $s['section_id'] ); ?>" class="arka-w" style="padding:26px 0;background:<?php echo esc_attr( $s['section_bg'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;">
      <div class="arka-container">

        <?php if ( 'cafe-dotted-menu' === $style ) :
          $groups = array();
          foreach ( (array) $s['items'] as $it ) {
            $g = ! empty( $it['group_title'] ) ? $it['group_title'] : 'منوی کافه';
            $groups[ $g ][] = $it;
          }
        ?>
          <div style="text-align:center;max-width:520px;margin:0 auto 32px;border-bottom:1px solid rgba(62,39,30,0.25);padding-bottom:18px;">
            <?php if ( ! empty( $s['section_kicker'] ) ) : ?><div <?php echo $this->get_render_attribute_string( 'section_kicker' ); ?> style="font-size:12px;font-weight:800;color:#243A2E;"><?php echo esc_html( $s['section_kicker'] ); ?></div><?php endif; ?>
            <h2 <?php echo $this->get_render_attribute_string( 'section_title' ); ?> class="font-classic-display" style="font-size:38px;font-weight:700;margin:4px 0 0;color:#3E271E;"><?php echo esc_html( $s['section_title'] ); ?></h2>
          </div>

          <div class="arka-menu-2col">
            <?php foreach ( $groups as $g_name => $g_items ) : ?>
              <div>
                <h3 style="font-size:16px;font-weight:800;color:#243A2E;border-bottom:2px solid #243A2E;padding-bottom:8px;margin:0 0 18px;"><?php echo esc_html( $g_name ); ?></h3>
                <div style="display:flex;flex-direction:column;gap:18px;">
                  <?php foreach ( $g_items as $it ) : ?>
                    <div>
                      <div class="arka-menu-row">
                        <strong style="font-size:14px;color:#3E271E;"><?php echo esc_html( $it['title'] ); ?></strong>
                        <span class="arka-menu-leader"></span>
                        <strong class="tabular-nums" style="font-size:14px;color:#243A2E;"><?php echo esc_html( $it['metric'] ); ?></strong>
                      </div>
                      <?php if ( ! empty( $it['subtitle'] ) ) : ?>
                        <p style="font-size:12px;opacity:0.68;margin:4px 0 0;"><?php echo esc_html( $it['subtitle'] ); ?></p>
                      <?php endif; ?>
                    </div>
                  <?php endforeach; ?>
                </div>
              </div>
            <?php endforeach; ?>
          </div>

        <?php elseif ( 'digital-magazine' === $style ) : ?>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
            <h2 style="font-size:17px;font-weight:900;margin:0;color:#0C1F4A;"><?php echo esc_html( $s['section_title'] ); ?></h2>
            <?php if ( ! empty( $s['view_all_text'] ) ) : ?><span style="font-size:12px;font-weight:800;color:#1653E0;"><?php echo esc_html( $s['view_all_text'] ); ?></span><?php endif; ?>
          </div>
          <div class="arka-prod-grid" style="--arka-cols:<?php echo esc_attr( $cols ); ?>;">
            <?php foreach ( (array) $s['items'] as $it ) : ?>
              <a href="<?php echo esc_url( $it['link_url']['url'] ?? '#' ); ?>" style="background:<?php echo esc_attr( $s['bg_color'] ); ?>;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;">
                <div style="aspect-ratio:16/10;overflow:hidden;background:#f1f5f9;">
                  <img src="<?php echo esc_url( $this->resolve_img( $it['image'] ) ); ?>" alt="<?php echo esc_attr( $it['title'] ); ?>" style="width:100%;height:100%;object-fit:cover;display:block;">
                </div>
                <div style="padding:16px;display:flex;flex-direction:column;gap:8px;">
                  <?php if ( ! empty( $it['col2'] ) ) : ?>
                    <span style="display:inline-block;width:fit-content;padding:3px 8px;border-radius:6px;background:#EFF6FF;color:#1653E0;font-size:10px;font-weight:800;"><?php echo esc_html( $it['col2'] ); ?></span>
                  <?php endif; ?>
                  <h3 style="font-size:12.5px;font-weight:800;margin:0;line-height:1.7;color:#0f172a;"><?php echo esc_html( $it['title'] ); ?></h3>
                  <div style="padding-top:8px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;font-size:10px;color:#94a3b8;">
                    <span><?php echo esc_html( $it['metric'] ); ?></span>
                    <span><?php echo esc_html( $it['col3'] ); ?></span>
                  </div>
                </div>
              </a>
            <?php endforeach; ?>
          </div>

        <?php else : ?>
          <div class="arka-prod-grid" style="--arka-cols:<?php echo esc_attr( $cols ); ?>;border-top:1px solid #e4e4e7;padding-top:22px;">
            <?php foreach ( (array) $s['items'] as $it ) : ?>
              <div style="background:<?php echo esc_attr( $s['bg_color'] ); ?>;color:<?php echo esc_attr( $s['text_color'] ); ?>;border:1px solid #e4e4e7;border-radius:14px;padding:16px;display:flex;align-items:center;gap:12px;">
                <span style="font-size:22px;color:<?php echo esc_attr( $s['accent_color'] ); ?>;flex-shrink:0;"><?php echo esc_html( $it['col2'] ?: '✓' ); ?></span>
                <div>
                  <div style="font-size:13px;font-weight:900;"><?php echo esc_html( $it['title'] ); ?></div>
                  <div style="font-size:11px;opacity:0.65;margin-top:2px;"><?php echo esc_html( $it['subtitle'] ); ?></div>
                </div>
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
    var style = settings.list_style || 'trust-strip';
    var cols = Math.max( 2, Math.min( 5, parseInt( settings.columns || 4, 10 ) ) );
    view.addInlineEditingAttributes( 'section_kicker', 'none' );
    view.addInlineEditingAttributes( 'section_title', 'none' );
    view.addInlineEditingAttributes( 'view_all_text', 'none' );
    #>
    <section class="arka-w" style="padding:26px 0;background:{{ settings.section_bg }};color:{{ settings.text_color }};">
      <div class="arka-container">
        <# if ( 'cafe-dotted-menu' === style ) {
          var groups = {};
          _.each( settings.items || [], function(it) {
            var g = it.group_title || 'منوی کافه';
            if ( ! groups[g] ) groups[g] = [];
            groups[g].push(it);
          }); #>
          <div style="text-align:center;max-width:520px;margin:0 auto 32px;border-bottom:1px solid rgba(62,39,30,0.25);padding-bottom:18px;">
            <# if ( settings.section_kicker ) { #><div {{{ view.getRenderAttributeString( 'section_kicker' ) }}} style="font-size:12px;font-weight:800;color:#243A2E;">{{{ settings.section_kicker }}}</div><# } #>
            <h2 {{{ view.getRenderAttributeString( 'section_title' ) }}} class="font-classic-display" style="font-size:38px;font-weight:700;margin:4px 0 0;color:#3E271E;">{{{ settings.section_title }}}</h2>
          </div>
          <div class="arka-menu-2col">
            <# _.each( groups, function(gItems, gName) { #>
              <div>
                <h3 style="font-size:16px;font-weight:800;color:#243A2E;border-bottom:2px solid #243A2E;padding-bottom:8px;margin:0 0 18px;">{{ gName }}</h3>
                <div style="display:flex;flex-direction:column;gap:18px;">
                  <# _.each( gItems, function(it) { #>
                    <div>
                      <div class="arka-menu-row">
                        <strong style="font-size:14px;color:#3E271E;">{{ it.title }}</strong>
                        <span class="arka-menu-leader"></span>
                        <strong class="tabular-nums" style="font-size:14px;color:#243A2E;">{{ it.metric }}</strong>
                      </div>
                      <# if ( it.subtitle ) { #><p style="font-size:12px;opacity:0.68;margin:4px 0 0;">{{ it.subtitle }}</p><# } #>
                    </div>
                  <# }); #>
                </div>
              </div>
            <# }); #>
          </div>
        <# } else { #>
          <div class="arka-prod-grid" style="--arka-cols:{{ cols }};border-top:1px solid #e4e4e7;padding-top:22px;">
            <# _.each( settings.items || [], function(it) { #>
              <div style="background:{{ settings.bg_color }};color:{{ settings.text_color }};border:1px solid #e4e4e7;border-radius:14px;padding:16px;display:flex;align-items:center;gap:12px;">
                <span style="font-size:22px;color:{{ settings.accent_color }};flex-shrink:0;">{{ it.col2 || '✓' }}</span>
                <div>
                  <div style="font-size:13px;font-weight:900;">{{ it.title }}</div>
                  <div style="font-size:11px;opacity:0.65;margin-top:2px;">{{ it.subtitle }}</div>
                </div>
              </div>
            <# }); #>
          </div>
        <# } #>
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
  public function get_title() { return 'فوتر اختصاصی آرکا (۶ طرح دقیق دموها)'; }
  public function get_icon() { return 'eicon-footer'; }
  public function get_categories() { return array( 'arka-studio' ); }

  protected function register_controls() {
    $this->start_controls_section( 'sec_info', array( 'label' => 'طرح فوتر و اطلاعات تماس' ) );
    $this->add_control( 'footer_style', array(
      'label' => 'سبک فوتر (مطابق پیش‌نمایش)', 'type' => Controls_Manager::SELECT, 'default' => 'cosmetics',
      'options' => array(
        'cosmetics' => 'آرایشی: گرد از بالا + نوار پشتیبانی + نماد اعتماد سفید',
        'digital'   => 'دیجیتال: سرمه‌ای عمیق + کارت تماس سفید + ۳ ستون + اینماد',
        'beauty'    => 'زیبایی: آدرس و نقشه برداری + نشان غول‌پیکر Lalezar',
        'gold'      => 'طلا: کلوفون ۳ ستونه موزه + کد صنفی اتحادیه',
        'pharmacy'  => 'داروخانه: باکس پروانه مسئول فنی + سلب مسئولیت زرد',
        'cafe'      => 'کافه: جنگلی تیره + خط ۴px بالا + تایپوگرافی کلاسیک',
      ),
    ) );
    $this->add_control( 'hotline_text', array( 'label' => 'ساعات پاسخگویی / نوار بالا', 'type' => Controls_Manager::TEXT, 'default' => 'ما از ساعت ۹:۰۰ تا ۱۷:۰۰ پاسخگوی شما هستیم.' ) );
    $this->add_control( 'phone', array( 'label' => 'شماره تماس', 'type' => Controls_Manager::TEXT, 'default' => '۰۲۱-۴۴۲۲۶۱۰۲' ) );
    $this->add_control( 'brand_name', array( 'label' => 'نام برند در فوتر', 'type' => Controls_Manager::TEXT, 'default' => 'آرکا' ) );
    $this->add_control( 'brand_sub', array( 'label' => 'زیرعنوان برند / اینستاگرام', 'type' => Controls_Manager::TEXT, 'default' => '@arka.demo' ) );
    $this->add_control( 'about_text', array( 'label' => 'نشانی و توضیح اصلی', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => 'تهران، بلوار میرداماد، مرکز خرید آرکا، طبقه ۲، واحد ۴۰۸' ) );
    $this->add_control( 'license_title', array( 'label' => 'عنوان کادر مجوز / نقشه (داروخانه / زیبایی)', 'type' => Controls_Manager::TEXT, 'default' => 'مسئولیت فنی و مجوز رسمی' ) );
    $this->add_control( 'license_lines', array( 'label' => 'خطوط مجوز / کد اتحادیه', 'type' => Controls_Manager::TEXTAREA, 'rows' => 3, 'default' => "دکتر نوشین فرهادی\nنظام پزشکی ۴۹۱۲۰\nپروانه وزارت بهداشت: ۱۴۰۵-۸۸۴۱۲" ) );
    $this->add_control( 'disclaimer', array( 'label' => 'سلب مسئولیت / کادر هشداری پایین (داروخانه)', 'type' => Controls_Manager::TEXTAREA, 'rows' => 2, 'default' => '' ) );
    $this->add_control( 'copyright', array( 'label' => 'متن کپی‌رایت', 'type' => Controls_Manager::TEXT, 'default' => 'تمامی حقوق برای فروشگاه اینترنتی آرکا محفوظ است.' ) );

    $rep1 = new Repeater();
    $rep1->add_control( 'label', array( 'label' => 'عنوان لینک', 'type' => Controls_Manager::TEXT, 'default' => 'فروشگاه' ) );
    $rep1->add_control( 'url', array( 'label' => 'آدرس', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#products' ) ) );
    $this->add_control( 'col1_links', array(
      'label' => 'ستون لینک اول', 'type' => Controls_Manager::REPEATER, 'fields' => $rep1->get_controls(),
      'default' => array( array( 'label' => 'پنل کاربری' ), array( 'label' => 'دسته‌ها' ), array( 'label' => 'روتین‌های پیشنهادی' ) ),
      'title_field' => '{{{ label }}}',
    ) );

    $rep2 = new Repeater();
    $rep2->add_control( 'label', array( 'label' => 'عنوان لینک', 'type' => Controls_Manager::TEXT, 'default' => 'محبوب‌ها' ) );
    $rep2->add_control( 'url', array( 'label' => 'آدرس', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
    $this->add_control( 'col2_links', array(
      'label' => 'ستون لینک دوم', 'type' => Controls_Manager::REPEATER, 'fields' => $rep2->get_controls(),
      'default' => array( array( 'label' => 'شگفت‌انگیزها' ), array( 'label' => 'پرفروش‌ترین‌ها' ) ),
      'title_field' => '{{{ label }}}',
    ) );

    $rep3 = new Repeater();
    $rep3->add_control( 'label', array( 'label' => 'عنوان لینک', 'type' => Controls_Manager::TEXT, 'default' => 'خدمات مشتریان' ) );
    $rep3->add_control( 'url', array( 'label' => 'آدرس', 'type' => Controls_Manager::URL, 'default' => array( 'url' => '#' ) ) );
    $this->add_control( 'col3_links', array(
      'label' => 'ستون لینک سوم (ویژه دیجیتال)', 'type' => Controls_Manager::REPEATER, 'fields' => $rep3->get_controls(),
      'default' => array( array( 'label' => 'فروش سازمانی' ), array( 'label' => 'ضمانت رجیستری همتا' ) ),
      'title_field' => '{{{ label }}}',
    ) );
    $this->end_controls_section();

    $this->start_controls_section( 'sec_style', array( 'label' => 'رنگ‌بندی فوتر', 'tab' => Controls_Manager::TAB_STYLE ) );
    $this->add_control( 'footer_bg', array( 'label' => 'پس‌زمینه فوتر', 'type' => Controls_Manager::COLOR, 'default' => '#141416' ) );
    $this->add_control( 'footer_text', array( 'label' => 'رنگ متن فوتر', 'type' => Controls_Manager::COLOR, 'default' => '#E4E4E7' ) );
    $this->add_control( 'accent_color', array( 'label' => 'رنگ تاکید', 'type' => Controls_Manager::COLOR, 'default' => '#9F1239' ) );
    $this->end_controls_section();
  }

  protected function render() {
    $s = $this->get_settings_for_display();
    $st = $s['footer_style'] ?: 'cosmetics';
    $lic = array_filter( array_map( 'trim', explode( "\\n", $s['license_lines'] ) ) );
    $this->add_inline_editing_attributes( 'brand_name', 'none' );
    $this->add_inline_editing_attributes( 'about_text', 'none' );
    $this->add_inline_editing_attributes( 'hotline_text', 'none' );
    $this->add_inline_editing_attributes( 'phone', 'none' );
    $this->add_inline_editing_attributes( 'copyright', 'none' );
    ?>

    <?php if ( 'beauty' === $st ) : ?>
      <footer class="arka-w arka-demo-beauty" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ?: '#1A0F14' ); ?>;color:<?php echo esc_attr( $s['footer_text'] ?: '#F4EBDD' ); ?>;padding:60px 0 36px;">
        <div class="arka-container">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:32px;align-items:center;margin-bottom:42px;">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <h3 class="font-beauty-display" style="font-size:32px;color:#F6A87C;margin:0;"><?php echo esc_html( $s['license_title'] ?: 'نشانی و ساعات پذیرش' ); ?></h3>
              <p style="font-size:14px;margin:0;">📍 <?php echo esc_html( $s['about_text'] ); ?></p>
              <p style="font-size:14px;opacity:0.78;margin:0;"><?php echo esc_html( $s['hotline_text'] ); ?></p>
              <div style="display:flex;flex-wrap:wrap;gap:18px;font-size:14px;font-weight:800;padding-top:6px;">
                <a href="tel:<?php echo esc_attr( $s['phone'] ); ?>" style="color:#F6A87C;">📞 <?php echo esc_html( $s['phone'] ); ?></a>
                <span>📷 <?php echo esc_html( $s['brand_sub'] ); ?></span>
              </div>
            </div>
            <div style="height:220px;border-radius:28px;background:#26161D;border:1px solid rgba(255,255,255,0.16);padding:20px;position:relative;overflow:hidden;display:flex;align-items:flex-end;">
              <svg viewBox="0 0 400 180" style="position:absolute;inset:0;width:100%;height:100%;opacity:0.35;"><path d="M 0,40 Q 140,80 400,30" fill="none" stroke="#F6A87C" stroke-width="3"/><path d="M 40,180 Q 180,90 360,150" fill="none" stroke="#E8546B" stroke-width="2.5"/><path d="M 190,0 L 210,180" fill="none" stroke="#8A9A6B" stroke-width="2"/><circle cx="202" cy="88" r="14" fill="#E8546B"/></svg>
              <div style="position:relative;z-index:2;background:rgba(26,15,20,0.92);padding:10px 16px;border-radius:12px;border:1px solid rgba(255,255,255,0.18);font-size:12px;font-weight:700;">
                <?php echo esc_html( $s['copyright'] ?: 'تهران · فرشته · پلاک ۱۸ (جای پارک اختصاصی)' ); ?>
              </div>
            </div>
          </div>
          <div style="border-top:1px solid rgba(255,255,255,0.12);padding-top:26px;text-align:center;">
            <p class="font-beauty-display" style="font-size:clamp(48px,11vw,124px);line-height:1;margin:0;color:rgba(244,235,221,0.92);"><?php echo esc_html( $s['brand_name'] ); ?></p>
          </div>
        </div>
      </footer>

    <?php elseif ( 'gold' === $st ) : ?>
      <footer class="arka-w arka-demo-gold" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ?: '#051118' ); ?>;color:#F5EFE2;border-top:1px solid rgba(201,162,75,0.38);padding:48px 0;">
        <div class="arka-container" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:28px;font-size:12px;">
          <div>
            <p class="font-gold-display" style="font-size:32px;color:#E7CF8E;margin:0 0 10px;"><?php echo esc_html( $s['brand_name'] ); ?></p>
            <p style="opacity:0.75;line-height:1.85;margin:0;"><?php echo esc_html( $s['copyright'] ); ?></p>
          </div>
          <div style="border-right:1px solid rgba(201,162,75,0.22);padding-right:20px;">
            <p style="font-weight:800;color:#E7CF8E;margin:0 0 8px;">نشانی شعب و ساعت پذیرش</p>
            <p style="opacity:0.85;margin:0 0 6px;">📍 <?php echo esc_html( $s['about_text'] ); ?></p>
            <p style="opacity:0.65;margin:0;"><?php echo esc_html( $s['hotline_text'] ); ?></p>
          </div>
          <div style="border-right:1px solid rgba(201,162,75,0.22);padding-right:20px;">
            <p style="font-weight:800;color:#E7CF8E;margin:0 0 8px;">ارتباط مستقیم گالری</p>
            <p style="font-weight:800;margin:0 0 6px;">📞 <?php echo esc_html( $s['phone'] ); ?></p>
            <p style="opacity:0.75;margin:0 0 6px;">اینستاگرام: <?php echo esc_html( $s['brand_sub'] ); ?></p>
            <p style="color:#2BA8A0;font-weight:800;margin:0;"><?php echo esc_html( $s['license_title'] ); ?></p>
          </div>
        </div>
      </footer>

    <?php elseif ( 'pharmacy' === $st ) : ?>
      <footer class="arka-w arka-demo-pharmacy" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ?: '#0A352C' ); ?>;color:#FFFFFF;border-top:1px solid rgba(255,255,255,0.12);padding:48px 0;">
        <div class="arka-container">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:26px;font-size:12px;margin-bottom:26px;">
            <div>
              <p style="font-size:20px;font-weight:900;margin:0 0 10px;"><?php echo esc_html( $s['brand_name'] ); ?></p>
              <p style="opacity:0.82;margin:0 0 6px;">📍 <?php echo esc_html( $s['about_text'] ); ?></p>
              <p style="opacity:0.7;margin:0;"><?php echo esc_html( $s['hotline_text'] ); ?></p>
            </div>
            <div style="padding:16px;border-radius:12px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.16);">
              <p style="font-weight:800;color:#A7F3D0;margin:0 0 8px;"><?php echo esc_html( $s['license_title'] ); ?></p>
              <?php foreach ( $lic as $ln ) : ?><p style="margin:3px 0;opacity:0.86;"><?php echo esc_html( $ln ); ?></p><?php endforeach; ?>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;font-weight:700;">
              <span style="color:#A7F3D0;">📞 <?php echo esc_html( $s['phone'] ); ?></span>
              <span style="opacity:0.82;font-weight:400;">اینستاگرام: <?php echo esc_html( $s['brand_sub'] ); ?></span>
              <span style="opacity:0.82;font-weight:400;">🚚 تحویل پلمب با زنجیره سرد</span>
            </div>
          </div>
          <?php if ( ! empty( $s['disclaimer'] ) ) : ?>
            <div style="padding:14px 18px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(252,211,77,0.38);color:#FDE68A;font-size:12px;font-weight:700;">
              <?php echo esc_html( $s['disclaimer'] ); ?>
            </div>
          <?php endif; ?>
        </div>
      </footer>

    <?php elseif ( 'cafe' === $st ) : ?>
      <footer class="arka-w arka-demo-cafe" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ?: '#243A2E' ); ?>;color:#FAF7F2;border-top:4px solid #3E271E;padding:52px 0;">
        <div class="arka-container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px;">
          <div>
            <p class="font-classic-display" style="font-size:38px;font-weight:700;margin:0 0 10px;"><?php echo esc_html( $s['brand_name'] ); ?></p>
            <p style="font-size:12px;opacity:0.85;margin:0;">📍 <?php echo esc_html( $s['about_text'] ); ?></p>
          </div>
          <div style="font-size:12px;text-align:left;">
            <p style="font-weight:800;margin:0 0 4px;"><?php echo esc_html( $s['hotline_text'] ); ?></p>
            <p style="opacity:0.8;margin:0;"><?php echo esc_html( $s['phone'] ); ?> · <?php echo esc_html( $s['brand_sub'] ); ?></p>
          </div>
        </div>
      </footer>

    <?php elseif ( 'digital' === $st ) : ?>
      <footer class="arka-w arka-demo-digital" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ?: '#0C1F4A' ); ?>;color:#E2E8F0;padding:42px 0 32px;font-size:12px;">
        <div class="arka-container">
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:26px;align-items:start;margin-bottom:28px;">
            <div style="grid-column:span 2 / span 2;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
                <span style="width:36px;height:36px;border-radius:10px;background:#1653E0;color:#fff;font-weight:900;font-size:14px;display:inline-flex;align-items:center;justify-content:center;">IT</span>
                <div><strong style="font-size:16px;color:#fff;display:block;"><?php echo esc_html( $s['brand_name'] ); ?></strong><span style="font-size:11px;color:#bfdbfe;">خرید آنلاین کالای دیجیتال</span></div>
              </div>
              <div style="border-radius:12px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.16);padding:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
                <div><strong style="color:#fff;display:block;">تماس با پشتیبانی</strong><span style="font-size:11px;color:#bfdbfe;"><?php echo esc_html( $s['hotline_text'] ); ?></span></div>
                <span class="tabular-nums" style="padding:6px 12px;border-radius:8px;background:#fff;color:#0C1F4A;font-weight:900;"><?php echo esc_html( $s['phone'] ); ?></span>
              </div>
              <div style="border-radius:12px;background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.16);padding:10px 14px;display:flex;justify-content:space-between;">
                <span>همراه ما باشید: <?php echo esc_html( $s['brand_sub'] ); ?></span><span>📷</span>
              </div>
            </div>
            <?php foreach ( array( 'لیست محصولات' => $s['col1_links'], 'دسترسی سریع' => $s['col2_links'], 'خدمات آرکا مال' => $s['col3_links'] ) as $col_t => $links ) : ?>
              <div>
                <p style="font-weight:800;color:#fff;margin:0 0 10px;"><?php echo esc_html( $col_t ); ?></p>
                <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;color:#cbd5e1;">
                  <?php foreach ( (array) $links as $lnk ) : ?><li><a href="<?php echo esc_url( $lnk['url']['url'] ?? '#' ); ?>"><?php echo esc_html( $lnk['label'] ); ?></a></li><?php endforeach; ?>
                </ul>
              </div>
            <?php endforeach; ?>
            <div style="display:flex;justify-content:flex-end;">
              <div style="width:96px;height:96px;border-radius:14px;background:#fff;color:#0C1F4A;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
                <span style="font-size:22px;color:#1653E0;margin-bottom:4px;">🛡</span>
                <span style="font-size:10px;font-weight:900;line-height:1.3;">نماد اعتماد دیجیتال آرکا</span>
              </div>
            </div>
          </div>
          <div style="padding-top:18px;border-top:1px solid rgba(255,255,255,0.15);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:11px;color:#94a3b8;">
            <span><?php echo esc_html( $s['copyright'] ); ?></span>
            <span><?php echo esc_html( $s['about_text'] ); ?></span>
          </div>
        </div>
      </footer>

    <?php else : ?>
      <!-- Cosmetics Dark Rounded-Top Footer -->
      <footer class="arka-w arka-demo-cosmetics" id="footer" style="background:<?php echo esc_attr( $s['footer_bg'] ?: '#141416' ); ?>;color:<?php echo esc_attr( $s['footer_text'] ?: '#D4D4D8' ); ?>;border-top-left-radius:26px;border-top-right-radius:26px;padding:34px 0 38px;margin-top:18px;font-size:12px;">
        <div class="arka-container">
          <div style="border-radius:14px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);padding:14px 20px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:28px;">
            <span><?php echo esc_html( $s['hotline_text'] ); ?></span>
            <a href="tel:<?php echo esc_attr( $s['phone'] ); ?>" style="font-weight:800;color:#fff;">📞 <?php echo esc_html( $s['phone'] ); ?></a>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:26px;margin-bottom:28px;">
            <div style="grid-column:span 2 / span 2;">
              <p class="font-classic-display" style="font-size:32px;font-weight:900;color:#fff;margin:0 0 10px;"><?php echo esc_html( $s['brand_name'] ); ?></p>
              <p style="color:#a1a1aa;line-height:1.85;margin:0 0 12px;max-width:360px;"><?php echo esc_html( $s['about_text'] ); ?></p>
              <div style="display:flex;gap:8px;">
                <span style="width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.1);color:#fff;display:inline-flex;align-items:center;justify-content:center;">📷</span>
                <span style="width:32px;height:32px;border-radius:8px;background:rgba(255,255,255,0.1);color:#fff;display:inline-flex;align-items:center;justify-content:center;">✈</span>
              </div>
            </div>
            <div>
              <p style="font-weight:800;color:#fff;margin:0 0 10px;">دسترسی سریع</p>
              <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;color:#a1a1aa;">
                <?php foreach ( (array) $s['col1_links'] as $lnk ) : ?><li><a href="<?php echo esc_url( $lnk['url']['url'] ?? '#' ); ?>"><?php echo esc_html( $lnk['label'] ); ?></a></li><?php endforeach; ?>
              </ul>
            </div>
            <div>
              <p style="font-weight:800;color:#fff;margin:0 0 10px;">محبوب‌ها</p>
              <ul style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;color:#a1a1aa;">
                <?php foreach ( (array) $s['col2_links'] as $lnk ) : ?><li><a href="<?php echo esc_url( $lnk['url']['url'] ?? '#' ); ?>"><?php echo esc_html( $lnk['label'] ); ?></a></li><?php endforeach; ?>
              </ul>
            </div>
            <div style="display:flex;justify-content:flex-end;">
              <div style="width:96px;height:96px;border-radius:14px;background:#fff;color:#171416;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
                <span style="font-size:22px;color:#1d4ed8;margin-bottom:4px;">🛡</span>
                <span style="font-size:10px;font-weight:900;line-height:1.3;">نماد اعتماد فروشگاه آرکا</span>
              </div>
            </div>
          </div>
          <div style="padding-top:18px;border-top:1px solid rgba(255,255,255,0.1);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:11px;color:#71717a;">
            <span><?php echo esc_html( $s['copyright'] ); ?></span>
            <span>ضمانت اصالت و سلامت کالا</span>
          </div>
        </div>
      </footer>
    <?php endif;
  }

  protected function content_template() {
    ?>
    <#
    view.addInlineEditingAttributes( 'brand_name', 'none' );
    view.addInlineEditingAttributes( 'about_text', 'none' );
    view.addInlineEditingAttributes( 'hotline_text', 'none' );
    view.addInlineEditingAttributes( 'phone', 'none' );
    view.addInlineEditingAttributes( 'copyright', 'none' );
    #>
    <footer class="arka-w" style="background:{{ settings.footer_bg || '#141416' }};color:{{ settings.footer_text || '#E4E4E7' }};padding:42px 0;font-size:12px;">
      <div class="arka-container" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px;">
        <div>
          <strong {{{ view.getRenderAttributeString( 'brand_name' ) }}} style="font-size:24px;display:block;margin-bottom:6px;">{{{ settings.brand_name }}}</strong>
          <p {{{ view.getRenderAttributeString( 'about_text' ) }}} style="opacity:0.8;margin:0 0 6px;">{{{ settings.about_text }}}</p>
          <p {{{ view.getRenderAttributeString( 'copyright' ) }}} style="opacity:0.6;margin:0;">{{{ settings.copyright }}}</p>
        </div>
        <div>
          <p {{{ view.getRenderAttributeString( 'hotline_text' ) }}} style="margin:0 0 4px;">{{{ settings.hotline_text }}}</p>
          <strong {{{ view.getRenderAttributeString( 'phone' ) }}}>📞 {{{ settings.phone }}}</strong>
        </div>
      </div>
    </footer>
    <?php
  }
}
`,
  };
}
