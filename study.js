const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lenis = !reduced && window.Lenis ? new Lenis({autoRaf:true,anchors:true}) : null;
const progress = document.querySelector('.progress');
function updateProgress() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (distance > 0 ? scrollY / distance : 0) + ')';
}
addEventListener('scroll',updateProgress,{passive:true});
addEventListener('resize',updateProgress);
updateProgress();
const menu = document.querySelector('nav details');
menu.querySelectorAll('a').forEach(link => link.onclick = () => { menu.open = false; });
const modal = document.querySelector('dialog');
const panel = document.querySelector('#post');
document.querySelectorAll('.tile').forEach(tile => {
  tile.onclick = () => {
    const [,label,title,body,credit] = posts[Number(tile.dataset.post)];
    panel.replaceChildren(tile.querySelector('img').cloneNode(true));
    for (const [tag,copy] of [['small',label],['h3',title],['p',body],['small',credit]]) {
      const el = document.createElement(tag);
      el.textContent = copy;
      panel.append(el);
    }
    modal.setAttribute('aria-label',title);
    modal.showModal();
    lenis?.stop();
  };
});
modal.querySelector('button').onclick = () => modal.close();
modal.onclose = () => lenis?.start();
