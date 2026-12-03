/* =========================================================
   BUILD – sinh index.html từ data/site-data.js
   Chạy:  node build/build.js   (hoặc bấm đúp build.bat)
   Kết quả: index.html, robots.txt, sitemap.xml (nếu có siteUrl)
   ========================================================= */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const rel = p => path.join(ROOT, p);

/* ---------- Đọc dữ liệu ---------- */
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(rel('data/site-data.js'), 'utf8'), ctx, { filename: 'site-data.js' });
const D = ctx.window.SITE_DATA;
if (!D) throw new Error('Không đọc được window.SITE_DATA trong data/site-data.js');

const C = D.contact;
const PHONES = C.phones || [];
const P1 = PHONES[0] || { number: '', display: '' };
const SITE = (D.seo.siteUrl || '').replace(/\/+$/, '');
const abs = p => (SITE ? `${SITE}/${p.replace(/^\//, '')}` : p);
const ZALO = C.zalo ? `https://zalo.me/${C.zalo}` : '';

/* ---------- Tiện ích ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const map = (arr, fn) => (arr || []).map(fn).join('');
const warnings = [];

// Lấy kích thước ảnh JPEG/PNG/SVG để tránh giật bố cục khi tải (tốt cho SEO – CLS)
const sizeCache = {};
function imgSize(src) {
  if (sizeCache[src]) return sizeCache[src];
  const file = rel(src);
  if (!fs.existsSync(file)) { warnings.push(`Không tìm thấy file: ${src}`); return (sizeCache[src] = null); }
  const b = fs.readFileSync(file);
  let r = null;
  if (b[0] === 0xFF && b[1] === 0xD8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xFF) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xC0 && m <= 0xCF && ![0xC4, 0xC8, 0xCC].includes(m)) { r = { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) }; break; }
      i += 2 + b.readUInt16BE(i + 2);
    }
  } else if (b.toString('ascii', 1, 4) === 'PNG') {
    r = { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  }
  return (sizeCache[src] = r);
}
const dims = src => { const s = imgSize(src); return s ? ` width="${s.w}" height="${s.h}"` : ''; };
const img = (src, alt, extra = '') => `<img src="${esc(src)}" alt="${esc(alt)}"${dims(src)} ${extra || 'loading="lazy" decoding="async"'}>`;
const fileCheck = src => { if (!fs.existsSync(rel(src))) warnings.push(`Không tìm thấy file: ${src}`); };

/* ---------- Biểu tượng SVG ---------- */
const sv = (p, fill) => fill
  ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${p}</svg>`
  : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICONS = {
  phone:    sv('<path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/>', true),
  facebook: sv('<path d="M14 8h3V4h-3a4 4 0 00-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/>', true),
  play:     sv('<path d="M8 5v14l11-7z"/>', true),
  chat:     sv('<path d="M21 12a8 8 0 01-11.8 7L4 20l1.1-4.6A8 8 0 1121 12z"/>'),
  menu:     sv('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close:    sv('<path d="M6 6l12 12M18 6L6 18"/>'),
  arrow:    sv('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  up:       sv('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  plus:     sv('<path d="M12 5v14M5 12h14"/>'),
  tick:     sv('<path d="M20 6L9 17l-5-5"/>'),
  pin:      sv('<path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  users:    sv('<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/><path d="M16 3.1a4 4 0 010 7.8M21 21v-2a4 4 0 00-3-3.9"/>'),
  userPlus: sv('<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/><path d="M19 8v6M22 11h-6"/>'),
  clock:    sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  shield:   sv('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>'),
  check:    sv('<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>'),
  tool:     sv('<path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.8-3.8a6 6 0 01-7.9 7.9l-6.9 6.9a2.1 2.1 0 01-3-3l6.9-6.9a6 6 0 017.9-7.9z"/>'),
  money:    sv('<path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/>'),
  factory:  sv('<path d="M2 20h20M4 20V9l5 3V9l5 3V9l5 3v8"/>'),
  building: sv('<path d="M2 20h20M6 20V8l6-4 6 4v12M10 20v-5h4v5"/>'),
  hotel:    sv('<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 6h.01M15 6h.01M9 10h.01M15 10h.01M9 14h.01M15 14h.01M10 22v-4h4v4"/>'),
  school:   sv('<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
  home:     sv('<path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>'),
  glass:    sv('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 14l4-4M11 16l5-5"/>'),
  broom:    sv('<path d="M19 3l-7 7"/><path d="M12 10l2 2-2.5 7.5c-3 .5-6-.5-8.5-3L10 10z"/><path d="M7 17l1.5-2.5M10 18.5l1-2.5"/>'),
  star:     sv('<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>')
};
const icon = n => ICONS[n] || ICONS.star;

/* ---------- Các khối giao diện ---------- */
const phoneLinks = cls => map(PHONES, p => `<a class="${cls}" href="tel:${esc(p.number)}">${icon('phone')}<span>${esc(p.display)}</span></a>`);

const logo = `
      <a href="#top" class="logo" aria-label="${esc(D.brand.name)} – về đầu trang">
        <img class="logo-mark" src="${esc(D.brand.logo)}" alt="" width="46" height="46">
        <span class="logo-text"><b>${esc(D.brand.shortName)}</b><span>${esc(D.brand.tagline)}</span></span>
      </a>`;

const NAV = [
  ['#dich-vu', 'Dịch vụ'], ['#gioi-thieu', 'Giới thiệu'], ['#quy-trinh', 'Quy trình'],
  ['#cong-trinh', 'Công trình'], ['#hoi-dap', 'Hỏi đáp'], ['#lien-he', 'Liên hệ']
];

const header = `
<div class="topbar">
  <div class="container">
    <p>${esc(C.topbarNote)}</p>
    <div class="topbar-links">
      ${map(PHONES, p => `<a href="tel:${esc(p.number)}">${icon('phone')}${esc(p.display)}</a>`)}
      ${C.facebook ? `<a href="${esc(C.facebook)}" target="_blank" rel="noopener">${icon('facebook')}Facebook</a>` : ''}
    </div>
  </div>
