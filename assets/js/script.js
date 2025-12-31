// モバイル時にクリックでdropdown表示
document.addEventListener("DOMContentLoaded", function () {
    const navItems = document.querySelectorAll('.nav-item');
    const body = document.querySelector('body');

    navItems.forEach(item => {
        item.addEventListener('click', function (event) {
            if (window.innerWidth <= 720) {
                event.stopPropagation();
                const dropdown = item.querySelector('.dropdown');

                if (dropdown) {
                    document.querySelectorAll('.dropdown').forEach(drop => {
                        if (drop !== dropdown) {
                            drop.style.display = 'none';
                        }
                    });

                    dropdown.style.display = dropdown.style.display === 'flex' ? 'none' : 'flex';
                }
            }
        });
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 720) {
            document.querySelectorAll('.dropdown').forEach(drop => {
                drop.style.display = '';
            });
        }
    });

    body.addEventListener('click', function () {
        document.querySelectorAll('.dropdown').forEach(drop => {
            drop.style.display = 'none';
        });
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth <= 720) {
            document.querySelectorAll('.dropdown').forEach(drop => {
                drop.style.display = 'none';
            });
        } else {
            document.querySelectorAll('.dropdown').forEach(drop => {
                drop.style.display = '';
            });
        }
    });
});

//kv
var swiper = new Swiper('.kv__swiper-container', {
    loop: true,
    autoplay: {
        delay: 5000,
    },
    pagination: {
        el: '.kv__pagination',
        clickable: true,
    },
});

//sakura
document.addEventListener("DOMContentLoaded", () => {
    function createSakura(imageUrl) {
        const sakura = document.createElement("div");
        sakura.classList.add("sakura");

        sakura.style.left = Math.random() * 100 + "vw";

        const size = Math.random() * 15 + 10;
        sakura.style.width = size + "px";
        sakura.style.height = size + "px";

        sakura.style.backgroundImage = `url(${imageUrl})`;
        sakura.style.backgroundSize = "contain";
        sakura.style.backgroundRepeat = "no-repeat";

        const duration = Math.random() * 3 + 6;
        sakura.style.animationDuration = duration + "s";

        document.body.appendChild(sakura);

        setTimeout(() => {
            sakura.remove();
        }, duration * 1000);
    }

    setInterval(() => {
        createSakura("https://intp.site/2515/toricolate/assets/img/common/hanabira.png");
        createSakura("https://intp.site/2515/toricolate/assets/img/common/hanabira2.png");
    }, 500);
});



//カートsns
document.addEventListener("DOMContentLoaded", () => {
    const cart = document.querySelector(".cart__icon");
    const sns = document.querySelector(".sns");

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            cart.style.backgroundColor = "#EAA4A0";
        } else {
            cart.style.backgroundColor = "#8D6A3D";
        }
    });

    observer.observe(sns);
});

