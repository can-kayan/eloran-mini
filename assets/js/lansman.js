// Lansman fiyatı yalnızca bitiş gününe kadar görünür (Türkiye saatiyle o gün 00:00'da kalkar).
// Sayfada normal hâli yazılıdır, lansman hâli <template> içinde durur: betik çalışmazsa normal fiyat görünür.
document.querySelectorAll('[data-lansman]').forEach(e => {
  const t = e.querySelector(':scope > template'), gun = e.dataset.lansman;
  if (t && (!gun || Date.now() < Date.parse(gun + 'T00:00:00+03:00'))) e.replaceChildren(t.content.cloneNode(true));
});
