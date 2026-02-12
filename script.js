(function () {
  'use strict';

  var header = document.getElementById('header');
  var menuBtn = document.getElementById('menuBtn');
  var menuOverlay = document.getElementById('menuOverlay');
  var heroTime = document.getElementById('heroTime');
  var blocks = document.querySelectorAll('.block');

  // 실시간 시간 (KST, Asia/Seoul)
  function updateTime() {
    if (!heroTime) return;
    var now = new Date();
    var str = now.toLocaleTimeString('en-GB', {
      timeZone: 'Asia/Seoul',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    heroTime.textContent = str + ' KST';
  }

  updateTime();
  setInterval(updateTime, 1000);

  // 헤더 스크롤 시 배경
  function onScroll() {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll();

  // 메뉴 열기/닫기
  function toggleMenu() {
    var isOpen = menuOverlay.classList.toggle('open');
    menuBtn.classList.toggle('active', isOpen);
    menuBtn.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener('click', toggleMenu);

    menuOverlay.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menuOverlay.classList.contains('open')) {
          toggleMenu();
        }
      });
    });
  }

  // 섹션 스크롤 시 등장
  function observeBlocks() {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0 }
    );

    blocks.forEach(function (block) {
      observer.observe(block);
    });
  }

  observeBlocks();
})();
