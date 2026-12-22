const TYPING_SPEED = 320; // letters per second (lower = slower)
const TYPING_START = 500; // wait before typing, in milliseconds

const card = document.querySelector('.card');
const letter = document.querySelector('.letter');
document.documentElement.classList.add('js');

// Fit the card to any screen
function fit() {
  const scale = Math.min(innerWidth * 0.92 / 993, innerHeight * 0.92 / 638, 1.2);
  card.style.setProperty('--scale', scale);
}
addEventListener('resize', fit);
fit();

// Wrap every character in a span so it can be typed without moving the layout
const chars = [];
letter.querySelectorAll('p').forEach(p => {
  const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  texts.forEach(node => {
    const parts = node.textContent.split(/(\s+)/).map(word => {
      if (!word.trim()) return word;
      const group = document.createDocumentFragment();
      for (const c of word) {
        const span = document.createElement('span');
        span.textContent = c;
        chars.push(span);
        group.append(span);
      }
      return group;
    });
    node.replaceWith(...parts);
  });
});

function type() {
  let shown = 0;
  const start = performance.now();
  function step(now) {
    const goal = Math.min(chars.length, Math.floor((now - start) / 1000 * TYPING_SPEED));
    while (shown < goal) chars[shown++].classList.add('on');
    if (shown < chars.length) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

addEventListener('load', () => {
  card.classList.add('play');
  setTimeout(type, TYPING_START);
});