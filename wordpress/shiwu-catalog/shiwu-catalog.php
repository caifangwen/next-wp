<?php
/**
 * Plugin Name: SHIWU Product Catalog
 * Description: WordPress product collection and REST fields used by the SHIWU storefront.
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', static function () {
    add_theme_support('post-thumbnails');
});

add_action('init', static function () {
    register_post_type('shiwu_product', [
        'labels' => ['name' => 'SHIWU Products', 'singular_name' => 'SHIWU Product'],
        'public' => true,
        'show_in_rest' => true,
        'rest_base' => 'products',
        'supports' => ['title', 'editor', 'thumbnail', 'custom-fields'],
        'menu_icon' => 'dashicons-cart',
    ]);
});

function shiwu_catalog_fields() {
    return [
        'price' => ['label' => 'Price (CNY)', 'type' => 'number'],
        'stock' => ['label' => 'Stock', 'type' => 'number'],
        'category' => ['label' => 'Category', 'type' => 'text'],
        'subtitle' => ['label' => 'Subtitle', 'type' => 'text'],
        'material' => ['label' => 'Materials & design', 'type' => 'text'],
        'badge' => ['label' => 'Badge', 'type' => 'text'],
        'demo' => ['label' => 'Demonstration item', 'type' => 'checkbox'],
    ];
}

function shiwu_catalog_field_value($id, $key) {
    $value = get_post_meta($id, '_shiwu_' . $key, true);
    if ($key === 'demo') {
        return (bool) $value;
    }
    if ($key === 'price' || $key === 'stock') {
        return (float) $value;
    }
    return (string) $value;
}

add_action('rest_api_init', static function () {
    register_rest_field('shiwu_product', 'acf', [
        'get_callback' => static function ($post) {
            $fields = [];
            foreach (shiwu_catalog_fields() as $key => $definition) {
                $fields[$key] = shiwu_catalog_field_value($post['id'], $key);
            }
            return $fields;
        },
        'schema' => ['type' => 'object', 'context' => ['view', 'edit']],
    ]);
});

add_action('add_meta_boxes_shiwu_product', static function () {
    add_meta_box('shiwu_product_fields', 'Product details', static function ($post) {
        wp_nonce_field('shiwu_catalog_save', 'shiwu_catalog_nonce');
        foreach (shiwu_catalog_fields() as $key => $definition) {
            $value = shiwu_catalog_field_value($post->ID, $key);
            echo '<p><label for="shiwu_' . esc_attr($key) . '">' . esc_html($definition['label']) . '</label><br>';
            echo '<input id="shiwu_' . esc_attr($key) . '" name="shiwu_catalog[' . esc_attr($key) . ']" type="' . esc_attr($definition['type']) . '"';
            if ($definition['type'] === 'checkbox') {
                echo ' value="1" ' . checked($value, true, false);
            } else {
                echo ' value="' . esc_attr($value) . '" class="widefat"';
                if ($definition['type'] === 'number') {
                    echo ' min="0" step="' . ($key === 'price' ? '0.01' : '1') . '"';
                }
            }
            echo '></p>';
        }
    }, 'shiwu_product', 'normal', 'high');
});

add_action('save_post_shiwu_product', static function ($id) {
    if (!isset($_POST['shiwu_catalog_nonce']) ||
        !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['shiwu_catalog_nonce'])), 'shiwu_catalog_save') ||
        !current_user_can('edit_post', $id) || wp_is_post_revision($id) || wp_is_post_autosave($id)) {
        return;
    }
    $fields = isset($_POST['shiwu_catalog']) && is_array($_POST['shiwu_catalog']) ? wp_unslash($_POST['shiwu_catalog']) : [];
    foreach (shiwu_catalog_fields() as $key => $definition) {
        $value = $fields[$key] ?? '';
        if ($key === 'demo') {
            $value = $value ? 1 : 0;
        } elseif ($key === 'stock') {
            $value = max(0, (int) $value);
        } elseif ($key === 'price') {
            $value = max(0, (float) $value);
        } else {
            $value = sanitize_text_field($value);
        }
        update_post_meta($id, '_shiwu_' . $key, $value);
    }
}, 10);
