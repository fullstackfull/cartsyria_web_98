{{-- Storefront design tokens from the active theme.
     Colors are intentionally left to business settings so the admin color picker remains authoritative. --}}
@php($__t = $themeSettings['typography'] ?? [])
@php($__l = $themeSettings['layout'] ?? [])

<style id="theme-global-tokens">
    :root {
        @if(!empty($__t['base_font_size']))
        --theme-base-font-size: {{ (int) $__t['base_font_size'] }}px;
        @endif

        @if(isset($__l['border_radius']) && $__l['border_radius'] !== '')
        --theme-border-radius: {{ (int) $__l['border_radius'] }}px;
        @endif
    }
</style>