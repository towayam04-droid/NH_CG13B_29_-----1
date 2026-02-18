$(function () {
    // ハンバーガーボタン・メニュー展開
    $(".openbtn").click(function () {
        $(this).toggleClass("active");
        $("#g-nav").toggleClass("panelactive");
        $("#js-overlay").toggleClass("is-active");
        $("body").toggleClass("no-scroll");
    });

    // リンククリック時・オーバーレイクリック時にメニューを閉じる
    $("#g-nav a, #js-overlay").click(function () {
        $(".openbtn").removeClass("active");
        $("#g-nav").removeClass("panelactive");
        $("#js-overlay").removeClass("is-active");
        $("body").removeClass("no-scroll");
    });

    // アコーディオン制御
    $(".accordion-title").on("click", function () {
        var findElm = $(this).next(".accordion-box");

        if ($(this).hasClass("close")) {
            $(this).removeClass("close");
            $(findElm).slideUp(500);
        } else {
            // 他を閉じてから自分を開く
            $(".accordion-title").removeClass("close");
            $(".accordion-box").slideUp(500);
            $(this).addClass("close");
            $(findElm).slideDown(500);
        }
    });
});
