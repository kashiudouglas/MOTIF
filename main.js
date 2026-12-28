// MOTIF 首页交互：只做两件事——移动端菜单开合、滚动时导航高亮。没有第三方依赖。

// 取得汉堡按钮和导航容器，后续都用这两个元素操作
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

// 点击汉堡按钮：切换菜单开合，同时更新无障碍属性（aria-expanded / aria-label），让读屏软件也知道当前状态
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '打开导航菜单' : '关闭导航菜单');
  mainNav.classList.toggle('is-open', !isOpen);
});

// 点击任意导航项后自动收起菜单，避免手机上点完还盖着半个屏幕
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', '打开导航菜单');
    mainNav.classList.remove('is-open');
  });
});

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
