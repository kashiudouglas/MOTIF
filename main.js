const stories = {
  lines: {
    category: '阅读与书写 / READING & WRITING', number: 'STORY 01 — 05', title: 'BETWEEN THE LINES',
    english: 'Somewhere between words and silence.',
    lead: '在言语与沉默之间。',
    author: '文字 / kashiu', read: '阅读约 5 分钟 · 2026.12', image: './images/between-lines.jpg', alt: '叠放的手写旧信件', caption: '字里行间，保存那些没有说出口的感受。', motif: '阅读、书写、安静的表达',
    prose: `
      <p>并不是每一种感受，都适合立刻说出口。有些想法来得太轻，像书页翻动时的声音；有些情绪又太复杂，找不到一句刚刚好的话。于是我把它们留在纸上，等自己慢慢读懂。</p>
      <p>书写不需要一个正式的开始。可以是一句没有写完的话，是书页旁边的一行批注，也可以是日记里只有日期的一页。文字接住的，往往不是重要的事情，而是那些稍不注意就会消失的瞬间。</p>
      <blockquote>Some things are too quiet to be spoken, but not too quiet to be written.<br />有些话轻到无法说出口，却仍可以被写下来。</blockquote>
      <h3>文字替我停留</h3>
      <p>说话的时候，我们总会考虑语气、场合和听者的反应。写下来却不一样。纸面允许停顿，也允许修改；一句话可以放回原处，也可以在几天之后重新补完。</p>
      <p>我喜欢这种不急着得到回应的表达。它让模糊的感受慢慢有了轮廓，也让我发现，许多以为无法说清的事情，只是需要多一点时间。</p>
      <h3>阅读，也是在读自己</h3>
      <p>读书时，最打动我的常常不是宏大的情节，而是一句碰巧说中心事的话。它也许原本属于另一个时代、另一个人的故事，却在某一页与我相遇。</p>
      <p>我会在旁边留下一道线，或写下当天的日期。以后重读，故事也许没有改变，但划线的人已经不同。那些留在页边的痕迹，让一本书也慢慢有了自己的形状。</p>
      <h3>把安静留给纸面</h3>
      <p>字里行间不是藏在文字背后的标准答案，而是每个读者都能停一会儿的地方。写下几句，读上几页，不必追求漂亮的表达，也不必急着成为谁的榜样。</p>
      <p>有些感受无需说得响亮。只要它曾被认真写下，就已经被好好听见。</p>`,
  },
};

const dialog = document.querySelector('#story-dialog');
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
let lastActiveElement;

function openStory(key) {
  const story = stories[key];
  if (!story) return;
  lastActiveElement = document.activeElement;
  document.querySelector('#article-category').textContent = story.category;
  document.querySelector('#article-number').textContent = story.number;
  document.querySelector('#article-title').textContent = story.title;
  document.querySelector('#article-english').textContent = story.english;
  document.querySelector('#article-lead').textContent = story.lead;
  document.querySelector('#article-author').textContent = story.author;
  document.querySelector('#article-read').textContent = story.read;
  document.querySelector('#article-side-author').textContent = story.author.replace('文字与摄影 / ', '').replace('文字 / ', '');
  document.querySelector('#article-motif').textContent = story.motif;
  document.querySelector('#article-caption').textContent = story.caption;
  document.querySelector('#article-prose').innerHTML = story.prose;
  const image = document.querySelector('#article-image');
  image.src = story.image;
  image.alt = story.alt;
  document.body.classList.add('dialog-open');
  dialog.showModal();
  dialog.scrollTop = 0;
}

document.querySelectorAll('[data-story]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openStory(trigger.dataset.story);
  });
});

function closeStory() { dialog.close(); }
document.querySelector('.article-close').addEventListener('click', closeStory);
document.querySelector('.article-header .brand').addEventListener('click', (event) => {
  event.preventDefault();
  closeStory();
  document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
});
document.querySelector('.article-back').addEventListener('click', () => {
  closeStory();
  document.querySelector('#collection').scrollIntoView({ behavior: 'smooth' });
});
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  lastActiveElement?.focus({ preventScroll: true });
});
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '打开导航菜单' : '关闭导航菜单');
  mainNav.classList.toggle('is-open', !isOpen);
});
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '打开导航菜单');
    mainNav.classList.remove('is-open');
  });
});

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
    });
  });
}, { rootMargin: '-20% 0px -65% 0px' });
document.querySelectorAll('#collection, #about, #contributors').forEach((section) => sectionObserver.observe(section));
