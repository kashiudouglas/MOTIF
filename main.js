// MOTIF 首页交互：只做一件事——滚动时高亮当前所在的导航项。没有第三方依赖，也不做移动端菜单。

// 滚动高亮：用 IntersectionObserver 监听页面各区块，进入视口时就给对应导航项加 is-active，
// rootMargin 把判定区域压到屏幕中部，这样高亮不会在区块刚露头时就跳变
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    document.querySelectorAll('.nav-link').forEach((link) => {
      // 用 data-nav 与区块 id 对应，决定哪个导航项高亮
      link.classList.toggle('is-active', link.dataset.nav === entry.target.id);
    });
  });
}, { rootMargin: '-20% 0px -65% 0px' });

// 把需要监听的三个区块注册进去（合集、介绍、成员名单）
document.querySelectorAll('#collection, #about, #contributors').forEach((section) => sectionObserver.observe(section));


/* =========================================================
   顶部留言条
   目前留言存在浏览器本地（localStorage），刷新还在，换台电脑就没了。
   以后有了后端，只改 saveGuests 和 loadGuests 里的读写方式，
   页面结构和样式都不用动。
   ========================================================= */
const GUEST_KEY = 'motif-guestbook-v1'; // 本地存储的键名，换版本时改这里的数字即可清空重来

const guestForm = document.querySelector('#guestbook-form');
const guestName = document.querySelector('#guestbook-name');
const guestText = document.querySelector('#guestbook-text');
const guestStatus = document.querySelector('#guestbook-status');
const guestToggle = document.querySelector('#guestbook-toggle');
const guestList = document.querySelector('#guestbook-list');
const guestItems = document.querySelector('#guestbook-items');
const guestEmpty = document.querySelector('#guestbook-empty');
const guestCount = document.querySelector('#guestbook-count');

// 读：从 localStorage 取留言数组；取不到或格式坏了就当作空列表，页面不会白屏
function loadGuests() {
  try {
    const saved = JSON.parse(localStorage.getItem(GUEST_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// 写：整份数组存回 localStorage。接后端时把这里换成 fetch 提交即可
function saveGuests(list) {
  localStorage.setItem(GUEST_KEY, JSON.stringify(list.slice(0, 100))); // 最多留 100 条，避免越存越大
}

// 时间显示成 12-30 16:41，只到分钟，够用且不占地方
function formatTime(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// 渲染：清空列表后按时间倒序重建，新的在最上面
function renderGuests() {
  const list = loadGuests(); // 用 slice 复制，排序不影响原数组
  guestItems.innerHTML = '';

  list.forEach((item) => {
    const li = document.createElement('li');

    const name = document.createElement('b');
    name.textContent = item.name || '匿名'; // 没填署名就显示匿名

    const text = document.createElement('p');
    text.textContent = item.text; // 用 textContent 而不是 innerHTML，别人写标签也只会被当成文字

    const time = document.createElement('time');
    time.textContent = formatTime(item.time);

    li.append(name, text, time);
    guestItems.append(li);
  });

  guestCount.textContent = list.length;          // 右上角的条数
  guestEmpty.hidden = list.length > 0;           // 没有留言时才显示占位文字
}

// 提交：校验 → 存 → 重绘 → 清空输入 → 给一句反馈
guestForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 阻止表单默认的刷新页面行为

  const text = guestText.value.trim();
  if (!text) {
    guestStatus.textContent = '写点什么再发送'; // 空内容不写入
    return;
  }

  const list = loadGuests();
  list.unshift({ name: guestName.value.trim(), text, time: Date.now() }); // unshift 让新的排在最前
  saveGuests(list);
  renderGuests();

  guestText.value = '';      // 内容清空，署名保留，方便连续留言
  guestStatus.textContent = '已发布';

  // 提示文字 2 秒后自动消失，不长期占位
  setTimeout(() => { guestStatus.textContent = ''; }, 2000);
});

// 展开 / 收起留言列表：只切换 hidden 与按钮的 aria-expanded，样式由 CSS 负责
guestToggle.addEventListener('click', () => {
  const open = guestToggle.getAttribute('aria-expanded') === 'true';
  guestToggle.setAttribute('aria-expanded', String(!open));
  guestList.hidden = open;
});

renderGuests(); // 页面加载时先把已有留言画出来
