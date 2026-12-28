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
