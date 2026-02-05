/**
 * 자기소개 페이지 - Brittany Chiang 스타일 인터랙션
 */

document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initScrollReveal();
    initActiveNav();
});

/**
 * 모바일 사이드바 토글
 */
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');

    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', function() {
        sidebar.classList.toggle('open');
        toggle.classList.toggle('active');
        toggle.setAttribute('aria-label',
            sidebar.classList.contains('open') ? '메뉴 닫기' : '메뉴 열기'
        );
        document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
    });

    // 링크 클릭 시 메뉴 닫기
    document.querySelectorAll('.nav-list a').forEach(function(link) {
        link.addEventListener('click', function() {
            sidebar.classList.remove('open');
            toggle.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ESC 키
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            sidebar.classList.remove('open');
            toggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/**
 * 스크롤 시 섹션 페이드인
 */
function initScrollReveal() {
    const elements = document.querySelectorAll(
        '.section-heading, .section-content, .hero-sub, .hero-title, .hero-headline, .hero-desc, .hero-cta'
    );

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    });

    elements.forEach(function(el) {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

/**
 * 스크롤 시 활성 네비게이션 하이라이트
 */
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-list a');

    function updateActive() {
        const scrollY = window.scrollY;
        let activeFound = false;

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(function(link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                        activeFound = true;
                    }
                });
            }
        });

        // 상단(히어로)에 있을 때 첫 번째 링크 활성화
        if (!activeFound && scrollY < 300) {
            navLinks.forEach(function(link, i) {
                link.classList.toggle('active', i === 0);
            });
        }
    }

    window.addEventListener('scroll', updateActive);
    updateActive();
}
