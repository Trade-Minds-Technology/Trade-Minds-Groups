import { bookmarks } from '../content/home-sections.json';

// A second bookmark can arrive while the router is hydrating the first one.
// Preserve the final native navigation, then follow any archived Home links.
const moved = new Map(Object.entries(bookmarks));
let lastHash = location.hash;
const remember = (event: HashChangeEvent) => { lastHash = new URL(event.newURL).hash; };
function follow(hash: string) {
  if (location.pathname !== '/' || !document.querySelector('main > #home')) return;
  const destination = moved.get(hash.slice(1));
  if (destination) {
    location.replace(destination);
  } else if (hash && hash !== location.hash) {
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('main section[data-section], #next-step')) location.replace(hash);
  }
}
window.addEventListener('hashchange', remember);
window.addEventListener('tmg:ready', () => {
  window.removeEventListener('hashchange', remember);
  window.addEventListener('hashchange', () => follow(location.hash));
  follow(lastHash);
}, { once: true });