</div>

<header class="site-header" id="siteHeader">
  <div class="container header-inner">${logo}
    <nav class="nav" id="nav" aria-label="Menu chính">
      <ul>${map(NAV, ([h, t]) => `<li><a href="${h}">${t}</a></li>`)}</ul>
      <div class="nav-contact">
        <p>Gọi ngay để được tư vấn</p>
        ${phoneLinks('btn btn-green btn-block')}
        ${ZALO ? `<a class="btn btn-zalo btn-block" href="${ZALO}" target="_blank" rel="noopener">${icon('chat')}<span>Nhắn Zalo</span></a>` : ''}
      </div>
    </nav>
    <div class="header-cta">
      <a class="call-pill" href="tel:${esc(P1.number)}">
        <span class="call-ico">${icon('phone')}</span>
        <span class="call-text"><small>Gọi ngay 24/7</small><b>${esc(P1.display)}</b></span>
      </a>
      <button class="menu-toggle" id="menuToggle" aria-label="Mở menu" aria-expanded="false" aria-controls="nav">${icon('menu')}</button>
    </div>
  </div>
</header>
<div class="nav-overlay" id="navOverlay"></div>`;

const H = D.hero;
const hero = `
<section class="hero" id="top">
  <div class="container hero-grid">
    <div class="hero-text">
      <p class="hero-badge"><span class="dot"></span>${esc(H.badge)}</p>
      <h1>${esc(H.titleBefore)}<em>${esc(H.titleHighlight)}</em>${esc(H.titleAfter)}</h1>
      <p class="hero-lead">${esc(H.text)}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="tel:${esc(P1.number)}">${icon('phone')}<span>Gọi ${esc(P1.display)}</span></a>
        <a class="btn btn-ghost btn-lg" href="#lien-he">Nhận báo giá miễn phí ${icon('arrow')}</a>
      </div>
      <ul class="hero-points">${map(H.points, p => `<li>${icon('tick')}${esc(p)}</li>`)}</ul>
    </div>
    <div class="hero-media">
      <div class="hero-img">${img(H.image, H.imageAlt, 'fetchpriority="high" decoding="async"')}</div>
      <div class="float-card fc-1"><span class="fc-ico">${icon('check')}</span><span><b>${esc(H.floatCard.title)}</b><small>${esc(H.floatCard.text)}</small></span></div>
      <div class="float-card fc-2"><span class="fc-ico">${icon('phone')}</span><span><small>Hotline</small>${map(PHONES, p => `<a href="tel:${esc(p.number)}">${esc(p.display)}</a>`)}</span></div>
    </div>
  </div>
  <div class="container">
    <ul class="highlights">${map(D.highlights, h => `
      <li><span class="hl-ico">${icon(h.icon)}</span><span><b>${esc(h.title)}</b><small>${esc(h.text)}</small></span></li>`)}
    </ul>
  </div>
