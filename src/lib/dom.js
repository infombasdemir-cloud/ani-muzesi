/** Küçük öğe kurucu: h('button', { class: 'x', onclick }, 'metin', altÖğe). Metinler her zaman düz metin olarak eklenir. */
export function h(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'class') e.className = v;
    else if (k === 'style') Object.assign(e.style, v);
    else if (k in e && k !== 'list' && k !== 'form') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter((x) => x != null && x !== false));
  return e;
}

let kutu, zaman;
export function toast(msg, ms = 4200) {
  if (!kutu) { kutu = h('div', { class: 'am-toast', role: 'status' }); document.body.append(kutu); }
  kutu.textContent = msg; void kutu.offsetWidth; kutu.classList.add('on');
  clearTimeout(zaman); zaman = setTimeout(() => kutu.classList.remove('on'), ms);
}
