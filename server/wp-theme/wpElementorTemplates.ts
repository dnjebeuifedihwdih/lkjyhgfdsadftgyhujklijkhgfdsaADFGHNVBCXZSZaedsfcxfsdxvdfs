import { buildCosmeticsTemplate, buildDigitalTemplate } from "./demosCosmeticsDigital";
import { buildBeautyTemplate, buildGoldTemplate } from "./demosBeautyGold";
import { buildPharmacyTemplate, buildCafeTemplate } from "./demosPharmacyCafe";

export function getElementorTemplateMap(): Record<string, string> {
  return {
    cosmetics: buildCosmeticsTemplate(),
    digital: buildDigitalTemplate(),
    beauty: buildBeautyTemplate(),
    gold: buildGoldTemplate(),
    pharmacy: buildPharmacyTemplate(),
    cafe: buildCafeTemplate(),
  };
}

export function getWpTemplatesAndImporter(): Record<string, string> {
  const templates = getElementorTemplateMap();

  return {
    "templates/elementor/cosmetics.json": templates.cosmetics,
    "templates/elementor/digital.json": templates.digital,
    "templates/elementor/beauty.json": templates.beauty,
    "templates/elementor/gold.json": templates.gold,
    "templates/elementor/pharmacy.json": templates.pharmacy,
    "templates/elementor/cafe.json": templates.cafe,

    "inc/demo-importer.php": `<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

add_action( 'admin_menu', function() {
  add_theme_page(
    'درون‌ریزی دموهای آرکا و المنتور',
    'دموهای آرکا (المنتور)',
    'manage_options',
    'arka-demo-importer',
    'arka_render_demo_importer_page'
  );
} );

function arka_expand_elementor_media_urls( &$node ) {
  if ( ! is_array( $node ) ) { return; }
  if ( isset( $node['url'] ) && is_string( $node['url'] ) ) {
    $u = $node['url'];
    if ( '' !== $u && 0 !== strpos( $u, 'http' ) && 0 !== strpos( $u, '/' ) && preg_match( '/\\.(jpg|jpeg|png|webp|svg)$/i', $u ) ) {
      $node['url'] = ARKA_THEME_URI . '/assets/images/' . $u;
    }
  }
  foreach ( $node as &$val ) {
    if ( is_array( $val ) ) {
      arka_expand_elementor_media_urls( $val );
    }
  }
}

function arka_sideload_local_image( $filename, $post_id = 0 ) {
  $src = ARKA_THEME_DIR . '/assets/images/' . sanitize_file_name( $filename );
  if ( ! file_exists( $src ) ) { return 0; }
  $contents = file_get_contents( $src );
  $upload = wp_upload_bits( basename( $src ), null, $contents );
  if ( ! empty( $upload['error'] ) ) { return 0; }
  $wp_filetype = wp_check_filetype( $upload['file'], null );
  $attachment = array(
    'post_mime_type' => $wp_filetype['type'],
    'post_title'     => sanitize_file_name( pathinfo( $filename, PATHINFO_FILENAME ) ),
    'post_content'   => '',
    'post_status'    => 'inherit',
  );
  $attach_id = wp_insert_attachment( $attachment, $upload['file'], $post_id );
  require_once ABSPATH . 'wp-admin/includes/image.php';
  $attach_data = wp_generate_attachment_metadata( $attach_id, $upload['file'] );
  wp_update_attachment_metadata( $attach_id, $attach_data );
  return $attach_id;
}

function arka_seed_demo_woo_products() {
  if ( ! class_exists( 'WC_Product_Simple' ) ) { return 0; }
  $samples = array(
    array( 'سرم احیاکننده هیالورونیک اسید ۲٪ لومین اسکین', 1280000, 1490000, 'cosmetics_skincare_dropper_1796303325499.jpg' ),
    array( 'رژلب جامد مات مخملی میسون بوته', 841500, 990000, 'cosmetics_makeup_kit_1796303326826.jpg' ),
    array( 'لپ‌تاپ ۱۶ اینچی آرکا کربن X16 استودیو', 94200000, 103000000, 'digital_light_laptop_1796301877367.jpg' ),
    array( 'انگشتر ترنج فیروزه نیشابور ۱۸ عیار', 51060000, 0, 'gold_hero_craft_1796300285599.jpg' ),
    array( 'سافت‌ژل امگا ۳ خالص بدون بوی ماهی (IRC)', 680000, 0, 'pharmacy_supplements_bottle_1796303328285.jpg' ),
    array( 'دانه قهوه تک‌خاستگاه اتیوپی گوجی', 540000, 0, 'cafe_coffee_bags_1796303328098.jpg' ),
  );
  $created = 0;
  foreach ( $samples as $row ) {
    $product = new WC_Product_Simple();
    $product->set_name( $row[0] );
    $product->set_regular_price( $row[2] > 0 ? $row[2] : $row[1] );
    if ( $row[2] > 0 ) {
      $product->set_sale_price( $row[1] );
    }
    $product->set_status( 'publish' );
    $pid = $product->save();
    $thumb_id = arka_sideload_local_image( $row[3], $pid );
    if ( $thumb_id ) {
      $product->set_image_id( $thumb_id );
      $product->save();
    }
    $created++;
  }
  return $created;
}

function arka_render_demo_importer_page() {
  if ( ! current_user_can( 'manage_options' ) ) { return; }

  $demos = array(
    'cosmetics' => array( 'فروشگاه لوازم آرایشی آرکا', 'نوار برندهای ۸تایی، اسلایدر کرم، شگفت‌انگیز زرشکی و روتین‌ساز پوست', 'cosmetics_hero_editorial_1796303326874.jpg', '#F8F7F8' ),
    'digital'   => array( 'آرکا مال دیجیتال (تکنولوژی روشن)', 'اسلایدر آبی رویال، ۴ خطی لپ‌تاپ، اقساط، LOQ و مجله فناوری', 'digital_hero_flagship_1796300285694.jpg', '#F5F7FA' ),
    'beauty'    => array( 'خانه زیبایی آرکا (آتلیه مدرن)', 'هدر کپسولی، قاب قوس‌دار Lalezar، قبل/بعد، تیم مرجانی و رزرواسیون', 'beauty_hero_editorial_1796300285100.jpg', '#F4EBDD' ),
    'gold'      => array( 'طلا و جواهری آرکا (تالار لاجوردی)', 'طراحی موزه لاجوردی/طلایی، ترنج، ترازوی فاکتور XRF و عروس زرشکی', 'gold_hero_craft_1796300285599.jpg', '#081C26' ),
    'pharmacy'  => array( 'داروخانه و کلینیک سلامت آرکا', 'نسخه الکترونیک، کد IRC، دستیار BMI/یادآور و زنجیره سرد', 'pharmacy_hero_botanical_1796300285529.jpg', '#F7FAF9' ),
    'cafe'      => array( 'کافه و رُستری تخصصی آرکا', 'روزنامه‌ای، شاخص نقطه‌ای طعم دانه، تایمر V60 و منوی خط‌نقطه‌ای', 'cafe_roastery_hero_1796301879978.jpg', '#FAF7F2' ),
  );

  $notice = '';
  $created_page_id = 0;

  if ( isset( $_POST['arka_import_key'] ) && check_admin_referer( 'arka_import_demo_nonce' ) ) {
    $key = sanitize_key( $_POST['arka_import_key'] );
    $json_path = ARKA_THEME_DIR . '/templates/elementor/' . $key . '.json';
    if ( isset( $demos[ $key ] ) && file_exists( $json_path ) ) {
      $decoded = json_decode( file_get_contents( $json_path ), true );
      if ( is_array( $decoded ) && isset( $decoded['content'] ) ) {
        arka_expand_elementor_media_urls( $decoded['content'] );
        update_option( 'elementor_experiment-container', 'active' );
        update_option( 'elementor_experiment-nested-elements', 'active' );
        $page_id = wp_insert_post( array(
          'post_title'  => $demos[ $key ][0],
          'post_status' => 'publish',
          'post_type'   => 'page',
        ) );
        if ( $page_id && ! is_wp_error( $page_id ) ) {
          update_post_meta( $page_id, '_wp_page_template', 'page-elementor-canvas.php' );
          update_post_meta( $page_id, '_arka_demo_key', $key );
          update_post_meta( $page_id, '_elementor_edit_mode', 'builder' );
          update_post_meta( $page_id, '_elementor_template_type', 'wp-page' );
          update_post_meta( $page_id, '_elementor_version', '3.24.0' );
          update_post_meta( $page_id, '_elementor_page_settings', array(
            'background_background' => 'classic',
            'background_color'      => $demos[ $key ][3],
          ) );
          update_post_meta( $page_id, '_elementor_data', wp_slash( wp_json_encode( $decoded['content'], JSON_UNESCAPED_UNICODE ) ) );

          if ( class_exists( '\\Elementor\\Plugin' ) && isset( \\Elementor\\Plugin::$instance->files_manager ) ) {
            \\Elementor\\Plugin::$instance->files_manager->clear_cache();
          }
          if ( ! empty( $_POST['set_home'] ) ) {
            update_option( 'show_on_front', 'page' );
            update_option( 'page_on_front', $page_id );
          }
          $woo_msg = '';
          if ( ! empty( $_POST['seed_woo'] ) ) {
            $n = arka_seed_demo_woo_products();
            $woo_msg = ' و ' . $n . ' محصول در ووکامرس ساخته شد';
          }
          $created_page_id = $page_id;
          $notice = 'دموی «' . esc_html( $demos[ $key ][0] ) . '» با کانتینرهای تودرتوی استاندارد و ویجت‌های نیتیو قابل ویرایش المنتور ساخته شد' . $woo_msg . '.';
        }
      }
    }
  }
  ?>
  <div class="wrap" dir="rtl" style="font-family:Vazirmatn,Tahoma,sans-serif;">
    <h1 style="font-weight:900;margin-bottom:8px;">درون‌ریزی یک‌کلیکی دموهای آرکا (کانتینرهای تودرتوی المنتور)</h1>
    <p style="color:#52525b;">هر دمو دقیقاً مطابق طراحی پیش‌نمایش با کانتینرهای Flexbox تودرتو و ویجت‌های بومی و اختصاصی المنتور ساخته می‌شود تا تک‌تک تیترها، تصاویر، دکمه‌ها و کادرها مستقیماً ویرایش شوند.</p>

    <?php if ( $notice ) : ?>
      <div class="notice notice-success is-dismissible" style="padding:14px;">
        <strong><?php echo esc_html( $notice ); ?></strong>
        <?php if ( $created_page_id ) : ?>
          <div style="margin-top:10px;display:flex;gap:10px;">
            <a class="button button-primary" href="<?php echo esc_url( admin_url( 'post.php?post=' . $created_page_id . '&action=elementor' ) ); ?>">ویرایش با المنتور ←</a>
            <a class="button" href="<?php echo esc_url( get_permalink( $created_page_id ) ); ?>" target="_blank">مشاهده صفحه</a>
          </div>
        <?php endif; ?>
      </div>
    <?php endif; ?>

    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:20px;margin-top:20px;">
      <?php foreach ( $demos as $key => $info ) : ?>
        <form method="post" style="background:#fff;border:1px solid #d4d4d8;border-radius:14px;overflow:hidden;padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
          <?php wp_nonce_field( 'arka_import_demo_nonce' ); ?>
          <input type="hidden" name="arka_import_key" value="<?php echo esc_attr( $key ); ?>">
          <div>
            <img src="<?php echo esc_url( ARKA_THEME_URI . '/assets/images/' . $info[2] ); ?>" style="width:100%;height:170px;object-fit:cover;border-radius:10px;margin-bottom:12px;">
            <h2 style="margin:0 0 6px;font-size:16px;font-weight:800;"><?php echo esc_html( $info[0] ); ?></h2>
            <p style="margin:0;color:#52525b;font-size:12px;line-height:1.7;"><?php echo esc_html( $info[1] ); ?></p>
          </div>
          <div style="border-top:1px solid #f4f4f5;padding-top:12px;display:flex;flex-direction:column;gap:8px;">
            <label style="font-size:12px;"><input type="checkbox" name="set_home" value="1" checked> تنظیم به عنوان صفحه اصلی سایت</label>
            <label style="font-size:12px;"><input type="checkbox" name="seed_woo" value="1"> افزودن محصولات نمونه به ووکامرس</label>
            <button type="submit" class="button button-primary" style="width:100%;padding:6px;height:auto;font-weight:700;">درون‌ریزی این دمو در المنتور</button>
          </div>
        </form>
      <?php endforeach; ?>
    </div>
  </div>
  <?php
}
`,
  };
}
