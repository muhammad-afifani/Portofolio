/*
 * Motion illustrations for the self-built tools (inline SVG + CSS animation, no libraries).
 * The real tool screens hold confidential company data, so each tool is shown as an
 * abstract moving picture of what it does instead of a screenshot:
 *   air  facility skyline with stack plumes, monitoring points being checked, dispersion cone,
 *        KPI meters, a plan-vs-actual S-curve and a status donut
 *   oil  sampling grid on an aerial-style basemap, points filling in by lab class,
 *        hotspot spread, leak point and a swinging wind sector
 *   geo  pin dropping on a map, location flying onto a field photo, GPS watermark + EXIF tag
 *        stamped, batch progress
 *   lab  gas turbine section: generator, shaft, compressor, combustor, turbine, with the flow
 *        coloured by gas temperature and emission puffs leaving the exhaust
 * Nothing here is real data: no site names, coordinates, values or photos.
 * Usage: ToolViz.render(key, label) -> SVG string, or '' for an unknown key.
 */
(function () {
  'use strict';

  var C = {
    ink: '#15181D', ink2: '#4A515C', line: '#D3CBBA', paper: '#FBF9F4', paper2: '#EAE5D8',
    hot: '#D9432B', cold: '#1B5FD1', energy: '#12905C', amber: '#E3A008', teal: '#0E8C92', grey: '#9AA3AD'
  };

  function r(n) { return Math.round(n * 10) / 10; }
  function st(o) { var s = ''; for (var k in o) s += k + ':' + o[k] + ';'; return ' style="' + s + '"'; }
  function d(sec) { return st({ 'animation-delay': r(sec) + 's' }); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function txt(x, y, s, fill, size, anchor) {
    return '<text x="' + x + '" y="' + y + '" fill="' + (fill || C.ink2) + '" font-size="' + (size || 9) + '"' +
      (anchor ? ' text-anchor="' + anchor + '"' : '') + ' class="tv-t">' + s + '</text>';
  }
  function wrap(key, label, defs, body) {
    return '<svg class="tv tv-' + key + '" viewBox="0 0 640 360" role="img" aria-label="' + label + '" focusable="false">' +
      '<defs>' + defs + '</defs>' + body + '</svg>';
  }

  // ------------------------------------------------------------ air: monitoring dashboard
  function air(label) {
    var defs =
      '<pattern id="tvAirGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="' + C.paper2 + '"/></pattern>' +
      '<linearGradient id="tvAirCone" x1="0" x2="1"><stop offset="0" stop-color="' + C.amber + '" stop-opacity=".55"/><stop offset="1" stop-color="' + C.amber + '" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="tvAirArea" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + C.energy + '" stop-opacity=".28"/><stop offset="1" stop-color="' + C.energy + '" stop-opacity="0"/></linearGradient>';
    var b = '<rect width="640" height="360" fill="' + C.paper + '"/><rect width="640" height="200" fill="url(#tvAirGrid)"/>';

    // sea, land strip and soil face
    b += '<rect x="0" y="168" width="640" height="28" fill="#DEE8FA"/>' +
      '<path d="M0 176h640" stroke="#C3D5F3" stroke-dasharray="14 10" class="tv-air-wave"/>' +
      '<path d="M30 164h440l-12 14H18z" fill="#CFE0B8" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<path d="M18 178h440v10H18z" fill="#D8B77A" stroke="' + C.ink + '" stroke-width="1.2"/>';
    // dispersion cone from the main stack
    b += '<path d="M166 92L400 58V134Z" fill="url(#tvAirCone)" class="tv-air-cone"/>' +
      '<path d="M166 92L400 74M166 92L400 116" stroke="' + C.amber + '" stroke-dasharray="3 5" opacity=".6"/>';
    // tanks
    [70, 108].forEach(function (x) {
      b += '<path d="M' + (x - 16) + ' 152v10a16 5 0 0 0 32 0v-10" fill="#E9D2B0" stroke="' + C.ink + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + x + '" cy="152" rx="16" ry="5" fill="#F3E2C6" stroke="' + C.ink + '" stroke-width="1.2"/>';
    });
    // main stack with red bands, second stack, process buildings
    b += '<rect x="160" y="92" width="12" height="74" fill="#fff" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="160" y="98" width="12" height="7" fill="' + C.hot + '"/><rect x="160" y="114" width="12" height="7" fill="' + C.hot + '"/>' +
      '<rect x="330" y="108" width="9" height="58" fill="#fff" stroke="' + C.ink + '" stroke-width="1.2"/><rect x="330" y="114" width="9" height="5" fill="' + C.hot + '"/>' +
      '<rect x="186" y="142" width="26" height="22" fill="#5B6B7D" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="214" y="148" width="18" height="16" fill="#8796A6" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="350" y="146" width="30" height="18" fill="#E2E6EA" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="384" y="150" width="20" height="14" fill="' + C.cold + '" stroke="' + C.ink + '" stroke-width="1.2"/>';
    // flare tower and flame
    b += '<path d="M262 164L272 82L282 164M265 140h14M267 118h10M269 98h6M265 140l12-22M267 118l8-20" fill="none" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<g class="tv-flame"><path d="M272 82c-8-6-6-16 0-24c6 8 8 18 0 24z" fill="' + C.amber + '"/><path d="M272 80c-4-4-3-9 0-13c3 4 4 9 0 13z" fill="' + C.hot + '"/></g>';
    // offshore platform
    b += '<path d="M512 128v62M532 128v62M572 128v62M592 128v62" stroke="' + C.ink + '" stroke-width="1.6"/>' +
      '<path d="M512 150l20 20M532 150l-20 20M572 150l20 20M592 150l-20 20" stroke="' + C.ink + '" stroke-width=".8"/>' +
      '<rect x="500" y="120" width="104" height="9" fill="#F2C14E" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="512" y="108" width="34" height="12" fill="#E2E6EA" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<path d="M566 120l10-50l10 50M569 104h14M572 88h8" fill="none" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="588" y="100" width="7" height="20" fill="#fff" stroke="' + C.ink + '" stroke-width="1.2"/>';
    // plumes
    [[166, 90, 0], [334, 106, 1.3], [591, 98, 2.4]].forEach(function (p) {
      for (var i = 0; i < 4; i++) b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#C9CFD7" class="tv-puff"' + d(-(p[2] + i * 1.25)) + '/>';
    });
    // monitoring points being checked one after another
    [[92, 132], [200, 120], [300, 128], [368, 124], [440, 140], [530, 92], [612, 112]].forEach(function (p, i) {
      b += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="none" stroke="' + C.energy + '" stroke-width="2" class="tv-ring"' + d(i * 0.9) + '/>' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6.5" fill="#fff" stroke="' + C.ink + '" stroke-width="1.4"/>' +
        '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.6" fill="' + C.energy + '" class="tv-check"' + d(i * 0.9) + '/>';
    });

    // KPI tiles with meters
    var kpi = [['POINTS', C.ink, '#fff', 1], ['DONE', C.energy, C.energy, .82], ['QUEUED', C.amber, C.amber, .4], ['FAILED', C.hot, C.hot, .08]];
    kpi.forEach(function (k, i) {
      var x = 20 + i * 113, dark = i === 0;
      b += '<rect x="' + x + '" y="212" width="105" height="40" rx="8" fill="' + (dark ? C.ink : '#fff') + '" stroke="' + (dark ? C.ink : C.line) + '" stroke-width="1.2"/>' +
        txt(x + 10, 228, k[0], dark ? '#C9CFD7' : C.ink2, 8.5) +
        '<rect x="' + (x + 10) + '" y="236" width="85" height="5" rx="2.5" fill="' + (dark ? '#2C333C' : C.paper2) + '"/>' +
        '<rect x="' + (x + 10) + '" y="236" width="' + r(85 * k[3]) + '" height="5" rx="2.5" fill="' + k[2] + '" class="tv-meter"' + d(0.2 + i * 0.25) + '/>';
    });
    // S-curve chart
    b += '<rect x="20" y="260" width="445" height="88" rx="8" fill="#fff" stroke="' + C.line + '" stroke-width="1.2"/>' +
      txt(32, 276, 'S-CURVE · PLAN vs ACTUAL', C.ink, 8.5) +
      '<path d="M40 338H450M40 338V284" stroke="' + C.line + '"/>' +
      '<path d="M40 336C150 334 230 300 300 292S420 284 450 283" fill="none" stroke="' + C.cold + '" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      '<path d="M40 337L80 336L120 334L150 329L190 318L230 306L262 304L300 300L340 298L372 291V338H40Z" fill="url(#tvAirArea)" class="tv-area"/>' +
      '<path d="M40 337L80 336L120 334L150 329L190 318L230 306L262 304L300 300L340 298L372 291" fill="none" stroke="' + C.energy + '" stroke-width="2.4" pathLength="100" stroke-dasharray="100" class="tv-draw"/>' +
      '<path d="M372 270V338" stroke="' + C.amber + '" stroke-dasharray="3 3"/>' + txt(376, 278, 'TODAY', C.amber, 8) +
      '<circle cx="372" cy="291" r="3.5" fill="' + C.energy + '" class="tv-dot"/>';
    // status donut
    b += '<rect x="476" y="212" width="144" height="136" rx="8" fill="#fff" stroke="' + C.line + '" stroke-width="1.2"/>' +
      txt(488, 228, 'STATUS', C.ink, 8.5) +
      '<circle cx="548" cy="290" r="36" fill="none" stroke="' + C.paper2 + '" stroke-width="10"/>' +
      '<circle cx="548" cy="290" r="36" fill="none" stroke="' + C.energy + '" stroke-width="10" pathLength="100" stroke-dasharray="78 100" transform="rotate(-90 548 290)" class="tv-donut"/>' +
      '<circle cx="548" cy="290" r="36" fill="none" stroke="' + C.amber + '" stroke-width="10" pathLength="100" stroke-dasharray="12 100" stroke-dashoffset="-78" transform="rotate(-90 548 290)" class="tv-donut2"/>' +
      '<circle cx="548" cy="290" r="18" fill="' + C.energy + '" opacity=".12" class="tv-core"/>';
    return wrap('air', label, defs, b);
  }

  // ------------------------------------------------------------ oil: sampling & lab spread map
  function oil(label) {
    var defs =
      '<pattern id="tvOilTree" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#5F8A57"/><circle cx="4" cy="4" r="3.4" fill="#6F9C63"/><circle cx="11" cy="10" r="3" fill="#517A4A"/><circle cx="11" cy="3" r="1.6" fill="#7DAA6D"/></pattern>' +
      '<radialGradient id="tvOilHot"><stop offset="0" stop-color="' + C.hot + '" stop-opacity=".85"/><stop offset=".45" stop-color="#F2A33A" stop-opacity=".55"/><stop offset="1" stop-color="#F2D33A" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="tvOilLegend" x1="0" x2="1"><stop offset="0" stop-color="#2E9E68"/><stop offset=".35" stop-color="#E8D23A"/><stop offset=".65" stop-color="' + C.hot + '"/><stop offset="1" stop-color="#5E1F6B"/></linearGradient>' +
      '<linearGradient id="tvOilScan" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>';
    var b = '<rect width="640" height="360" fill="#A9C2BC"/>';
    for (var w = 0; w < 6; w++) b += '<path d="M-40 ' + (40 + w * 58) + 'q20-6 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0" fill="none" stroke="#C4D7D1" stroke-width="1.4" class="tv-ripple"' + d(-w * 0.7) + '/>';
    // mangrove land and a small island
    b += '<path d="M330 0H640V360H560C520 320 500 268 462 236C428 208 410 150 376 112C350 84 322 40 330 0Z" fill="url(#tvOilTree)"/>' +
      '<path d="M96 196c20-14 52-10 64 6c10 14-8 30-30 30c-26 0-48-20-34-36z" fill="url(#tvOilTree)" opacity=".9"/>';
    // jetties
    b += '<path d="M0 92H92V120M60 92V60H112M0 300H150M120 300V330" fill="none" stroke="#8A7B66" stroke-width="5"/>' +
      '<path d="M520 300L610 250M560 278V318" fill="none" stroke="#8A7B66" stroke-width="5"/>';

    // grid quad (bilinear), cells, hotspots, points
    var A = [196, 62], B = [420, 88], Cq = [400, 300], D = [156, 282];
    function P(u, v) { return [lerp(lerp(A[0], B[0], u), lerp(D[0], Cq[0], u), v), lerp(lerp(A[1], B[1], u), lerp(D[1], Cq[1], u), v)]; }
    b += '<path d="M' + A + 'L' + B + 'L' + Cq + 'L' + D + 'Z" fill="#12905C" fill-opacity=".22" stroke="#fff" stroke-width="1.6"/>';
    for (var g = 1; g < 4; g++) {
      var p1 = P(g / 4, 0), p2 = P(g / 4, 1), p3 = P(0, g / 4), p4 = P(1, g / 4);
      b += '<path d="M' + p1.map(r) + 'L' + p2.map(r) + 'M' + p3.map(r) + 'L' + p4.map(r) + '" stroke="#fff" stroke-opacity=".7"/>';
    }
    var hot = [[0.55, 0.7, 70], [0.45, 0.9, 50], [0.85, 0.55, 40], [0.3, 0.35, 30]];
    hot.forEach(function (h, i) {
      var c = P(h[0], h[1]);
      b += '<circle cx="' + r(c[0]) + '" cy="' + r(c[1]) + '" r="' + h[2] + '" fill="url(#tvOilHot)" class="tv-hot"' + d(-i * 1.1) + '/>';
    });
    // wind sector from the leak point
    var L = P(0.55, 1.08);
    b += '<g class="tv-wind"' + st({ 'transform-origin': r(L[0]) + 'px ' + r(L[1]) + 'px' }) + '>' +
      '<path d="M' + r(L[0]) + ' ' + r(L[1]) + 'L' + r(L[0] - 130) + ' ' + r(L[1] - 200) + 'A240 240 0 0 1 ' + r(L[0] + 130) + ' ' + r(L[1] - 200) + 'Z" fill="#fff" fill-opacity=".1" stroke="#fff" stroke-dasharray="5 5" stroke-opacity=".8"/>' +
      '<path d="M' + r(L[0]) + ' ' + r(L[1] - 10) + 'V' + r(L[1] - 220) + '" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" class="tv-flow"/>' +
      '<path d="M' + r(L[0] - 9) + ' ' + r(L[1] - 206) + 'L' + r(L[0]) + ' ' + r(L[1] - 224) + 'L' + r(L[0] + 9) + ' ' + r(L[1] - 206) + 'Z" fill="#fff"/></g>';
    var cls = function (u, v) {
      var best = 0;
      hot.forEach(function (h) { var dd = Math.hypot(u - h[0], (v - h[1]) * 0.8); best = Math.max(best, (h[2] / 70) * Math.max(0, 1 - dd / 0.32)); });
      return best > 0.55 ? 'r' : best > 0.25 ? 'a' : 'g';
    };
    var zc = { g: C.energy, a: C.amber, r: C.hot };
    for (var v = 0; v < 4; v++) for (var u = 0; u < 4; u++) {
      var uu = (u + 0.5) / 4, vv = (v + 0.5) / 4, c = P(uu, vv), z = cls(uu, vv);
      b += '<circle cx="' + r(c[0]) + '" cy="' + r(c[1]) + '" r="6.5" fill="' + zc[z] + '" stroke="#fff" stroke-width="2" class="tv-pt tv-pt-' + z + '"' + d(0.4 + ((u * 5 + v * 3) % 16) * 0.32) + '/>';
    }
    // leak marker
    b += '<circle cx="' + r(L[0]) + '" cy="' + r(L[1]) + '" r="10" fill="none" stroke="' + C.hot + '" stroke-width="2.4" class="tv-ring tv-ring-hot"/>' +
      '<path d="M' + r(L[0]) + ' ' + r(L[1] - 9) + 'l9 15h-18z" fill="' + C.hot + '" stroke="#fff" stroke-width="1.6"/>' +
      '<rect x="' + r(L[0] + 14) + '" y="' + r(L[1] - 8) + '" width="40" height="15" rx="3" fill="' + C.hot + '"/>' + txt(r(L[0] + 34), r(L[1] + 3), 'LEAK', '#fff', 8.5, 'middle');
    // scan sweep (drone basemap refresh)
    b += '<rect x="-80" y="0" width="80" height="360" fill="url(#tvOilScan)" class="tv-scan"/>';
    // legend and scale
    b += '<rect x="16" y="318" width="236" height="30" rx="6" fill="#fff" fill-opacity=".92"/>' +
      '<rect x="26" y="326" width="160" height="7" rx="3.5" fill="url(#tvOilLegend)"/>' +
      txt(26, 343, 'LOW', C.ink2, 7.5) + txt(186, 343, 'HIGH', C.ink2, 7.5, 'end') +
      '<circle cx="204" cy="330" r="4" fill="' + C.grey + '" stroke="#fff"/>' + txt(212, 333, 'TO LAB', C.ink2, 7.5) +
      '<path d="M500 340h100M500 336v8M550 338v4M600 336v8" stroke="#fff" stroke-width="1.6"/>';
    return wrap('oil', label, defs, b);
  }

  // ------------------------------------------------------------ geo: geotag & watermark studio
  function geo(label) {
    var defs =
      '<clipPath id="tvGeoMap"><rect x="20" y="20" width="230" height="180" rx="10"/></clipPath>' +
      '<clipPath id="tvGeoPhoto"><rect x="344" y="44" width="210" height="262" rx="4"/></clipPath>' +
      '<linearGradient id="tvGeoSky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8FB9E3"/><stop offset="1" stop-color="#EAF2F9"/></linearGradient>' +
      '<pattern id="tvGeoDots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#3A414B"/></pattern>';
    var b = '<rect width="640" height="360" fill="#F4F1EA"/>';
    // map panel
    b += '<g clip-path="url(#tvGeoMap)"><rect x="20" y="20" width="230" height="180" fill="#B5D3EA"/>' +
      '<path d="M100 20C112 60 96 90 120 116C140 138 130 170 150 200H250V20Z" fill="#F3E7B8"/>' +
      '<path d="M20 20H56C60 70 44 120 60 200H20Z" fill="#F3E7B8"/>' +
      '<path d="M118 112C150 108 170 116 210 110" fill="none" stroke="#B5D3EA" stroke-width="7"/>' +
      '<path d="M178 120C186 140 176 160 190 176" fill="none" stroke="#B5D3EA" stroke-width="5"/>' +
      '<path d="M20 70H250M20 140H250M90 20V200M170 20V200" stroke="#fff" stroke-opacity=".35"/></g>' +
      '<rect x="20" y="20" width="230" height="180" rx="10" fill="none" stroke="' + C.ink + '" stroke-width="1.2"/>' +
      '<rect x="30" y="30" width="20" height="38" rx="4" fill="#fff" stroke="' + C.line + '"/><path d="M35 40h10M40 35v10M35 58h10" stroke="' + C.ink + '" stroke-width="1.6"/>';
    // crosshair + pin drop
    b += '<circle cx="126" cy="118" r="8" fill="none" stroke="' + C.hot + '" stroke-width="1.6" class="tv-ring tv-ring-hot"/>' +
      '<ellipse cx="126" cy="120" rx="7" ry="2.5" fill="#000" opacity=".25" class="tv-pin-shadow"/>' +
      '<g class="tv-pin"><path d="M126 118c-9-12-13-17-13-23a13 13 0 0 1 26 0c0 6-4 11-13 23z" fill="' + C.cold + '" stroke="' + C.ink + '" stroke-width="1.2"/><circle cx="126" cy="95" r="4.5" fill="#fff"/></g>';
    // mini calendar
    b += '<rect x="20" y="214" width="118" height="126" rx="10" fill="#fff" stroke="' + C.line + '" stroke-width="1.2"/>' + txt(30, 230, 'DATE', C.ink, 8.5);
    for (var i = 0; i < 35; i++) {
      var cx = 30 + (i % 7) * 15, cy = 238 + Math.floor(i / 7) * 19;
      b += '<rect x="' + cx + '" y="' + cy + '" width="11" height="13" rx="2" fill="' + C.paper2 + '"/>';
    }
    b += '<rect x="88" y="311" width="13" height="15" rx="3" fill="none" stroke="' + C.hot + '" stroke-width="1.8" class="tv-day"/>';
    // CSV rows scanned one by one
    b += '<rect x="148" y="214" width="102" height="126" rx="10" fill="#fff" stroke="' + C.line + '" stroke-width="1.2"/>' + txt(158, 230, 'CSV · BATCH', C.ink, 8.5);
    for (var j = 0; j < 6; j++) {
      var y = 240 + j * 16;
      b += '<rect x="156" y="' + (y - 2) + '" width="86" height="14" rx="3" fill="' + C.amber + '" fill-opacity=".22" opacity="0" class="tv-row"' + d(j * 0.75) + '/>' +
        '<rect x="160" y="' + (y + 3) + '" width="22" height="4" rx="2" fill="' + C.ink2 + '"/><rect x="188" y="' + (y + 3) + '" width="' + (26 + (j * 7) % 20) + '" height="4" rx="2" fill="' + C.line + '"/>';
    }
    // preview frame
    b += '<rect x="266" y="20" width="354" height="320" rx="10" fill="#1E2329"/><rect x="266" y="20" width="354" height="320" rx="10" fill="url(#tvGeoDots)" opacity=".5"/>' +
      '<path d="M278 34v-6h6M608 34v-6h-6M278 326v6h6M608 326v6h-6" fill="none" stroke="#6B7684"/>';
    // stack of photos behind
    b += '<rect x="352" y="52" width="210" height="262" rx="4" fill="#4A515C" transform="rotate(5 457 183)" class="tv-card2"/>' +
      '<rect x="348" y="48" width="210" height="262" rx="4" fill="#6B7684" transform="rotate(-3 453 179)" class="tv-card1"/>';
    // front photo: abstract field scene
    b += '<g class="tv-photo"><g clip-path="url(#tvGeoPhoto)"><rect x="344" y="44" width="210" height="262" fill="url(#tvGeoSky)"/>' +
      '<circle cx="512" cy="88" r="16" fill="#FFE3A0"/>' +
      '<path d="M344 196C390 160 430 176 470 160C500 150 530 166 554 158V306H344Z" fill="#8DAA7B"/>' +
      '<path d="M344 230C400 214 470 226 554 210V306H344Z" fill="#6F8F63"/>' +
      '<rect x="344" y="214" width="210" height="16" fill="#9AA6B2" stroke="#4A515C"/>' +
      '<rect x="416" y="206" width="10" height="32" fill="#7D8895" stroke="#4A515C"/><rect x="470" y="206" width="10" height="32" fill="#7D8895" stroke="#4A515C"/>' +
      '<path d="M448 214v-22" stroke="#4A515C" stroke-width="3"/><circle cx="448" cy="188" r="10" fill="none" stroke="' + C.hot + '" stroke-width="3"/><path d="M438 188h20M448 178v20" stroke="' + C.hot + '" stroke-width="2"/>' +
      // watermark card
      '<g class="tv-stamp"><rect x="350" y="246" width="198" height="54" rx="3" fill="#000" fill-opacity=".62" stroke="#fff" stroke-opacity=".5" stroke-dasharray="2 2"/>' +
      '<rect x="355" y="251" width="44" height="44" fill="#B5D3EA"/><path d="M372 251C376 270 370 280 380 295H399V251Z" fill="#F3E7B8"/>' +
      '<path d="M380 274c-3.5-4.5-5-6.5-5-9a5 5 0 0 1 10 0c0 2.5-1.5 4.5-5 9z" fill="' + C.hot + '"/>' +
      '<rect x="406" y="256" width="96" height="6" rx="2" fill="#fff"/><rect x="530" y="255" width="12" height="4" fill="' + C.hot + '"/><rect x="530" y="259" width="12" height="4" fill="#fff"/>' +
      '<rect x="406" y="268" width="128" height="3.5" rx="1.5" fill="#fff" opacity=".7"/>' +
      '<rect x="406" y="276" width="110" height="3.5" rx="1.5" fill="#fff" opacity=".7"/>' +
      '<rect x="406" y="284" width="90" height="3.5" rx="1.5" fill="#fff" opacity=".7"/></g></g>' +
      '<rect x="344" y="44" width="210" height="262" rx="4" fill="#fff" class="tv-flash"/>' +
      // EXIF chip
      '<g class="tv-exif"><rect x="482" y="54" width="64" height="18" rx="9" fill="' + C.energy + '"/>' + txt(514, 66, 'EXIF · GPS', '#fff', 8, 'middle') + '</g></g>';
    // location flying from map pin to the photo
    b += '<circle r="5" fill="' + C.hot + '" stroke="#fff" stroke-width="1.6" class="tv-fly"' + st({ 'offset-path': "path('M126 96C200 40 300 120 377 272')" }) + '/>';
    // batch progress
    b += txt(286, 327, 'BATCH', '#A9B0BA', 8) +
      '<rect x="322" y="321" width="280" height="6" rx="3" fill="#3A414B"/><rect x="322" y="321" width="280" height="6" rx="3" fill="' + C.amber + '" class="tv-batch"/>';
    return wrap('geo', label, defs, b);
  }

  // ------------------------------------------------------------ lab: gas turbine & emissions
  function lab(label) {
    var defs =
      '<radialGradient id="tvLabBg" cx=".6" cy=".45" r=".8"><stop offset="0" stop-color="#1D2A45"/><stop offset="1" stop-color="#0B1120"/></radialGradient>' +
      '<pattern id="tvLabDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#2A3753"/></pattern>' +
      '<linearGradient id="tvLabSteel" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6E7886"/><stop offset=".45" stop-color="#D6DCE4"/><stop offset="1" stop-color="#5A6472"/></linearGradient>' +
      '<radialGradient id="tvLabFire"><stop offset="0" stop-color="#FFF6DA"/><stop offset=".35" stop-color="#FFB347" stop-opacity=".9"/><stop offset=".7" stop-color="#FF5A2F" stop-opacity=".35"/><stop offset="1" stop-color="#FF5A2F" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="tvLabTemp" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stop-color="#2E5BFF"/><stop offset=".3" stop-color="#36C5F0"/><stop offset=".5" stop-color="#7FD36A"/><stop offset=".7" stop-color="#FFD23F"/><stop offset=".85" stop-color="#FF7A2F"/><stop offset="1" stop-color="#FFF1E0"/></linearGradient>';
    var b = '<rect width="640" height="360" fill="url(#tvLabBg)"/><rect width="640" height="360" fill="url(#tvLabDots)"/>';
    // legend: species
    var sp = [['NOx', '#FF8A3D'], ['CO', '#E8457A'], ['CO₂', '#AAB4C3'], ['CH₄', '#3FC28A'], ['PM', '#6B7684']];
    sp.forEach(function (s, i) { b += '<circle cx="' + (34 + i * 50) + '" cy="34" r="4" fill="' + s[1] + '"/>' + txt(42 + i * 50, 37.5, s[0], '#C9D2DF', 9.5); });
    b += txt(30, 64, 'FUEL → SHAFT POWER → STACK', '#FF9D57', 9);
    // generator with rolling stripes
    b += '<rect x="64" y="128" width="88" height="104" rx="6" fill="url(#tvLabSteel)"/>';
    for (var g = 0; g < 7; g++) b += '<path d="M' + (80 + g * 9) + ' 132V228" stroke="#fff" stroke-opacity=".28" stroke-dasharray="8 14" class="tv-roll"/>';
    b += '<rect x="60" y="124" width="12" height="112" rx="4" fill="#2F9E6E"/><rect x="144" y="124" width="12" height="112" rx="4" fill="#2F9E6E"/>';
    // shaft
    b += '<rect x="156" y="174" width="140" height="12" fill="url(#tvLabSteel)"/><path d="M158 180H294" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="4 7" class="tv-shaft"/>';
    // casing: compressor (converging) -> combustor -> turbine (diverging)
    b += '<path d="M292 122L432 152L484 150L590 112L600 112V248L590 248L484 210L432 208L292 238Z" fill="#9FB0C8" fill-opacity=".1" stroke="#B4C3D9" stroke-opacity=".55" stroke-width="1.4"/>' +
      '<rect x="292" y="168" width="300" height="24" rx="4" fill="#4A5568" fill-opacity=".7"/>';
    // compressor blade rows: blue, warming slightly toward the exit
    var comp = ['#2E5BFF', '#2F6BFF', '#2F7CF8', '#318CF2', '#339CEC', '#35ACE8', '#36BBE4', '#38C6E0', '#3CCFDC', '#41D6D4'];
    comp.forEach(function (col, i) {
      var x = 302 + i * 13, top = lerp(126, 152, (x - 292) / 140), bot = 360 - top;
      b += '<path d="M' + x + ' ' + r(top + 3) + 'V167M' + x + ' 193V' + r(bot - 3) + '" stroke="' + col + '" stroke-width="5" stroke-dasharray="4 3" class="tv-blade"' + d(-i * 0.05) + '/>';
    });
    // combustor can + flame
    b += '<rect x="440" y="136" width="36" height="16" rx="4" fill="#3A4660" stroke="#B4C3D9" stroke-opacity=".6"/>' +
      '<circle cx="458" cy="180" r="44" fill="url(#tvLabFire)" class="tv-fire"/>' +
      '<circle cx="458" cy="142" r="14" fill="url(#tvLabFire)" class="tv-fire"' + d(-0.4) + '/>';
    // turbine blade rows: hot to cooler as the gas expands
    var turb = ['#FF7A2F', '#FFA23A', '#E8D23A', '#A8D84E', '#5FCB8A', '#3FB8C8'];
    turb.forEach(function (col, i) {
      var x = 494 + i * 16, top = lerp(150, 114, (x - 484) / 106), bot = 360 - top;
      b += '<path d="M' + x + ' ' + r(top + 3) + 'V167M' + x + ' 193V' + r(bot - 3) + '" stroke="' + col + '" stroke-width="6" stroke-dasharray="5 3" class="tv-blade tv-blade-t"' + d(-i * 0.04) + '/>';
    });
    // gas particles flowing through, coloured by temperature
    var lanes = [-26, -20, -14, 14, 20, 26];
    for (var p = 0; p < 30; p++) {
      b += '<circle cx="284" cy="' + (180 + lanes[p % 6]) + '" r="' + (2 + (p % 3) * 0.6) + '" class="tv-gas"' + d(-(p * 0.137 % 3.4)) + '/>';
    }
    // exhaust emission puffs
    sp.forEach(function (s, i) {
      for (var e = 0; e < 2; e++) b += '<circle cx="604" cy="' + (166 + i * 7) + '" r="5" fill="' + s[1] + '" class="tv-emit"' + d(-(i * 0.55 + e * 1.4)) + '/>';
    });
    // section labels
    [['COMPRESSOR', 362], ['COMBUSTOR', 458], ['TURBINE', 540], ['GENERATOR', 108]].forEach(function (l) {
      b += '<path d="M' + l[1] + ' 262v8" stroke="#56627A"/>' + txt(l[1], 284, l[0], '#8B97AB', 8.5, 'middle');
    });
    // temperature legend
    b += '<rect x="560" y="290" width="66" height="58" rx="8" fill="#0F1729" stroke="#2A3753"/>' + txt(570, 304, 'GAS T', '#C9D2DF', 8) +
      '<rect x="571" y="310" width="7" height="32" rx="2" fill="url(#tvLabTemp)"/>' + txt(584, 316, 'HOT', '#8B97AB', 7.5) + txt(584, 341, 'COOL', '#8B97AB', 7.5);
    return wrap('lab', label, defs, b);
  }

  var MAP = { air: air, oil: oil, geo: geo, lab: lab };
  window.ToolViz = {
    has: function (key) { return !!MAP[key]; },
    render: function (key, label) { return MAP[key] ? MAP[key](label || '') : ''; }
  };
})();