</section>`;

const sectionHead = (o, center = true) => `
    <div class="section-head${center ? ' center' : ''} reveal">
      <p class="eyebrow">${esc(o.eyebrow)}</p>
      <h2>${esc(o.title)}</h2>
      ${o.lead ? `<p class="lead">${esc(o.lead)}</p>` : ''}
    </div>`;

const services = `
<section class="section" id="dich-vu" aria-labelledby="dv-title">
  <div class="container">${sectionHead(D.servicesIntro).replace('<h2>', '<h2 id="dv-title">')}
    <div class="services-grid">${map(D.services, (s, i) => `
      <article class="service reveal">
        <div class="service-img"><div class="si-frame">${img(s.image, s.title)}</div><span class="service-ico">${icon(s.icon)}</span></div>
        <div class="service-body">
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.desc)}</p>
          <ul class="ticks">${map(s.items, it => `<li>${icon('tick')}${esc(it)}</li>`)}</ul>
          <a href="#lien-he" class="link-more" data-service="${i}">Nhận báo giá ${icon('arrow')}</a>
        </div>
      </article>`)}
    </div>
  </div>
</section>`;

const A = D.about;
const about = `
<section class="section section-alt" id="gioi-thieu">
  <div class="container about-grid">
    <div class="about-photos reveal">
      ${map(A.images.slice(0, 3), (im, i) => `<div class="ap ap-${i + 1}">${img(im.src, im.alt)}</div>`)}
      <div class="about-tag">${esc(A.tag)}<small>${esc(A.tagSmall)}</small></div>
    </div>
    <div class="about-text reveal">
      <p class="eyebrow">${esc(A.eyebrow)}</p>
      <h2>${esc(A.title)}</h2>
      <p class="lead">${esc(A.text)}</p>
      <ul class="features">${map(A.features, f => `
        <li><span class="ft-ico">${icon(f.icon)}</span><span><b>${esc(f.title)}</b><small>${esc(f.text)}</small></span></li>`)}
      </ul>
      <a class="btn btn-green" href="tel:${esc(P1.number)}">${icon('phone')}<span>Gọi tư vấn: ${esc(P1.display)}</span></a>
    </div>
  </div>
