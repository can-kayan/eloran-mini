/* Ana sayfanın sahneleri ve çalışan telefon. Kütüphane, çerez ya da dış istek yok. */
(() => {
  'use strict';
  const kok = document.documentElement, govde = document.body;
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const sakin = matchMedia('(prefers-reduced-motion: reduce)'), genisMi = matchMedia('(min-width: 900px) and (min-height: 500px)');
  kok.classList.add('js', 'acilis');
  setTimeout(() => kok.classList.remove('acilis'), 2000);

  const el = (ad, oz = {}, ...cocuk) => {
    const e = document.createElement(ad);
    for (const [k, v] of Object.entries(oz)) k === 'tik' ? e.addEventListener('click', v) : k === 'yazi' ? (e.textContent = v) : e.setAttribute(k, v);
    e.append(...cocuk.filter(Boolean)); return e;
  };
  const simge = ad => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#w-' + ad); s.setAttribute('aria-hidden', 'true'); s.append(u); return s; };

  /* ---------- telefon: uygulama ekranları ---------- */
  const telefon = $('#telefon'), ev = $('#ev'), uygulama = $('#uygulama'), dil = govde.dataset.dil;
  const resimYolu = $('img', uygulama).src.replace(/ajanda\.webp.*/, '');
  const SEKMELI = ['ajanda', 'musteriler', 'kasa', 'menu'];
  const sekmeler = el('div', { class: 'sekmeler', 'aria-hidden': 'true' }, ...SEKMELI.map(x => el("button", { type: "button", tabindex: "-1", tik: () => ekranAc(x) })));
  uygulama.append(sekmeler);
  let ekran = null, istek = 0;
  const hazirla = ad => { const i = new Image(); i.src = resimYolu + ad + '.webp'; return i; };

  function ekranAc(ad, kaynak) {
    if (ad === ekran) return;
    const ilk = ekran === null, no = ++istek; ekran = ad;
    const yeni = hazirla(ad); yeni.alt = '';
    const goster = () => {
      if (no !== istek) return;
      $$('img', uygulama).slice(0, -1).forEach(x => x.remove());
      const eski = $('img', uygulama);
      sekmeler.before(yeni);
      sekmeler.hidden = !(SEKMELI.includes(ad) || ad.startsWith('is-'));
      telefon.classList.add('uygulamada');
      if (sakin.matches) { eski?.remove(); return; }
      if (ilk) {
        eski?.remove();
        // dokunulan yerden büyüyerek açılır
        let m = '50% 60%';
        if (kaynak) { const a = kaynak.getBoundingClientRect(), t = telefon.getBoundingClientRect(); m = `${(a.left + a.width / 2 - t.left) / t.width * 100}% ${(a.top + a.height / 2 - t.top) / t.height * 100}%`; }
        uygulama.style.transformOrigin = m;
        uygulama.animate([{ transform: 'scale(.25)', opacity: 0, borderRadius: '90px' }, { opacity: 1, offset: .4 }, { transform: 'none', opacity: 1, borderRadius: '0' }], { duration: 420, easing: 'cubic-bezier(.2,.9,.2,1)' });
      } else {
        yeni.animate([{ transform: 'translateX(90px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.9,.2,1)' }).finished.then(() => eski?.remove(), () => {});
      }
    };
    yeni.decode().then(goster, goster);
  }
  function eveDon() {
    if (ekran === null) return;
    ekran = null; istek++;
    const bitir = () => { if (ekran === null) telefon.classList.remove('uygulamada'); };
    if (sakin.matches) return bitir();
    uygulama.style.transformOrigin = '50% 60%';
    uygulama.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.3)', opacity: 0 }], { duration: 260, easing: 'cubic-bezier(.4,0,.8,.4)' }).finished.then(bitir, bitir);
  }
  const sayfaAc = n => { ev.dataset.acik = n; $$('.ev-sayfa', ev).forEach(s => { s.inert = s.dataset.sayfa !== String(n); }); };
  sayfaAc(1);
  $('#noktalar').addEventListener('click', () => sayfaAc(ev.dataset.acik === '2' ? 1 : 2));
  $('#cubuk').addEventListener('click', () => { eveDon(); secimiBirak('menu'); });
  $$('.uyg', ev).forEach(b => b.addEventListener('click', () => ekranAc(b.dataset.ekran, b)));

  /* ---------- telefon: widgetler (uygulamadaki Board.kt ile aynı kurallar, saat 12:10) ---------- */
  const veri = JSON.parse($('#veri').textContent), x = veri.x, SIMDI = '12:10';
  const doldur = (s, k, v) => s.replace(`{${k}}`, v);
  const para = n => veri.cur.sign + String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, veri.cur.group);
  let durum = { gun: veri.days[0].items, kazanc: veri.money.earned, borc: veri.unpaid.list }, onceki = null;
  const boy = { today: 236, tomorrow: 196 };
  const ac = (ad, e) => genisMi.matches ? ekranAc(ad, e.currentTarget) : levhaAc(ad, null, $('[data-grup=widget] [aria-pressed=true]'));

  function isaretle(id, sonuc) {
    const r = durum.gun.find(i => i.id === id); onceki = durum;
    const gun = sonuc === 'gelmedi' ? durum.gun.filter(i => i !== r) : durum.gun.map(i => i === r ? { ...i, st: 'd' } : i);
    let { kazanc, borc } = durum; const degisen = ['next', 'today'];
    if (sonuc === 'odedi') { kazanc += r.due || 0; degisen.push('money'); }
    if (sonuc === 'odemedi') {
      const eski = borc.find(b => b.name === r.name);
      borc = [{ name: r.name, amount: (eski ? eski.amount : 0) + r.due }, ...borc.filter(b => b !== eski)]; degisen.push('unpaid');
    }
    durum = { gun, kazanc, borc }; ciz(degisen);
  }
  const geriAl = () => { durum = onceki; onceki = null; ciz(['next', 'money', 'unpaid', 'today']); };
  const geriDugmesi = () => onceki && el('button', { type: 'button', class: 'mavi', yazi: x.undo, tik: geriAl });

  const CIZ = {
    next() {
      const sor = durum.gun.filter(i => i.st !== 'd' && i.time <= SIMDI);
      const r = sor[0] || durum.gun.find(i => i.st !== 'd');
      const d = (yazi, tik) => el('button', { type: 'button', yazi, tik });
      return [
        el('div', { class: 'alt-sat' }, el('span', { class: 'mavi', yazi: sor.length ? x.over : x.next }), geriDugmesi()),
        el('strong', { yazi: `${r.time}  ${r.name}` }), el('span', { class: 'detay', yazi: `${r.svc} · ${para(r.due)}` }), el('div', { class: 'bosluk' }),
        el('div', { class: 'dgm' }, ...(sor.length
          ? [d(x.paid, () => isaretle(r.id, 'odedi')), d(x.unpaid, () => isaretle(r.id, 'odemedi')), d(x.noshow, () => isaretle(r.id, 'gelmedi'))]
          : [d('WhatsApp', e => ac('randevu', e)), d(x.call, e => ac('randevu', e)), d(x.open, e => ac('randevu', e))])),
      ];
    },
    unpaid: () => [el('small', { yazi: x.unpaidTitle }), el('strong', { yazi: para(durum.borc.reduce((n, b) => n + b.amount, 0)) }),
      ...durum.borc.slice(0, 3).map(b => el('div', { class: 'sat' }, el('span', { yazi: b.name }), el('b', { yazi: para(b.amount) })))],
    free() {
      const s = veri.days[0].slots, sec = [0, 1, 2, 3].map(i => s[Math.round(i * (s.length - 1) / 3)]);
      return [el('div', { class: 'bas' }, el('div', {}, el('small', { yazi: x.freeTitle }), el('strong', { yazi: x.today })), el('span', { class: 'yuv yum' }, simge('share'))),
        el('div', { class: 'saatler' }, ...sec.map(t => el('button', { type: 'button', yazi: t, tik: e => ac('yeni', e) })))];
    },
    money: () => [el('small', { yazi: x.moneyTitle }), el('strong', { yazi: para(durum.kazanc) }),
      el('span', { class: 'mavi', yazi: doldur(x.toCome, 'x', para(durum.gun.reduce((n, i) => n + (i.st === 'd' ? 0 : i.due || 0), 0))) })],
    quick: () => [['add', x.qNew, 'yeni'], ['mic', x.qVoice, 'ses'], ['clock', x.qFree, 'bos'], ['late', x.qLate, 'gecik']]
      .map(([s, ad, ek], i) => el('button', { type: 'button', tik: e => ac(ek, e) }, el('span', { class: i ? 'yuv yum' : 'yuv' }, simge(s)), ad)),
    today: () => gunWidget('today', durum.gun.filter(i => i.st !== 'd'), doldur(veri.headline, 'n', durum.gun.filter(i => i.st !== 'd' && i.end > SIMDI).length), doldur(veri.free, 'saat', veri.days[0].slots[0]), 'bos', true),
    tomorrow: () => gunWidget('tomorrow', veri.days[1].items, doldur(x.tomorrow, 'n', veri.days[1].items.length), x.remind, 'hatirlat', false),
  };
  function gunWidget(tur, liste, baslik, altYazi, altEkran, isaret) {
    const sigan = k => Math.max(1, Math.min(8, Math.floor((boy[tur] - k) / 27)));
    let n = sigan(88); if (liste.length > n) n = sigan(106);
    return [
      el('div', { class: 'bas' }, el('div', {}, el('small', { yazi: veri.title }), el('strong', { yazi: baslik })), el('button', { type: 'button', class: 'yuv', 'aria-label': x.qNew, tik: e => ac('yeni', e) }, simge('add'))),
      ...liste.slice(0, n).map(i => el('div', { class: 'sat' }, el('b', { yazi: i.time }), el('span', { yazi: `${i.name} · ${i.svc}` }),
        isaret && i.time <= SIMDI && el('button', { type: 'button', 'aria-label': x.came, tik: () => isaretle(i.id, 'odedi') }, simge('check')))),
      liste.length > n && el('span', { class: 'detay', yazi: doldur(veri.more, 'n', liste.length - n) }),
      el('div', { class: 'bosluk' }),
      el('div', { class: 'alt-sat' }, el('button', { type: 'button', class: 'mavi', yazi: altYazi, tik: e => ac(altEkran, e) }), isaret && geriDugmesi()),
    ].filter(Boolean);
  }
  function ciz(degisen = []) {
    for (const k of $$('.w', ev)) {
      const tur = k.dataset.w; k.replaceChildren(...CIZ[tur]());
      if (boy[tur]) k.style.height = boy[tur] + 'px';
      k.classList.remove('degisti'); if (degisen.includes(tur)) { void k.offsetWidth; k.classList.add('degisti'); }
    }
  }
  ciz();

  /* ---------- sahneler ---------- */
  const sahneler = $$('.sahne'), adlar = sahneler.map(s => s.id), baglar = $$('.gezinti a'), vitrin = $('.vitrin');
  const YER = { basla: .715, widget: .525, menu: .77, isin: .24, ozellikler: .77 };
  let simdiki = '', odak = 'next', levha = null;

  function yerlestir() {
    if (!simdiki) return;
    const W = innerWidth, H = innerHeight, genis = genisMi.matches; let o, sx, sy;
    const sahne = $('#' + simdiki);
    if (genis) {
      o = Math.min(1, (H - 72 - 36) / 798, W * .27 / 376); sy = 72 + (H - 72 - 798 * o) / 2 - 6; sx = W * (YER[simdiki] ?? .77) - 188 * o;
      if (!(simdiki in YER)) sy = H + 60;
    } else {
      // küçük ekran: önizleme hep bütün görünür, kalan yere sığacak kadar küçülür
      const yatik = W > H, sol = yatik ? W / 2 : 0, en = W - sol, taban = H - $('.gezinti').offsetHeight;
      const alt = e => sahne.offsetTop + e.offsetTop + e.offsetHeight; // sahnenin kayma animasyonundan bağımsız ölçü
      if (levha) {
        const tepe = yatik ? 12 : $('.perde-ust').offsetHeight + 12;
        o = Math.min(1, (en - 112) / 376, (H - tepe - 14) / 798); sx = sol + (en - 376 * o) / 2; sy = tepe + (H - 14 - tepe - 798 * o) / 2;
      } else if (simdiki === 'basla') {
        const tepe = yatik ? 60 : alt($('.metin', sahne)) + 14;
        o = Math.min(.95, (en - 56) / 376, Math.max(.2, (taban - tepe - 12) / 798)); sx = sol + (en - 376 * o) / 2; sy = tepe + Math.max(0, (taban - 12 - tepe - 798 * o) / 2);
      } else if (simdiki === 'widget') {
        const tepe = yatik ? 60 : alt($('.yan', sahne)) + 14, w = $(`.w[data-w=${odak}]`, ev), y = { today: 236, tomorrow: 196 }[odak] || w.offsetHeight;
        o = Math.min(1.75, (en - 36) / w.offsetWidth, (taban - tepe - 20) / y);
        sx = sol + en / 2 - (w.offsetLeft + w.offsetParent.offsetLeft + 8 + w.offsetWidth / 2) * o;
        sy = tepe + (taban - tepe) * .46 - (w.offsetTop + w.offsetParent.offsetTop + 8 + y / 2) * o;
      } else { o = .8; sx = (W - 376 * o) / 2; sy = H + 60; }
    }
    telefon.style.transform = `translate(${sx}px,${sy}px) scale(${o})`;
    telefon.inert = !(genis ? simdiki in YER : !levha && simdiki === 'widget');
    olc();
  }
  function olc() {
    for (const s of sahneler) { const fazla = s.scrollHeight - s.clientHeight; s.classList.toggle('tasan', fazla > 4); s.classList.toggle('sonda', s.scrollTop >= fazla - 4); }
  }

  function sahneAc(ad, { gecmis = true, odakla = false } = {}) {
    if (!adlar.includes(ad)) ad = 'basla';
    if (levha) levhaKapat();
    if (ad === simdiki) return;
    const yeni = adlar.indexOf(ad);
    sahneler.forEach((s, i) => { s.classList.toggle('acik', i === yeni); s.classList.toggle('once', i < yeni); s.inert = i !== yeni; });
    simdiki = ad; govde.dataset.sahne = ad; sahneler[yeni].scrollTop = 0;
    baglar.forEach(b => { const secili = b.hash === '#' + ad; secili ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); });
    if (gecmis) try { history.pushState(null, '', ad === 'basla' ? location.pathname : '#' + ad); } catch { /* gömülü önizlemede adres değişmez */ }
    telefonuHazirla(ad); yerlestir();
    if (odakla) { const h = $('h1,h2', sahneler[yeni]); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function telefonuHazirla(ad) {
    ev.classList.toggle('odak', ad === 'widget');
    if (ad === 'basla') { eveDon(); sayfaAc(1); }
    if (ad === 'widget') { eveDon(); widgetSec(odak); }
    if (!genisMi.matches && ad !== 'basla' && ad !== 'widget') { ekranAc('menu'); return; }
    if (ad === 'menu') { secimiBirak('menu'); ekranAc('menu'); $$('#menu [data-ekran]').forEach(b => hazirla(b.dataset.ekran)); }
    if (ad === 'isin') { ekranAc($('#isin [aria-pressed=true]').dataset.ekran); $$('#isin [data-ekran]').forEach(b => hazirla(b.dataset.ekran)); }
    if (ad === 'ozellikler') { const d = $('#ozellikler details[open]') || $('#ozellikler details'); if (d) ekranAc(d.dataset.ekran); }
  }

  /* seçimler */
  const bas = (grup, d) => { $$(`[data-grup=${grup}] button`).forEach(b => b.setAttribute('aria-pressed', String(b === d))); if (d && !genisMi.matches) d.parentElement.scrollTo({ left: d.offsetLeft - (innerWidth - d.offsetWidth) / 2, behavior: sakin.matches ? 'auto' : 'smooth' }); };
  function secimiBirak(grup) { if (grup !== 'menu') return; bas('menu', null); $('#m-metin').textContent = ''; $('#menu').classList.add('bos'); if (simdiki === 'menu') yerlestir(); }
  let buyume;
  function widgetSec(ad) {
    odak = ad; const d = $(`[data-grup=widget] [data-w=${ad}]`); bas('widget', d);
    eveDon(); sayfaAc(Number(d.dataset.sayfa)); ev.classList.add('odak');
    $$('.w', ev).forEach(w => w.classList.toggle('secili', w.dataset.w === ad));
    $('#w-olcu').textContent = d.dataset.boyut; $('#w-metin').textContent = d.dataset.metin;
    const [en, yuk] = d.dataset.boyut.split('×').map(Number); $$('#w-boyut i').forEach((i, n) => i.classList.toggle('dolu', n % 4 < en && Math.floor(n / 4) < yuk));
    // bugün listesi: küçük boyda başlar, büyüyünce kalan satırları da gösterir
    clearTimeout(buyume); boy.today = 236;
    if (ad === 'today' && !sakin.matches) { boy.today = 164; buyume = setTimeout(() => { boy.today = 236; ciz(); }, 1300); }
    ciz(); yerlestir();
  }
  $$('[data-grup=widget] button').forEach(b => b.addEventListener('click', () => widgetSec(b.dataset.w)));
  $$('[data-grup=menu] button').forEach(b => b.addEventListener('click', () => { if (!genisMi.matches) return levhaAc('menu', b); bas('menu', b); $('#m-metin').textContent = b.dataset.metin; $('#menu').classList.remove('bos'); ekranAc(b.dataset.ekran); yerlestir(); }));
  $$('[data-grup=isin] button').forEach(b => b.addEventListener('click', () => { if (!genisMi.matches) return levhaAc('isin', b); bas('isin', b); $('#i-metin').textContent = $('small', b).textContent; ekranAc(b.dataset.ekran); yerlestir(); }));
  $$('#ozellikler details').forEach(d => d.addEventListener('toggle', () => { if (d.open && simdiki === 'ozellikler' && genisMi.matches) ekranAc(d.dataset.ekran); setTimeout(olc, 380); }));
  $$('#sss details').forEach(d => d.addEventListener('toggle', () => setTimeout(olc, 380)));
  // eski tarayıcılarda da aynı anda tek madde açık kalır
  $$('.acilir').forEach(l => l.addEventListener('click', e => { const s = e.target.closest('summary'); if (s) $$('details[open]', l).forEach(d => { if (d !== s.parentElement) d.open = false; }); }));
  $$('.plan-sec button').forEach(b => b.addEventListener('click', () => { $('.fiyatlar').dataset.secili = b.dataset.plan; $$('.plan-sec button').forEach(c => c.setAttribute('aria-pressed', String(c === b))); olc(); }));

  $$('.gor').forEach(b => b.addEventListener('click', () => levhaAc('ozellikler', b.closest('details'), b)));

  /* küçük ekran: seçilen uygulama ekranı tam boy açılır */
  const perde = $('#perde'), EK = JSON.parse($('#ekranlar').textContent);
  function levhaListe(grup) {
    if (grup in EK) return [{ el: null, ekran: grup, ...EK[grup] }];
    const arac = $(`[data-grup=menu] [data-ekran=${grup}]`); // widgetten açılan tek ekran
    if (arac) return levhaListe('menu').filter(k => k.el === arac).map(k => ({ ...k, el: null }));
    if (grup === 'ozellikler') return $$('#ozellikler details').map(d => ({ el: d, ekran: d.dataset.ekran, ad: $('summary', d).childNodes[1].textContent.trim(), metin: $('p', d).textContent }));
    return $$(`[data-grup=${grup}] button`).map(b => ({ el: b, ekran: b.dataset.ekran, ad: $(grup === 'menu' ? 'span' : 'b', b).textContent, metin: b.dataset.metin || $('small', b).textContent }));
  }
  function levhaYaz() {
    const { liste, sira } = levha, k = liste[sira];
    $('#perde-ad').textContent = k.ad; $('#perde-metin').textContent = k.metin;
    $('#perde-geri').hidden = sira === 0; $('#perde-ileri').hidden = sira === liste.length - 1;
    ekranAc(k.ekran); [sira - 1, sira + 1].forEach(i => liste[i] && hazirla(liste[i].ekran)); yerlestir();
  }
  function levhaAc(grup, secilen, donus = secilen) {
    const liste = levhaListe(grup);
    levha = { liste, sira: liste.findIndex(k => k.el === secilen), donus, kayit: false };
    try { history.pushState({ levha: 1 }, ''); levha.kayit = true; } catch { /* gömülü önizleme */ }
    govde.classList.add('levha'); perde.inert = false; $('#' + simdiki).inert = true; $('.ust').inert = true;
    levhaYaz(); $('#perde-kapat').focus({ preventScroll: true });
  }
  function levhaKapat() {
    if (!levha) return;
    const { donus } = levha; levha = null;
    govde.classList.remove('levha'); perde.inert = true; $('#' + simdiki).inert = false; $('.ust').inert = false;
    if (simdiki === 'widget') eveDon();
    yerlestir(); donus.focus({ preventScroll: true });
  }
  // telefonun geri tuşu da ekranı kapatır
  const levhaCik = () => levha?.kayit ? history.back() : levhaKapat();
  const levhaGit = yon => { const i = levha.sira + yon; if (levha.liste[i]) { levha.sira = i; levhaYaz(); } };
  $('#perde-kapat').addEventListener('click', levhaCik);
  $('#perde-geri').addEventListener('click', () => levhaGit(-1)); $('#perde-ileri').addEventListener('click', () => levhaGit(1));
  genisMi.addEventListener('change', () => { levhaKapat(); const s = simdiki; telefonuHazirla(s); });
  $('#basla').addEventListener('click', e => { if (!genisMi.matches && !e.target.closest('a,button,.metin')) sahneAc('widget'); });

  /* gezinme: menü, düğme, tekerlek, klavye, parmak */
  const git = yon => { const i = adlar.indexOf(simdiki) + yon; if (i >= 0 && i < adlar.length) sahneAc(adlar[i]); };
  $('#devam').addEventListener('click', () => git(1));
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || a.origin !== location.origin || a.pathname !== location.pathname) return;
    if (a.classList.contains('atla')) { e.preventDefault(); const h = $('h1,h2', $('#' + simdiki)); h.tabIndex = -1; h.focus(); return; }
    if (a.hash && !adlar.includes(a.hash.slice(1))) return;
    e.preventDefault(); sahneAc(a.hash.slice(1) || 'basla', { odakla: true });
  });
  addEventListener('popstate', () => { if (levha) return levhaKapat(); sahneAc(location.hash.slice(1), { gecmis: false }); });
  const sinirda = yon => { const s = $('#' + simdiki); return yon > 0 ? s.scrollTop + s.clientHeight >= s.scrollHeight - 3 : s.scrollTop <= 3; };
  let sonOlay = 0, birikim = 0, kilit = 0;
  addEventListener('wheel', e => {
    if (levha || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const t = performance.now(), yeniHareket = t - sonOlay > 160; sonOlay = t;
    if (yeniHareket) birikim = 0;
    const yon = Math.sign(e.deltaY);
    // sahnenin kendi içi kayabiliyorsa önce o kayar; aynı hareketin devamı sahne değiştirmez
    if (!sinirda(yon)) { kilit = t + 250; return; }
    if (t < kilit) { if (!yeniHareket) kilit = Math.max(kilit, Math.min(t + 160, kilit + 40)); return; }
    birikim += e.deltaY * (e.deltaMode === 1 ? 30 : 1);
    if (Math.abs(birikim) > 40) { birikim = 0; kilit = t + 850; git(yon); }
  }, { passive: true });
  addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (levha) { if (e.key === 'Escape') levhaCik(); if (e.key === 'ArrowLeft') levhaGit(-1); if (e.key === 'ArrowRight') levhaGit(1); return; }
    const yon = { PageDown: 1, ArrowDown: 1, PageUp: -1, ArrowUp: -1 }[e.key];
    if (e.key === 'Escape') return eveDon();
    if (e.key === 'Home') { e.preventDefault(); return sahneAc(adlar[0]); }
    if (e.key === 'End') { e.preventDefault(); return sahneAc(adlar[adlar.length - 1]); }
    if (!yon) return;
    if (sinirda(yon)) { e.preventDefault(); git(yon); } else if (e.key.startsWith('Arrow')) $('#' + simdiki).scrollBy({ top: yon * 80 });
  });
  let bx = 0, by = 0, kenar = [false, false], telefonda = false;
  addEventListener('touchstart', e => { const t = e.touches[0]; bx = t.clientX; by = t.clientY; kenar = [sinirda(1), sinirda(-1)]; telefonda = genisMi.matches ? !!e.target.closest('#ev') : simdiki === 'widget' && !e.target.closest('.secim'); }, { passive: true });
  addEventListener('touchend', e => {
    const t = e.changedTouches[0], dx = t.clientX - bx, dy = t.clientY - by;
    const yana = Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4;
    if (levha) { if (yana) levhaGit(dx < 0 ? 1 : -1); else if (dy > 90) levhaCik(); return; }
    if (Math.abs(dy) > 55 && Math.abs(dy) > Math.abs(dx) * 1.4) { if (dy < 0 ? kenar[0] : kenar[1]) git(dy < 0 ? 1 : -1); }
    else if (telefonda && yana) {
      if (genisMi.matches) return sayfaAc(dx < 0 ? 2 : 1);
      const d = $$('[data-grup=widget] button'), y = d[d.findIndex(b => b.dataset.w === odak) + (dx < 0 ? 1 : -1)]; if (y) widgetSec(y.dataset.w);
    }
  }, { passive: true });
  sahneler.forEach(s => s.addEventListener('scroll', olc, { passive: true }));
  addEventListener('resize', yerlestir); genisMi.addEventListener('change', yerlestir);
  document.fonts?.ready.then(yerlestir);

  $('#menu').classList.add('bos');
  sahneAc(location.hash.slice(1), { gecmis: false }); scrollTo(0, 0);
  requestAnimationFrame(() => requestAnimationFrame(() => govde.classList.add('hazir')));
})();
