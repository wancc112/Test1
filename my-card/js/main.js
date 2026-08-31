/* ============================================
   林晓 · 前端开发工程师 — 交互脚本
   功能：导航平滑滚动 / 技能标签悬停变色 /
        作品卡片悬停上浮 / 下载简历触发打印
   ============================================ */

(function () {
  'use strict';

  /* ---------- 1. 导航平滑滚动 ---------- */
  var navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var targetId = link.getAttribute('href');
      // 仅处理站内锚点
      if (!targetId || targetId.charAt(0) !== '#') return;

      var target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // 高亮当前导航项
      navLinks.forEach(function (item) { item.classList.remove('active'); });
      link.classList.add('active');
    });
  });

  /* ---------- 2. 技能标签悬停变色 ---------- */
  var skillTags = document.querySelectorAll('.skill-tag');

  skillTags.forEach(function (tag) {
    tag.addEventListener('mouseenter', function () {
      tag.classList.add('active');
    });
    tag.addEventListener('mouseleave', function () {
      tag.classList.remove('active');
    });
  });

  /* ---------- 3. 作品卡片悬停上浮 ---------- */
  var workCards = document.querySelectorAll('.work-card');

  function toggleLift(enter) {
    return function (event) {
      if (enter) {
        event.currentTarget.classList.add('lift');
      } else {
        event.currentTarget.classList.remove('lift');
      }
    };
  }

  workCards.forEach(function (card) {
    card.addEventListener('mouseenter', toggleLift(true));
    card.addEventListener('mouseleave', toggleLift(false));
    // 键盘聚焦同样支持上浮效果
    card.addEventListener('focus', toggleLift(true));
    card.addEventListener('blur', toggleLift(false));
  });

  /* ---------- 4. 下载简历：触发浏览器打印 ---------- */
  var downloadBtn = document.getElementById('downloadResume');

  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      window.print();
    });
  }
})();