</section>`;

const process_ = `
<section class="section section-dark" id="quy-trinh">
  <div class="container">${sectionHead(D.process)}
    <ol class="steps">${map(D.process.steps, (s, i) => `
      <li class="step reveal"><span class="step-no">${String(i + 1).padStart(2, '0')}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)}
    </ol>
  </div>
</section>`;

const G = D.gallery;
const usedCats = new Set(G.items.map(i => i.category));
const gallery = `
<section class="section" id="cong-trinh">
  <div class="container">${sectionHead(G)}
    <div class="gallery-tabs" role="tablist" aria-label="Lọc hình ảnh">${map(G.categories.filter(c => c.id === 'all' || usedCats.has(c.id)), (c, i) =>
      `<button type="button" role="tab" aria-selected="${i === 0}" class="${i === 0 ? 'active' : ''}" data-f="${esc(c.id)}">${esc(c.label)}</button>`)}
    </div>
    <div class="gallery" id="gallery">${map(G.items, it => {
      fileCheck(it.src);
      return it.type === 'video'
        ? `
      <figure class="g-item is-video" data-c="${esc(it.category)}" data-src="${esc(it.src)}" data-type="video" tabindex="0" role="button" aria-label="Xem video: ${esc(it.caption)}">
        <video src="${esc(it.src)}#t=0.5" muted playsinline preload="metadata" aria-hidden="true"></video>
        <span class="play">${icon('play')}</span>
        <figcaption>${esc(it.caption)}</figcaption>
      </figure>`
        : `
      <figure class="g-item" data-c="${esc(it.category)}" data-src="${esc(it.src)}" data-type="image" tabindex="0" role="button" aria-label="Phóng to ảnh: ${esc(it.caption)}">
        ${img(it.src, it.caption)}
        <figcaption>${esc(it.caption)}</figcaption>
      </figure>`;
    })}
    </div>
  </div>
</section>`;

const AR = D.areas;
const areas = `
<section class="section section-alt" id="khu-vuc">
  <div class="container area-grid">
    <div class="reveal">
      <p class="eyebrow">${esc(AR.eyebrow)}</p>
      <h2>${esc(AR.title)}</h2>
      <p class="lead">${esc(AR.lead)}</p>
      <ul class="chips">${map(AR.list, a => `<li>${icon('pin')}${esc(a)}</li>`)}</ul>
    </div>
    <ul class="clients reveal">${map(AR.clients, c => `
      <li><span class="cl-ico">${icon(c.icon)}</span><span><b>${esc(c.title)}</b><small>${esc(c.text)}</small></span></li>`)}
    </ul>
  </div>
</section>`;

const faq = `
<section class="section" id="hoi-dap">
  <div class="container faq-wrap">${sectionHead(D.faq)}
    <div class="faq-list reveal">${map(D.faq.items, (f, i) => `
      <details class="faq"${i === 0 ? ' open' : ''}>
        <summary><h3>${esc(f.q)}</h3><span class="faq-ico">${icon('plus')}</span></summary>
        <p>${esc(f.a)}</p>
      </details>`)}
    </div>
  </div>
</section>`;

const CS = D.contactSection;
const contact = `
<section class="section section-alt" id="lien-he">
  <div class="container">
    <div class="contact-wrap reveal">
      <div class="contact-info">
        <p class="eyebrow">Liên hệ</p>
        <h2>${esc(CS.title)}</h2>
        <p>${esc(CS.text)}</p>
        <ul class="c-list">
          ${map(PHONES, (p, i) => `<li><a href="tel:${esc(p.number)}"><span class="c-ico">${icon('phone')}</span><span><small>Hotline ${PHONES.length > 1 ? i + 1 : ''}${C.zalo === p.number ? ' · Zalo' : ''}</small><b>${esc(p.display)}</b></span></a></li>`)}
          ${C.facebook ? `<li><a href="${esc(C.facebook)}" target="_blank" rel="noopener"><span class="c-ico">${icon('facebook')}</span><span><small>Facebook</small><b>Nhắn tin qua Facebook</b></span></a></li>` : ''}
          ${C.address ? `<li><span class="c-row"><span class="c-ico">${icon('pin')}</span><span><small>Trụ sở</small><b>${esc(C.address)}</b></span></span></li>` : ''}
          <li><span class="c-row"><span class="c-ico">${icon('clock')}</span><span><small>Thời gian làm việc</small><b>${esc(C.hours)}</b></span></span></li>
        </ul>
      </div>
      <form class="contact-form" id="quoteForm" data-zalo="${esc(ZALO)}" data-facebook="${esc(C.facebook)}" novalidate>
        <h3>${esc(CS.formTitle)}</h3>
        <p>${esc(CS.formText)}</p>
        <div class="row">
          <div class="field"><label for="f-name">Họ và tên <span aria-hidden="true">*</span></label><input id="f-name" name="name" autocomplete="name" required placeholder="Nguyễn Văn A"></div>
          <div class="field"><label for="f-phone">Số điện thoại <span aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="09xx xxx xxx"></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-type">Loại dịch vụ</label><select id="f-type" name="type">${map(D.services, s => `<option>${esc(s.title)}</option>`)}<option>Khác</option></select></div>
          <div class="field"><label for="f-area">Diện tích (ước tính)</label><input id="f-area" name="area" placeholder="VD: 2.000 m²"></div>
        </div>
        <div class="field"><label for="f-addr">Địa chỉ công trình</label><input id="f-addr" name="address" autocomplete="street-address" placeholder="Quận/huyện, tỉnh/thành"></div>
        <div class="field"><label for="f-msg">Ghi chú thêm</label><textarea id="f-msg" name="message" rows="3" placeholder="Thời gian mong muốn, yêu cầu đặc biệt..."></textarea></div>
        <div class="form-actions">
          <button type="submit" class="btn btn-green">${icon('chat')}<span>Gửi qua ${ZALO ? 'Zalo' : 'Facebook'}</span></button>
          <a class="btn btn-soft" href="tel:${esc(P1.number)}">${icon('phone')}<span>Gọi ngay</span></a>
        </div>
        <p class="form-note" id="formNote" role="status">Nội dung sẽ được sao chép sẵn – bạn chỉ cần dán vào khung chat.</p>
      </form>
    </div>
  </div>
</section>`;

const footer = `
<footer class="site-footer">
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">${logo}
        <p class="legal-name">${esc(D.brand.legalName)}</p>
        <p>${esc(D.brand.footerText)}</p>
      </div>
      <div>
        <h2 class="foot-title">Dịch vụ</h2>
        <ul>${map(D.services, s => `<li><a href="#dich-vu">${esc(s.title)}</a></li>`)}</ul>
      </div>
      <div>
        <h2 class="foot-title">Liên hệ</h2>
        <ul class="foot-contact">
          ${C.address ? `<li>${icon('pin')}<span>${esc(C.address)}</span></li>` : ''}
          ${map(PHONES, p => `<li>${icon('phone')}<a href="tel:${esc(p.number)}">${esc(p.display)}</a></li>`)}
          ${ZALO ? `<li>${icon('chat')}<a href="${ZALO}" target="_blank" rel="noopener">Zalo: ${esc(C.zalo.replace(/(\d{4})(\d{3})(\d+)/, '$1 $2 $3'))}</a></li>` : ''}
          ${C.facebook ? `<li>${icon('facebook')}<a href="${esc(C.facebook)}" target="_blank" rel="noopener">Facebook</a></li>` : ''}
        </ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>© ${new Date().getFullYear()} ${esc(D.brand.legalName)}</span>
      <span>${esc(D.brand.slogan)}</span>
    </div>
  </div>
</footer>`;

const mobileBar = `
<div class="mobile-bar" aria-label="Liên hệ nhanh">
  ${map(PHONES, p => `<a href="tel:${esc(p.number)}" class="mb-call">${icon('phone')}<span>${esc(p.display)}</span></a>`)}
  ${ZALO ? `<a href="${ZALO}" target="_blank" rel="noopener" class="mb-zalo"><b>Zalo</b><span>Nhắn tin</span></a>` : ''}
</div>

<div class="float-actions" aria-label="Liên hệ nhanh">
  ${C.facebook ? `<a href="${esc(C.facebook)}" target="_blank" rel="noopener" class="fa-fb" aria-label="Facebook">${icon('facebook')}</a>` : ''}
  ${ZALO ? `<a href="${ZALO}" target="_blank" rel="noopener" class="fa-zalo" aria-label="Zalo"><b>Zalo</b></a>` : ''}
  <a href="tel:${esc(P1.number)}" class="fa-call" aria-label="Gọi ${esc(P1.display)}">${icon('phone')}</a>
</div>

<button class="to-top" id="toTop" aria-label="Lên đầu trang">${icon('up')}</button>

<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Xem ảnh" hidden>
  <button class="lb-btn lb-close" id="lbClose" aria-label="Đóng">${icon('close')}</button>
  <button class="lb-btn lb-prev" id="lbPrev" aria-label="Trước">‹</button>
  <div class="lb-content" id="lbContent"></div>
  <button class="lb-btn lb-next" id="lbNext" aria-label="Sau">›</button>
  <p class="lb-cap" id="lbCap"></p>
</div>`;

/* ---------- Dữ liệu cấu trúc (Google hiểu doanh nghiệp) ---------- */
const ld = [{
  '@context': 'https://schema.org',
  '@type': 'HousekeepingService',
  name: D.brand.name,
  legalName: D.brand.legalName,
  description: D.seo.description,
  ...(SITE && { url: SITE + '/', '@id': SITE + '/#business' }),
  image: abs(D.seo.ogImage),
  logo: abs(D.brand.logo),
  telephone: P1.number.replace(/^0/, '+84'),
  contactPoint: PHONES.map(p => ({ '@type': 'ContactPoint', telephone: p.number.replace(/^0/, '+84'), contactType: 'customer service', areaServed: 'VN', availableLanguage: 'Vietnamese' })),
  address: { '@type': 'PostalAddress', streetAddress: C.addressParts.street, addressLocality: C.addressParts.locality, addressRegion: C.addressParts.region, addressCountry: C.addressParts.country },
  areaServed: AR.list.filter(a => !/KCN/.test(a)).map(a => ({ '@type': 'AdministrativeArea', name: a })),
  openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
  sameAs: [C.facebook].filter(Boolean),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Dịch vụ vệ sinh công nghiệp', itemListElement: D.services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.desc } })) }
}, {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: D.faq.items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
}];

/* ---------- Trang hoàn chỉnh ---------- */
const S = D.seo;
const html = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(S.title)}</title>
<meta name="description" content="${esc(S.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="${esc(S.themeColor)}">
<meta name="format-detection" content="telephone=yes">
${SITE ? `<link rel="canonical" href="${SITE}/">\n` : ''}<link rel="icon" type="image/svg+xml" href="${esc(D.brand.logo)}">
<link rel="apple-touch-icon" href="${esc(D.brand.logo)}">

<!-- Chia sẻ lên Facebook / Zalo -->
<meta property="og:type" content="website">
<meta property="og:locale" content="vi_VN">
<meta property="og:site_name" content="${esc(D.brand.name)}">
<meta property="og:title" content="${esc(S.title)}">
<meta property="og:description" content="${esc(S.description)}">
<meta property="og:image" content="${esc(abs(S.ogImage))}">
${SITE ? `<meta property="og:url" content="${SITE}/">\n` : ''}<meta name="twitter:card" content="summary_large_image">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
<link rel="preload" as="image" href="${esc(H.image)}" fetchpriority="high">
<link rel="stylesheet" href="css/style.css">
<script>document.documentElement.classList.add('js')</script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body>
<!-- File này được sinh tự động từ data/site-data.js – đừng sửa trực tiếp, hãy sửa dữ liệu rồi chạy build.bat -->
<a class="skip-link" href="#main">Bỏ qua, tới nội dung chính</a>
${header}
<main id="main">
${hero}
${services}
${about}
${process_}
${gallery}
${areas}
${faq}
${contact}
</main>
${footer}
${mobileBar}
<script src="js/main.js" defer></script>
</body>
</html>
`;

fs.writeFileSync(rel('index.html'), html);
fs.writeFileSync(rel('robots.txt'), `User-agent: *\nAllow: /\n${SITE ? `\nSitemap: ${SITE}/sitemap.xml\n` : ''}`);
if (SITE) {
  fs.writeFileSync(rel('sitemap.xml'),
`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><priority>1.0</priority></url>
</urlset>
`);
}

console.log('✔ Đã tạo index.html' + (SITE ? ', sitemap.xml' : '') + ', robots.txt');
if (!SITE) console.log('ℹ Chưa có tên miền (seo.siteUrl) – khi có, điền vào và chạy lại để tạo sitemap.xml & canonical.');
warnings.forEach(w => console.log('⚠ ' + w));
