import { h } from '../lib/dom.js';
export default function message(root, title, text, retry = false) {
  root.replaceChildren(h('main', { class: 'am-msg' }, h('h1', {}, title), h('p', {}, text), h('div', { class: 'am-row' }, retry && h('button', { class: 'am-btn', onclick: () => location.reload() }, 'Yeniden dene'), h('a', { class: 'am-btn ikincil', href: '/' }, 'Ana sayfa'))));
}
