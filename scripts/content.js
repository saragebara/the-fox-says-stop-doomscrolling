(function () {
    const DOOMSCROLL_TIME = 60000; //1 minute timer before fading
    const FADE_TIME = 60000; //1 minute to fade in and become completely opaque

    const foxContainer = document.createElement("div"); //container storing fox image
    foxContainer.style.cssText =
        "position:fixed;" +
        "top:0;" +
        "left:0;" +
        "width:100vw;" +
        "height:100vh;" +
        "pointer-events:none;" +
        "z-index:2147483647;";

    const foxImage = document.createElement("img"); //fox image 
    foxImage.style.cssText =
        "width:100%;" +
        "height:100%;" +
        "opacity:0;" +
        `transition:opacity ${FADE_TIME}ms linear;` + //opacity animation based on fade time
        "object-fit:cover;";

    foxImage.src = chrome.runtime.getURL("heroic_fox.jpg");

    //audio settings - google chrome only allows audio to play following user interaction
    let audioUnlocked = false;

    //function to counteract chrome restrictions on audio
    function unlockAudio() {
        if (audioUnlocked) return;

        wind.play().then(() => {
            wind.pause(); //immediately pause after playing
            wind.currentTime = 0; //set time to 0
            audioUnlocked = true; //setting audio as unlocked and logging to console
            console.log("Audio unlocked");
        }).catch(() => {}); 
        //removing event listeners for click/scroll since they took effect 
        document.removeEventListener("click", unlockAudio);
        document.removeEventListener("scroll", unlockAudio);
    }

    //adding listeners for user interaction (click/scroll) to get audio "playing"
    //since this audio pauses immediately, we can play it later when we actually want it
    document.addEventListener("click", unlockAudio);
    document.addEventListener("scroll", unlockAudio);

    //the ambiant arctic wind noise to really take you out of the scrolling
    const wind = new Audio(chrome.runtime.getURL("arctic_wind_noise.mp3"));
    wind.volume = 0; 
    wind.loop = true;

    document.body.appendChild(foxContainer);
    foxContainer.appendChild(foxImage);

    setTimeout(() => {
        foxContainer.style.pointerEvents = "auto";
        foxImage.style.opacity = "1";

        wind.play().then(() => {
            console.log("Wind started");
        }).catch(err => {
            console.log("Autoplay blocked:", err);
        });
        
        const startTime = performance.now();

        //function to fade audio based on elapsed time from the image initially fading in
        function fadeAudio(now) {
            const elapsed = now - startTime;
            const progress = Math.min(Math.max(elapsed/FADE_TIME, 0), 1); //constraining to be between 0 and 1 to avoid errors

            wind.volume = progress*0.4; //40% volume so ears don't get blasted

            if (progress<1) {
                requestAnimationFrame(fadeAudio);
            }
        }
        requestAnimationFrame(fadeAudio);

    }, DOOMSCROLL_TIME);
})();
