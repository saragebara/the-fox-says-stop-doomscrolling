(function () {
    const DOOMSCROLL_TIME = 60000;
    const FADE_TIME = 60000;

    const foxContainer = document.createElement("div");
    foxContainer.style.cssText =
        "position:fixed;" +
        "top:0;" +
        "left:0;" +
        "width:100vw;" +
        "height:100vh;" +
        "pointer-events:none;" +
        "z-index:2147483647;";

    const foxImage = document.createElement("img");
    foxImage.style.cssText =
        "width:100%;" +
        "height:100%;" +
        "opacity:0;" +
        `transition:opacity ${FADE_TIME}ms linear;` +
        "object-fit:cover;";

    foxImage.src = chrome.runtime.getURL("heroic_fox.jpg");

    document.body.appendChild(foxContainer);
    foxContainer.appendChild(foxImage);

    setTimeout(() => {
        foxContainer.style.pointerEvents = "auto";
        foxImage.style.opacity = "1";
    }, DOOMSCROLL_TIME);
})();
