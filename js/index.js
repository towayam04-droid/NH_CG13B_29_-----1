window.addEventListener("load", () => {
    // 1. リロード時にページ最上部へ強制移動（画面が下がるのを防ぐ）
    window.scrollTo(0, 0);

    // 2. ブラウザのスクロール復元機能をマニュアルに設定
    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    // GSAPタイムラインの設定
    const tl = gsap.timeline({
        defaults: { ease: "power4.out", duration: 1.2 },
    });

    tl.to(".fv-inner", {
        opacity: 1,
        scale: 1,
        duration: 1.0,
    })
        .to(
            ".fv-character img",
            {
                opacity: 1,
                x: 0,
                // CSS側の初期値 translate: 100px から 0 へ
            },
            "<",
        ) // 直前のアニメーションと同時に開始

        // --- 手順3: scrollがスケールで出現 ---
        .to(
            ".fv-scroll",
            {
                opacity: 1,
                scale: 1,
                duration: 0.8,
            },
            "-=0.6",
        ) // 少し早めに開始して流れをスムーズに

        // --- 手順4: titleが出現 ---
        .to(
            ".fv-title",
            {
                opacity: 1,
                y: 0,
                // CSS側の初期値 translate: 0 20px から 0 へ
            },
            "-=0.4",
        );
});

const observerOptions = {
    root: null,
    threshold: 0.2, // 20%見えたら実行
};

// ------------------------------------------
// 💡 section2
// ------------------------------------------

// 変更点1: 監視対象を「右側のコンテンツ」から「セクション2全体」に変更
const section2 = document.querySelector(".section2");

const options = {
    root: null,
    // 変更点2: 画面の下端から少し（10%ほど）内側に入ったら発火させる設定
    // "0px" だと見えた瞬間に発火しますが、少しゆとりを持たせるなら "-10%" くらいが自然です
    rootMargin: "0px 0px -10% 0px",
    threshold: 0, // 変更点3: 1pxでも条件（rootMarginのライン）に触れたら発火
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            // 監視対象（section2）が見えたら、中身のクラスを一斉につける

            // 1. 右側のコンテンツ
            const rightContent = entry.target.querySelector(
                ".section2-contents__right",
            );
            if (rightContent) rightContent.classList.add("is-visible");

            // 2. 左側の画像たち
            const leftImages = entry.target.querySelectorAll(
                ".section2-contents__left img",
            );
            leftImages.forEach((img) => {
                img.classList.add("is-visible");
            });

            // 3. 背景のライン（斜めの棒）
            // ※HTML側のクラス名が .diagonal-bar-set か .js-fade-item か要確認
            // 前回のCSSを見ると .diagonal-bar-set が動く対象のようなので、そちらを指定します
            const bgElements =
                entry.target.querySelectorAll(".diagonal-bar-set");
            bgElements.forEach((item) => {
                item.classList.add("is-visible");
            });

            // 一度動いたら監視を解除
            observer.unobserve(entry.target);
        }
    });
}, options);

if (section2) {
    observer.observe(section2);
}

// --- 以下、GSAPの部分はそのまま ---
gsap.to(".section3__pattern-full-layer1", {
    backgroundPosition: "-1200px 1200px",
    duration: 60,
    ease: "none",
    repeat: -1,
});

gsap.to(".section3__pattern-full-layer2", {
    backgroundPosition: "-1200px 1200px",
    duration: 80,
    repeat: -1,
});
// ------------------------------------------
// 💡 section4
// ------------------------------------------

const swiper4 = new Swiper(".section4__swiper", {
    loop: true,
    centeredSlides: true,
    slidesPerView: 1.5,
    spaceBetween: 20,
    loopedSlides: 5,
    watchSlidesProgress: true,
    speed: 600,

    pagination: {
        el: ".section4__pagination",
        clickable: true,
        renderBullet: function (index, className) {
            if (index < 5) {
                return '<span class="' + className + '"></span>';
            }
            return "";
        },
    },

    on: {
        slideChange: function () {
            // 現在のスライド番号を5で割った余り(0〜4)を計算
            const realIndex = this.realIndex % 5;
            const bullets = document.querySelectorAll(
                ".section4__pagination .swiper-pagination-bullet",
            );

            bullets.forEach((bullet, i) => {
                if (i === realIndex) {
                    bullet.classList.add("swiper-pagination-bullet-active");
                } else {
                    bullet.classList.remove("swiper-pagination-bullet-active");
                }
            });
        },
    },
    breakpoints: {
        // 576px以上
        576: {
            slidesPerView: 2,
            spaceBetween: 24,
        },
        // 768px以上
        768: {
            slidesPerView: 2.6,
            spaceBetween: 32,
        },
        // 1024px以上
        1024: {
            slidesPerView: 4,
            spaceBetween: 48,
        },
    },

    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
});

// ------------------------------------------
// 💡 section5
// ------------------------------------------
gsap.registerPlugin(ScrollTrigger);

// パネル取得
const panels = gsap.utils.toArray(".section5__panel");

// ブロック数を30に設定
const BLOCK_COUNT = 60;

// タイムライン設定
const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".section5__container",
        start: "top top",
        end: "+=12000",
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
    },
});

