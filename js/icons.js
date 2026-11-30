/* ============================================================
 * 学脉 XueMai · 单色线性图标库(monoline SVG)
 * 规范:24 viewBox / stroke=1.8 / currentColor / 无 emoji
 * ============================================================ */
(function (global) {
  "use strict";
  var P = {
    /* 品牌 */
    /* 学段 */
    stagePrimary: '<path d="M12 3v9m0-9 4 2m-4-2L8 5"/><path d="M5 13h14l-1.5 7h-11L5 13Z" stroke-linejoin="round"/>',
    stageJunior: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.5-5.5 2 2-5.5 5.5-2Z" stroke-linejoin="round"/>',
    stageSenior: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/>',
    stageUniversity: '<path d="m2 9.5 10-5 10 5-10 5-10-5Z" stroke-linejoin="round"/><path d="M6.5 12v4.5c3 2.6 8 2.6 11 0V12"/><path d="M21.5 10v5"/>',
    /* 科目 */
    chinese: '<path d="M20.2 12.2a6 6 0 0 0-8.5-8.5L5 10.5V19h8.5l6.7-6.8Z" stroke-linejoin="round"/><path d="M16 8 2 22"/><path d="M17.5 15H9"/>',
    math: '<path d="M18 6V4H6l6.5 8L6 20h12v-2"/>',
    english: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 3.5 9 14 14 0 0 1-3.5 9 14 14 0 0 1-3.5-9A14 14 0 0 1 12 3Z"/>',
    physics: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/>',
    chemistry: '<path d="M10 2.5v6L4.7 18a2 2 0 0 0 1.8 3h11a2 2 0 0 0 1.8-3L14 8.5v-6" stroke-linejoin="round"/><path d="M8.5 2.5h7"/><path d="M7 15.5h10"/>',
    biology: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10Z" stroke-linejoin="round"/><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12"/>',
    history: '<path d="M3 21.5h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2.5 3.5 7.5h17L12 2.5Z" stroke-linejoin="round"/>',
    geography: '<path d="m9 3.5-6 2.6v15l6-2.6 6 2.6 6-2.6v-15l-6 2.6-6-2.6Z" stroke-linejoin="round"/><path d="M9 3.5v15"/><path d="M15 6.1v15"/>',
    politics: '<path d="M4.5 15.5s1-1 4-1 4.5 2 8 2 3-1 3-1v-12s-1 1-3.5 1-5-2-7.5-2-4 1-4 1v12Z" stroke-linejoin="round"/><path d="M4.5 21.5v-6"/>',
    amath: '<path d="M18 6V4H6l6.5 8L6 20h12v-2"/>',
    lalgebra: '<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M9.2 3.5v17"/><path d="M14.8 3.5v17"/><path d="M3.5 9.2h17"/><path d="M3.5 14.8h17"/>',
    prob: '<path d="M3.5 3.5v17h17"/><path d="M8 16.5v-5"/><path d="M13 16.5V8"/><path d="M18 16.5v-8"/>',
    cphysics: '<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)"/>',
    cenglish: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 3.5 9 14 14 0 0 1-3.5 9 14 14 0 0 1-3.5-9A14 14 0 0 1 12 3Z"/>',
    marx: '<path d="M4.5 19.5A2.5 2.5 0 0 1 7 17h13"/><path d="M7 2.5h13v19H7A2.5 2.5 0 0 1 4.5 19v-14A2.5 2.5 0 0 1 7 2.5Z" stroke-linejoin="round"/>',
    /* 栏目 */
    objectives: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>',
    framework: '<path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" stroke-linejoin="round"/><path d="m3.5 12 8.5 4.5L20.5 12"/><path d="m3.5 16.5 8.5 4.5 8.5-4.5"/>',
    notes: '<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="M8.5 7.5h7"/><path d="M8.5 11h7"/><path d="M8.5 14.5h4.5"/>',
    keypoints: '<circle cx="7.5" cy="16.5" r="4.5"/><path d="m10.7 13.3 9.8-9.8"/><path d="m14.5 9.5 3 3"/><path d="M18 6l2.5 2.5"/>',
    pitfalls: '<path d="M10.3 3.9 1.9 18a2 2 0 0 0 1.7 3h16.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" stroke-linejoin="round"/><path d="M12 9v4.5"/><path d="M12 17h.01"/>',
    examples: '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8l-5.5-5.5Z" stroke-linejoin="round"/><path d="M14 2.5V8h5.5"/><path d="M8.5 13h7"/><path d="M8.5 16.5h7"/>',
    answers: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    analogies: '<path d="M10 13.5a5 5 0 0 0 7.5.5l2.5-2.5a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 10.5a5 5 0 0 0-7.5-.5L4 12.5a5 5 0 0 0 7 7l1.5-1.5"/>',
    hints: '<path d="M9.5 18h5"/><path d="M10.5 21.5h3"/><path d="M12 2.5a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-.7c0-.8.4-1.6 1-2.1a7 7 0 0 0-4-12.7Z" stroke-linejoin="round"/>',
    practices: '<path d="M13 2.5 3.5 14H11l-1 7.5L19.5 10H12l1-7.5Z" stroke-linejoin="round"/>',
    game: '<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.5"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="1.5"/><rect x="13" y="13" width="7.5" height="7.5" rx="1.5"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="1.5"/>',
    /* UI */
    search: '<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.8-4.8"/>',
    plus: '<path d="M5.5 12h13"/><path d="M12 5.5v13"/>',
    download: '<path d="M20.5 15.5v3a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-3"/><path d="m7 11 5 5 5-5"/><path d="M12 16V3.5"/>',
    upload: '<path d="M20.5 15.5v3a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-3"/><path d="m7 8 5-5 5 5"/><path d="M12 3v12.5"/>',
    reset: '<path d="M3.5 7.5v6h6"/><path d="M20.5 17a8.5 8.5 0 0 0-14.6-7.3L3.5 13.5"/>',
    edit: '<path d="M17 3.5a2.6 2.6 0 1 1 3.7 3.7L8 20 3 21.2 4.2 16.2 17 3.5Z" stroke-linejoin="round"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    close: '<path d="M18 6 6 18"/><path d="M6 6l12 12"/>',
    external: '<path d="M15 3.5h5.5V9"/><path d="M10.5 13.5 20.5 3.5"/><path d="M18 13.5v5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
    book: '<path d="M2.5 3.5h6a4 4 0 0 1 4 4v14a3.5 3.5 0 0 0-3.5-3h-6.5v-15Z" stroke-linejoin="round"/><path d="M21.5 3.5h-6a4 4 0 0 0-4 4v14a3.5 3.5 0 0 1 3.5-3h6.5v-15Z" stroke-linejoin="round"/>',
    list: '<path d="M8.5 6.5h12"/><path d="M8.5 12h12"/><path d="M8.5 17.5h12"/><path d="M4 6.5h.01"/><path d="M4 12h.01"/><path d="M4 17.5h.01"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.2-2.7a1.2 1.2 0 0 1 1.6 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1v7Z"/><path d="m9 12 2 2 4-4.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    building: '<rect x="4.5" y="3.5" width="15" height="17.5" rx="1"/><path d="M9 21v-4h6v4"/><path d="M8.5 7.5h2"/><path d="M13.5 7.5h2"/><path d="M8.5 11.5h2"/><path d="M13.5 11.5h2"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" stroke-linejoin="round"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>'
  };
  function icon(name, size) {
    var body = P[name] || P.list;
    var s = size || 16;
    return '<svg class="xm-i" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }
  global.XMIcon = icon;
  global.XMIconMap = P;
})(window);
