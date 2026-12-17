/* ==========================================================================
   MAISON BLOOM — Botanical SVG Fallback Artwork
   Provides bespoke editorial SVG floral illustrations if any image file
   is unavailable, ensuring zero broken image boxes or emojis.
   ========================================================================== */
(function (global) {
  'use strict';

  var PALETTES = {
    'red-roses': { bg: '#FDF3F2', petal1: '#9E2A3B', petal2: '#C74B5B', accent: '#34483B', label: 'Crimson Roses' },
    'pink-roses': { bg: '#FFF6F8', petal1: '#E5A3B2', petal2: '#F6DDE2', accent: '#6B826E', label: 'Blush Roses' },
    'white-roses': { bg: '#FFFDF9', petal1: '#EFE8DD', petal2: '#FFFFFF', accent: '#7B8F77', label: 'Alabaster Roses' },
    'tulips': { bg: '#FFF8F4', petal1: '#E8938F', petal2: '#F8C5BE', accent: '#5A765F', label: 'French Tulips' },
    'sunflowers': { bg: '#FFFBF0', petal1: '#E5A93B', petal2: '#F4CE6A', accent: '#34483B', label: 'Golden Sunflowers' },
    'lilies': { bg: '#FCFBF8', petal1: '#F7EFE6', petal2: '#FFFFFF', accent: '#48604F', label: 'Casablanca Lilies' },
    'orchids': { bg: '#FAF7F5', petal1: '#F5E6EA', petal2: '#FFFFFF', accent: '#6F806C', label: 'Phalaenopsis Orchid' },
    'carnations': { bg: '#FBF3F5', petal1: '#C48B98', petal2: '#E7C5CD', accent: '#687C6A', label: 'Heirloom Carnations' },
    'hydrangeas': { bg: '#F5F8FA', petal1: '#9EB8CC', petal2: '#D8E5EE', accent: '#4C6453', label: 'Provence Hydrangeas' },
    'mixed-bouquet': { bg: '#FFF8F5', petal1: '#E3A4AE', petal2: '#F4C9B8', accent: '#5B7462', label: 'Parisian Medley' },
    'luxury-arrangement': { bg: '#FDF7F1', petal1: '#DF9EA9', petal2: '#F6DDE2', accent: '#34483B', label: 'Atelier Hatbox' },
    'birthday-bouquet': { bg: '#FFF7F2', petal1: '#F2AE95', petal2: '#F9D6CE', accent: '#5C7863', label: 'Birthday Posy' },
    'anniversary-bouquet': { bg: '#FDF3F4', petal1: '#A83A4A', petal2: '#E9BCC5', accent: '#34483B', label: 'Eternal Devotion' },
    'default': { bg: '#FFF9F2', petal1: '#E2A6B2', petal2: '#F6DDE2', accent: '#34483B', label: 'Maison Bloom' }
  };

  function buildSvgDataUri(key, customTitle) {
    var p = PALETTES[key] || PALETTES['default'];
    var title = (customTitle || p.label).replace(/[<>&"]/g, '');
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">' +
      '<defs>' +
      '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + p.bg + '"/>' +
      '<stop offset="100%" stop-color="#F6EDE3"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="600" height="800" fill="url(#g)"/>' +
      '<rect x="28" y="28" width="544" height="744" rx="14" fill="none" stroke="' + p.accent + '" stroke-opacity="0.18" stroke-width="1.5"/>' +
      '<g transform="translate(300,360)">' +
      '<path d="M0,20 L0,235" stroke="' + p.accent + '" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M0,150 C-48,125 -82,135 -95,165 C-58,180 -22,172 0,150Z" fill="#A8B5A0" stroke="' + p.accent + '" stroke-width="1.5"/>' +
      '<path d="M0,120 C48,95 86,105 98,136 C60,150 22,142 0,120Z" fill="#A8B5A0" stroke="' + p.accent + '" stroke-width="1.5"/>' +
      '<ellipse cx="0" cy="-65" rx="52" ry="74" fill="' + p.petal1 + '" opacity="0.92"/>' +
      '<ellipse cx="-62" cy="-20" rx="54" ry="72" transform="rotate(-38 -62 -20)" fill="' + p.petal1 + '" opacity="0.88"/>' +
      '<ellipse cx="62" cy="-20" rx="54" ry="72" transform="rotate(38 62 -20)" fill="' + p.petal1 + '" opacity="0.88"/>' +
      '<ellipse cx="-38" cy="24" rx="50" ry="62" transform="rotate(-68 -38 24)" fill="' + p.petal2 + '" opacity="0.95"/>' +
      '<ellipse cx="38" cy="24" rx="50" ry="62" transform="rotate(68 38 24)" fill="' + p.petal2 + '" opacity="0.95"/>' +
      '<circle cx="0" cy="-24" r="40" fill="' + p.petal2 + '"/>' +
      '<circle cx="0" cy="-24" r="18" fill="' + p.petal1 + '" opacity="0.72"/>' +
      '</g>' +
      '<text x="300" y="675" text-anchor="middle" font-family="Georgia, serif" font-size="24" letter-spacing="3" fill="' + p.accent + '">MAISON BLOOM</text>' +
      '<text x="300" y="708" text-anchor="middle" font-family="sans-serif" font-size="14" letter-spacing="2" fill="#8B7467">' + title.toUpperCase() + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function applyFallback(imgEl, key, title) {
    if (!imgEl || imgEl.dataset.fallbackApplied === '1') return;
    imgEl.dataset.fallbackApplied = '1';
    imgEl.src = buildSvgDataUri(key, title);
  }

  global.MaisonFallbacks = {
    buildSvgDataUri: buildSvgDataUri,
    applyFallback: applyFallback
  };
})(window);
