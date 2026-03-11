document.addEventListener('DOMContentLoaded', function() {
    
    // 1. تفعيل قائمة الهواتف
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav ul');
    if (toggle) {
        toggle.addEventListener('click', () => nav.classList.toggle('active'));
    }

    // 2. زر العودة للأعلى
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) backToTop.classList.add('show');
        else backToTop.classList.remove('show');
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // 3. التكبير والتصغير
    const html = document.documentElement;
    let currentFontSize = 16;
    window.zoomIn = function() {
        if (currentFontSize < 24) {
            currentFontSize += 2;
            html.style.fontSize = currentFontSize + 'px';
        }
    };
    window.zoomOut = function() {
        if (currentFontSize > 12) {
            currentFontSize -= 2;
            html.style.fontSize = currentFontSize + 'px';
        }
    };

    // 4. الوضع الليلي
    const darkModeBtn = document.getElementById('darkModeToggle');
    const body = document.body;
    // التحقق من الحفظ السابق
    if (localStorage.getItem('theme') === 'dark') {
        body.setAttribute('data-theme', 'dark');
        if(darkModeBtn) darkModeBtn.innerHTML = '☀️';
    }
    window.toggleDarkMode = function() {
        if (body.getAttribute('data-theme') === 'dark') {
            body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            if(darkModeBtn) darkModeBtn.innerHTML = '🌙';
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            if(darkModeBtn) darkModeBtn.innerHTML = '☀️';
        }
    };

    // 5. وظائف الفيديو العائم
    const showBtn = document.getElementById('showVideoBtn');
    const videoContainer = document.getElementById('floatingVideo');
    const closeBtn = document.querySelector('.close-video-btn');
    const video = document.getElementById('promoVideo');

    if (showBtn) {
        showBtn.addEventListener('click', function() {
            videoContainer.style.display = 'block';
            video.play();
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            videoContainer.style.display = 'none';
            video.pause();
            video.currentTime = 0;
        });
    }
});