// ========== Efek imut: floating hearts saat klik ==========
var heartEmojis = ['💕', '💖', '💗', '❤️', '🌸', '✨'];

function spawnHearts(clientX, clientY, count) {
    count = count || 8;
    for (var i = 0; i < count; i++) {
        (function (j) {
            setTimeout(function () {
                var el = document.createElement('div');
                el.className = 'floating-heart';
                el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                var angle = (Math.PI * 2 * j) / count + Math.random() * 0.5;
                var dist = 60 + Math.random() * 80;
                var tx = (Math.cos(angle) * dist) + 'px';
                var ty = (Math.sin(angle) * dist - 40) + 'px';
                el.style.left = clientX + 'px';
                el.style.top = clientY + 'px';
                el.style.setProperty('--tx', tx);
                el.style.setProperty('--ty', ty);
                document.body.appendChild(el);
                setTimeout(function () {
                    el.remove();
                }, 1200);
            }, j * 35);
        })(i);
    }
}

// ========== Background music ==========
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

if (bgMusic && musicBtn) {
    musicBtn.classList.add('paused');
    musicBtn.addEventListener('click', function () {
        if (bgMusic.paused) {
            bgMusic.play().catch(function () {});
            musicBtn.classList.remove('paused');
            musicBtn.classList.add('playing');
        } else {
            bgMusic.pause();
            musicBtn.classList.add('paused');
            musicBtn.classList.remove('playing');
        }
    });
    bgMusic.addEventListener('play', function () {
        musicBtn.classList.remove('paused');
        musicBtn.classList.add('playing');
    });
    bgMusic.addEventListener('pause', function () {
        musicBtn.classList.add('paused');
        musicBtn.classList.remove('playing');
    });
}

// ========== Slide 1 → Slide 2 ==========
const slide1 = document.getElementById('slide1');
const slide2 = document.getElementById('slide2');
const slide3 = document.getElementById('slide3');
const btnContinue = document.getElementById('btnContinue');
const btnContinue2 = document.getElementById('btnContinue2');
const slidePhoto = document.getElementById('slidePhoto');
const photoFrame = document.querySelector('.photo-frame');

function goToSlide2(e) {
    if (!slide1.classList.contains('active')) return;
    if (e && e.clientX != null) spawnHearts(e.clientX, e.clientY, 10);
    slide1.classList.add('leave');
    if (btnContinue) btnContinue.style.pointerEvents = 'none';
    slide1.style.pointerEvents = 'none';
    setTimeout(function () {
        slide1.classList.remove('active', 'leave');
        slide2.classList.add('active');
    }, 500);
}

function goToSlide3(e) {
    if (!slide2.classList.contains('active')) return;
    if (e && e.clientX != null) spawnHearts(e.clientX, e.clientY, 10);
    slide2.classList.add('leave');
    if (btnContinue2) btnContinue2.style.pointerEvents = 'none';
    slide2.style.pointerEvents = 'none';
    setTimeout(function () {
        slide2.classList.remove('active', 'leave');
        slide3.classList.add('active');
    }, 500);
}

if (btnContinue) btnContinue.addEventListener('click', function (e) {
    goToSlide2(e);
});
if (slide1) slide1.addEventListener('click', function (e) {
    if (e.target === btnContinue) return;
    goToSlide2(e);
});

if (btnContinue2) btnContinue2.addEventListener('click', function (e) {
    goToSlide3(e);
});
if (slide2) slide2.addEventListener('click', function (e) {
    if (e.target === btnContinue2) return;
    goToSlide3(e);
});

// Photo load: slide 1
if (slidePhoto) {
    if (slidePhoto.complete && slidePhoto.naturalWidth > 0) {
        slidePhoto.classList.add('loaded');
        if (photoFrame) photoFrame.classList.add('has-photo');
    } else {
        slidePhoto.addEventListener('load', function () {
            slidePhoto.classList.add('loaded');
            if (photoFrame) photoFrame.classList.add('has-photo');
        });
        slidePhoto.addEventListener('error', function () {
            slidePhoto.style.display = 'none';
        });
    }
}

// Photo load: slide 2
var slide2Photo = document.getElementById('slide2Photo');
var slide2PhotoFrame = document.querySelector('.photo-frame-slide2');
if (slide2Photo) {
    if (slide2Photo.complete && slide2Photo.naturalWidth > 0) {
        slide2Photo.classList.add('loaded');
        if (slide2PhotoFrame) slide2PhotoFrame.classList.add('has-photo');
    } else {
        slide2Photo.addEventListener('load', function () {
            slide2Photo.classList.add('loaded');
            if (slide2PhotoFrame) slide2PhotoFrame.classList.add('has-photo');
        });
        slide2Photo.addEventListener('error', function () {
            slide2Photo.style.display = 'none';
        });
    }
}

// Photo load: slide 3
var slide3Photo = document.getElementById('slide3Photo');
var slide3PhotoFrame = document.querySelector('.photo-frame-slide3');
if (slide3Photo) {
    if (slide3Photo.complete && slide3Photo.naturalWidth > 0) {
        slide3Photo.classList.add('loaded');
        if (slide3PhotoFrame) slide3PhotoFrame.classList.add('has-photo');
    } else {
        slide3Photo.addEventListener('load', function () {
            slide3Photo.classList.add('loaded');
            if (slide3PhotoFrame) slide3PhotoFrame.classList.add('has-photo');
        });
        slide3Photo.addEventListener('error', function () {
            slide3Photo.style.display = 'none';
        });
    }
}

// ========== Maafkan / Tidak buttons ==========
const noMessages = [
    'Tidak',
    'Yakin?',
    'Pikir lagi dong 😢',
    'Please?',
    'Jangan dong 🥺',
    'Aku beneran minta maaf...',
    'Coba lagi?',
    'Terakhir kali?',
    'Pretty please? 💕',
    'Aku janji bakal lebih baik!',
    'Jangan marah ya 😭',
    'Maafkan aku dong...',
];

let noClickCount = 0;
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

function handleNoClick(e) {
    noClickCount++;
    var index = Math.min(noClickCount - 1, noMessages.length - 1);
    noBtn.textContent = noMessages[index];

    noBtn.classList.add('wiggle');
    setTimeout(function () {
        noBtn.classList.remove('wiggle');
    }, 500);

    if (e && e.clientX != null) spawnHearts(e.clientX, e.clientY, 4);

    var currentSize = 1 + noClickCount * 0.15;
    yesBtn.style.transform = 'scale(' + Math.min(currentSize, 2.2) + ')';
}

function handleYesClick(e) {
    if (e) {
        var x = e.clientX || window.innerWidth / 2;
        var y = e.clientY || window.innerHeight / 2;
        spawnHearts(x, y, 20);
    }
    setTimeout(function () {
        window.location.href = 'yes_page.html';
    }, 600);
}

if (noBtn) noBtn.addEventListener('click', handleNoClick);
if (yesBtn) yesBtn.addEventListener('click', handleYesClick);