// 各パネルのアニメーション設定
panels.forEach((panel, i) => {
    const stack = panel.querySelector(".section5__block-stack");

    // ブロック生成
    if (stack) {
        stack.innerHTML = Array(BLOCK_COUNT)
            .fill('<div class="section5__block"></div>')
            .join("");
    }

    const blocks = panel.querySelectorAll(".section5__block");

    // 1. パネルを右からスライドイン
    tl.to(panel, {
        x: 0,
        ease: "power2.out",
        duration: 4,
    });

    // 2. ブロックを落下
    if (blocks.length > 0) {
        tl.to(
            blocks,
            {
                y: 0,
                stagger: 0.5,
                duration: 5,
            },
            "-=3.5",
        );
    }

    // 最初のパネルの時だけスクロールダウン表示
    if (i === 0) {
        tl.to(".scrolldown1", { autoAlpha: 1, duration: 0.5 }, "-=1.0");
    }

    // 最後のパネル以外は余韻を持たせる
    if (i < panels.length - 1) {
        tl.to({}, { duration: 2 });
    }
});

// ▼▼▼ Swiper Initialization ▼▼▼
document.querySelectorAll(".section5__panel").forEach((panel) => {
    const swiperEl = panel.querySelector(".section5__swiper");

    // パネル内の .slider-controls にある矢印を取得
    const controls = panel.querySelector(".slider-controls");
    const nextBtn = controls
        ? controls.querySelector(".swiper-button-next")
        : null;
    const prevBtn = controls
        ? controls.querySelector(".swiper-button-prev")
        : null;
    const paginationEl = swiperEl.querySelector(".swiper-pagination");

    if (swiperEl) {
        new Swiper(swiperEl, {
            // ▼ SP (<=768px): 縦2行 × 横1列
            slidesPerView: 1,
            spaceBetween: 20,

            // ★重要：Gridを使う時はloopをfalseにしないとページネーションが壊れます
            loop: false,

            grid: {
                rows: 2,
                fill: "row",
            },

            navigation: {
                nextEl: nextBtn,
                prevEl: prevBtn,
            },
            pagination: {
                el: paginationEl,
                clickable: true,
            },

            // ▼ PC (>768px): 横3列 (Grid解除)
            breakpoints: {
                769: {
                    slidesPerView: 4,
                    spaceBetween: 24,
                    loop: true, // PCでは無限ループ有効
                    grid: {
                        rows: 1, // PCでは1行に戻す
                    },
                },
            },
        });
    }
});
// ------------------------------------------
// 💡 section6
// ------------------------------------------
// index.js の一番下などに追加
function delayScrollAnime() {
    var time = 0.05; //遅延時間を増やす秒数の値
    var value = time;
    $(".delayScroll").each(function () {
        var parent = this; //親要素を取得
        var elemPos = $(this).offset().top; //要素の位置まで来たら
        var scroll = $(window).scrollTop(); //スクロール値を取得
        var windowHeight = $(window).height(); //画面の高さを取得
        var childs = $(this).children(); //子要素を取得

        if (scroll >= elemPos - windowHeight && !$(parent).hasClass("play")) {
            //指定領域内にスクロールが入ったらまた親要素にクラスplayがなければ
            $(childs).each(function () {
                if (!$(this).hasClass("fadeUp")) {
                    //アニメーションのクラス名が指定されているかどうかをチェック

                    $(parent).addClass("play"); //親要素にクラス名playを追加
                    $(this).css("animation-delay", value + "s"); //アニメーション遅延のCSS animation-delayを追加し
                    $(this).addClass("fadeUp"); //アニメーションのクラス名を追加
                    value = value + time; //delay時間を増加させる

                    //全ての処理を終わったらplayを外す
                    var index = $(childs).index(this);
                    if (childs.length - 1 == index) {
                        $(parent).removeClass("play");
                    }
                }
            });
        } else {
            $(childs).removeClass("fadeUp"); //アニメーションのクラス名を削除
            value = time; //delay初期値の数値に戻す
        }
    });
}

// 画面をスクロールをしたら動かしたい場合の記述
$(window).scroll(function () {
    delayScrollAnime(); /* アニメーション用の関数を呼ぶ*/
}); // ここまで画面をスクロールをしたら動かしたい場合の記述

// 画面が読み込まれたらすぐに動かしたい場合の記述
$(window).on("load", function () {
    delayScrollAnime(); /* アニメーション用の関数を呼ぶ*/
}); // ここまで画面が読み込まれたらすぐに動かしたい場合の記述

const shakeElement = (img) => {
    // クラスを付与して揺らす
    img.classList.add("is-shaking");

    // アニメーションが終わったらクラスを外す（次にまた揺らるようにするため）
    img.addEventListener(
        "animationend",
        () => {
            img.classList.remove("is-shaking");
        },
        { once: true },
    );

    // 1秒〜5秒の間でランダムな時間を計算して、次の実行を予約する
    const nextTime = Math.floor(Math.random() * 4000) + 1000;
    setTimeout(() => shakeElement(img), nextTime);
};

// 全ての対象画像に対して実行を開始
document.querySelectorAll(".sns-block img").forEach((img) => {
    shakeElement(img);
});
