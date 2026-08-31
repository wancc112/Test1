/* ============ 云帆科技 - 交互逻辑 ============ */

document.addEventListener('DOMContentLoaded', function () {
  var navbar = document.getElementById('navbar');
  var menuBtn = document.getElementById('menu-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  var iconOpen = document.getElementById('icon-open');
  var iconClose = document.getElementById('icon-close');

  /* ---- 导航栏滚动后背景变实 ---- */
  var scrolledClass = 'scrolled';
  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add(scrolledClass);
    } else {
      navbar.classList.remove(scrolledClass);
    }
    highlightActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- 移动端汉堡菜单展开/收起 ---- */
  function toggleMenu(force) {
    var willOpen = typeof force === 'boolean' ? force : mobileMenu.classList.contains('hidden');
    mobileMenu.classList.toggle('hidden', !willOpen);
    iconOpen.classList.toggle('hidden', willOpen);
    iconClose.classList.toggle('hidden', !willOpen);
    menuBtn.setAttribute('aria-expanded', String(willOpen));
  }

  menuBtn.addEventListener('click', function () {
    toggleMenu();
  });

  // 点击移动端菜单项后自动收起
  var mobileLinks = Array.prototype.slice.call(mobileMenu.querySelectorAll('a'));
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      toggleMenu(false);
    });
  });

  /* ---- 锚点平滑滚动（CSS scroll-behavior 已开启，此处补充移动端收起菜单） ---- */
  // Tailwind CDN 提供的 smooth 行为由 CSS 保证，无需额外 JS，仅预留接口

  /* ---- 高亮当前滚动位置的导航项 ---- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));

  function highlightActiveLink() {
    var pos = window.scrollY + 120;
    var currentId = 'home';
    sections.forEach(function (section) {
      if (section.offsetTop <= pos) {
        currentId = section.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  }

  // 滚动到顶部时关闭移动菜单
  window.addEventListener('hashchange', function () {
    if (window.innerWidth < 768) {
      toggleMenu(false);
    }
  });
});