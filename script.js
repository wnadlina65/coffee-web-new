/*====To display current year====*/
document.addEventListener('DOMContentLoaded', function() {
    var currentYear = new Date().getFullYear();
    document.getElementById('currentYear').textContent = currentYear;

    /*====Hamburger Menu Toggle for Mobile & Tablet====*/
    var menuIcon = document.getElementById('menu-icon');
    var navBar = document.querySelector('.nav-bar');

    if (menuIcon && navBar) {
        function toggleMenu() {
            var isOpen = navBar.classList.toggle('open');
            menuIcon.classList.toggle('bx-x', isOpen);
            menuIcon.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        }

        function closeMenu() {
            navBar.classList.remove('open');
            menuIcon.classList.remove('bx-x');
            menuIcon.setAttribute('aria-expanded', 'false');
        }

        menuIcon.addEventListener('click', toggleMenu);
        menuIcon.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleMenu();
            }
        });

        navBar.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', function(e) {
            if (navBar.classList.contains('open') && !navBar.contains(e.target) && !menuIcon.contains(e.target)) {
                closeMenu();
            }
        });

        window.addEventListener('resize', function() {
            if (window.innerWidth > 1024 && navBar.classList.contains('open')) {
                closeMenu();
            }
        });
    }
});

/*====Initialize SwiperJS====*/
const swiper = new Swiper('.js-review-slider', {
    loop: true,
    grabCursor: true,
    spaceBetween: 30,

    //Pagination bullets
    pagination:{
        el: '.js-review-pagination',
        clickable: true,
        dynamicBullets: true
    },

    //Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    //Responsive breakpoints
    breakpoints:{
        0:{
            slidesPerView: 1
        },
        768:{
            slidesPerView: 2
        },
        1024:{
            slidesPerView: 3
        }
    }
});