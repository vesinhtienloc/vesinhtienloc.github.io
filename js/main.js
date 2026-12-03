/* =========================================================
   Vệ Sinh Công Nghiệp Tiến Lộc – Tương tác trên trang
   (Nội dung đã có sẵn trong index.html, file này chỉ xử lý
    menu, thư viện ảnh, form, hiệu ứng.)
   ========================================================= */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Header: đổ bóng khi cuộn + nút lên đầu trang ---------- */
  const header = $('#siteHeader');
  const toTop = $('#toTop');
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    header && header.classList.toggle('scrolled', y > 10);
    toTop && toTop.classList.toggle('show', y > 700);
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop && toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Menu điện thoại ---------- */
  const nav = $('#nav'), toggle = $('#menuToggle'), overlay = $('#navOverlay');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    overlay.classList.toggle('show', open);
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }
  if (nav && toggle) {
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
    overlay.addEventListener('click', () => setMenu(false));
    $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) setMenu(false); });
    window.matchMedia('(min-width: 1025px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
  }

  /* ---------- Đánh dấu mục menu đang xem ---------- */
  const navLinks = $$('.nav ul a');
  if ('IntersectionObserver' in window && navLinks.length) {
    const byId = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const a = byId.get(en.target.id); a && a.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); s && spy.observe(s); });
  }

  /* ---------- Thư viện: lọc ---------- */
  const items = $$('.g-item');
  const tabs = $$('.gallery-tabs button');
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-selected', String(on)); });
    const f = b.dataset.f;
    items.forEach(it => it.classList.toggle('hide', f !== 'all' && it.dataset.c !== f));
  }));

  /* ---------- Lightbox (có vuốt trên điện thoại) ---------- */
  const lb = $('#lightbox'), lbc = $('#lbContent'), lbCap = $('#lbCap');
  let idx = 0, lastFocus = null;
  const visible = () => items.filter(i => !i.classList.contains('hide'));

  function render() {
    const list = visible(); if (!list.length) return;
    idx = (idx + list.length) % list.length;
    const el = list[idx];
    const cap = (el.querySelector('figcaption') || {}).textContent || '';
    lbc.innerHTML = '';
    let media;
    if (el.dataset.type === 'video') {
      media = document.createElement('video');
      Object.assign(media, { src: el.dataset.src, controls: true, autoplay: true, playsInline: true });
    } else {
      media = document.createElement('img');
      media.src = el.dataset.src; media.alt = cap;
    }
    lbc.appendChild(media);
    lbCap.textContent = `${cap}  (${idx + 1}/${list.length})`;
  }
  function openAt(i) {
    lastFocus = document.activeElement;
    idx = i; render();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function closeLb() {
    lb.hidden = true; lbc.innerHTML = '';
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus();
  }
  const step = d => { idx += d; render(); };

  items.forEach(it => {
    it.addEventListener('click', () => openAt(visible().indexOf(it)));
    it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(visible().indexOf(it)); } });
  });
  if (lb) {
    $('#lbClose').addEventListener('click', closeLb);
    $('#lbPrev').addEventListener('click', () => step(-1));
    $('#lbNext').addEventListener('click', () => step(1));
    lb.addEventListener('click', e => { if (e.target === lb || e.target === lbc) closeLb(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  /* ---------- Bấm "Nhận báo giá" ở thẻ dịch vụ -> chọn sẵn trong form ---------- */
  const typeSel = $('#f-type');
  $$('[data-service]').forEach(a => a.addEventListener('click', () => {
    if (typeSel) typeSel.selectedIndex = +a.dataset.service;
  }));

  /* ---------- Form báo giá ----------
     Không cần máy chủ: kiểm tra thông tin, sao chép nội dung rồi mở Zalo/Facebook. */
  const form = $('#quoteForm');
  if (form) {
    const chatUrl = form.dataset.zalo || form.dataset.facebook;
    const chatName = form.dataset.zalo ? 'Zalo' : 'Facebook';
    const note = $('#formNote');

    function setError(input, msg) {
      const field = input.closest('.field');
      let err = field.querySelector('.err');
      field.classList.toggle('invalid', !!msg);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (msg) {
        if (!err) { err = document.createElement('span'); err.className = 'err'; err.id = input.id + '-err'; field.appendChild(err); }
        err.textContent = msg; input.setAttribute('aria-describedby', err.id);
      } else if (err) { err.remove(); input.removeAttribute('aria-describedby'); }
      return !msg;
    }
    const name = $('#f-name'), phone = $('#f-phone');
    const checkName = () => setError(name, name.value.trim().length < 2 ? 'Vui lòng nhập họ tên' : '');
    const checkPhone = () => setError(phone, /^(\+?84|0)\d{8,10}$/.test(phone.value.replace(/[\s.\-]/g, '')) ? '' : 'Số điện thoại chưa đúng');
    name.addEventListener('blur', checkName);
    phone.addEventListener('blur', checkPhone);

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const ok = [checkName(), checkPhone()].every(Boolean);
      if (!ok) { form.querySelector('.invalid input').focus(); return; }

      const v = id => $('#' + id).value.trim();
      const text = [
        'YÊU CẦU BÁO GIÁ VỆ SINH',
        `Họ tên: ${v('f-name')}`,
        `SĐT: ${v('f-phone')}`,
        `Dịch vụ: ${v('f-type')}`,
        `Diện tích: ${v('f-area') || '-'}`,
        `Địa chỉ: ${v('f-addr') || '-'}`,
        `Ghi chú: ${v('f-msg') || '-'}`
      ].join('\n');

      // Sao chép trước (cần trang đang được chọn), rồi mới mở Zalo/Facebook
      let copied = false;
      try { await navigator.clipboard.writeText(text); copied = true; } catch (_) { /* trình duyệt không cho sao chép */ }
      const win = window.open(chatUrl, '_blank');
      if (win) win.opener = null;
      note.textContent = copied
        ? `✔ Đã sao chép nội dung. Dán vào khung chat ${chatName} vừa mở để gửi.`
        : `${chatName} đang mở – vui lòng nhắn nội dung yêu cầu cho chúng tôi.`;
      note.classList.add('ok');
      if (!win) location.href = chatUrl;
    });
  }

  /* ---------- Hiệu ứng xuất hiện khi cuộn ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('in'));
  }
})();
