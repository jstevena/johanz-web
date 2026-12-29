const fill = (id, list, fn) => document.getElementById(id).innerHTML = list.map(fn).join('');
const ext = 'target="_blank" rel="noopener noreferrer"';

fill('videos', VIDEOS, v => `
  <article>
    <button data-id="${v.id}" aria-label="Play ${v.title}" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)"><span>Play</span></button>
    <h3>${v.title}</h3>
    <p>${[v.type, v.role].filter(Boolean).join(', ')}</p>
    ${v.desc ? `<p>${v.desc}</p>` : ''}
  </article>`);
fill('stack', STACK, s => `<li>${s}</li>`);
fill('posts', POSTS, p => `<li><a href="${p.href}" ${ext}>${p.title}</a></li>`);
fill('tools', TOOLS, ([icon, name, use]) => `<li><img src="assets/icons/${icon}.png" alt=""><b>${name}</b><span>${use}</span></li>`);
fill('links', LINKS, ([name, url]) => `<li><a href="${url}" ${ext}>${name}</a></li>`);

// iframe baru dimuat saat diklik
document.getElementById('videos').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0" title="${b.getAttribute('aria-label')}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
});
