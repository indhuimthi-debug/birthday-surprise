document.addEventListener("DOMContentLoaded", function () {

    console.log("Birthday website loaded ❤️");


    /* ================================================= */
    /* GET ELEMENTS */
    /* ================================================= */

    const introPage =
        document.getElementById("introPage");

    const passwordPage =
        document.getElementById("passwordPage");

    const darkRoom =
        document.getElementById("darkRoom");

    const birthdayRoom =
        document.getElementById("birthdayRoom");

    const wishesSection =
        document.getElementById("wishesSection");

    const letterSection =
        document.getElementById("letterSection");

    const finalSection =
        document.getElementById("finalSection");


    const yesBtn =
        document.getElementById("yesBtn");

    const noBtn =
        document.getElementById("noBtn");

    const passwordInput =
        document.getElementById("passwordInput");

    const passwordBtn =
        document.getElementById("passwordBtn");

    const passwordError =
        document.getElementById("passwordError");

    const lightsBtn =
        document.getElementById("lightsBtn");

    const cake =
        document.getElementById("cake");

    const flame =
        document.getElementById("flame");

    const cakeMessage =
        document.getElementById("cakeMessage");

    const wishBtn =
        document.getElementById("wishBtn");

    const finalBtn =
        document.getElementById("finalBtn");

    const finalCard =
        document.getElementById("finalCard");

    const openSurpriseBtn =
        document.getElementById("openSurpriseBtn");

    const loveAnimation =
        document.getElementById("loveAnimation");

    const photosSection =
        document.getElementById("photosSection");

    const loveLetterBtn =
        document.getElementById("loveLetterBtn");

    const lastLetter =
        document.getElementById("lastLetter");

    const photoCounter =
        document.getElementById("photoCounter");


    /* ================================================= */
    /* HELPER */
    /* ================================================= */

    function hideAllPages() {

        introPage.style.display = "none";

        passwordPage.style.display = "none";

        darkRoom.style.display = "none";

        birthdayRoom.style.display = "none";

        wishesSection.style.display = "none";

        letterSection.style.display = "none";

        finalSection.style.display = "none";
    }


    /* ================================================= */
    /* START */
    /* ================================================= */

    hideAllPages();

    introPage.style.display = "flex";


    /* ================================================= */
    /* YES BUTTON */
    /* ================================================= */

    yesBtn.addEventListener("click", function () {

        console.log("YES clicked ❤️");

        hideAllPages();

        passwordPage.style.display = "flex";

        passwordInput.value = "";

        passwordError.textContent = "";

        setTimeout(function () {
            passwordInput.focus();
        }, 200);

    });


    /* ================================================= */
    /* NO BUTTON */
    /* ================================================= */

    function moveNoButton(event) {

        if (event) {
            event.preventDefault();
        }

        const buttonWidth =
            noBtn.offsetWidth;

        const buttonHeight =
            noBtn.offsetHeight;

        const maxX =
            Math.max(
                10,
                window.innerWidth - buttonWidth - 10
            );

        const maxY =
            Math.max(
                10,
                window.innerHeight - buttonHeight - 10
            );

        const randomX =
            Math.floor(
                Math.random() * maxX
            );

        const randomY =
            Math.floor(
                Math.random() * maxY
            );

        noBtn.style.position = "fixed";

        noBtn.style.left =
            randomX + "px";

        noBtn.style.top =
            randomY + "px";

        noBtn.style.zIndex = "9999";
    }


    noBtn.addEventListener(
        "mouseenter",
        moveNoButton
    );

    noBtn.addEventListener(
        "touchstart",
        moveNoButton,
        { passive: false }
    );

    noBtn.addEventListener(
        "click",
        moveNoButton
    );


    /* ================================================= */
    /* PASSWORD */
    /* ================================================= */

    function checkPassword() {

        const enteredPassword =
            passwordInput.value.trim();

        if (enteredPassword === "280804") {

            console.log("Password correct ❤️");

            passwordError.textContent =
                "Unlocked! ❤️";

            setTimeout(function () {

                hideAllPages();

                darkRoom.style.display = "flex";

            }, 500);

        } else {

            passwordError.textContent =
                "Wrong password... Try again ❤️";

            passwordInput.value = "";

            passwordInput.focus();
        }
    }


    passwordBtn.addEventListener(
        "click",
        checkPassword
    );


    passwordInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                checkPassword();

            }

        }
    );


    /* ================================================= */
    /* LIGHTS */
    /* ================================================= */

    lightsBtn.addEventListener(
        "click",
        function () {

            console.log("Lights ON 💡");

            darkRoom.style.display = "none";

            birthdayRoom.style.display = "block";

            birthdayRoom.classList.add(
                "lights-on"
            );

        }
    );


    /* ================================================= */
    /* CAKE */
    /* ================================================= */

    let cakeOpened = false;


    cake.addEventListener(
        "click",
        function () {

            if (cakeOpened) {
                return;
            }

            cakeOpened = true;

            cake.classList.add("cake-cut");

            if (flame) {
                flame.style.display = "none";
            }

            cakeMessage.textContent =
                "🎂 CAKE CUT! HAPPY BIRTHDAY THANGOO! 🎉❤️";

            createConfetti();


            setTimeout(function () {

                birthdayRoom.style.display =
                    "none";

                wishesSection.style.display =
                    "flex";

            }, 1800);

        }
    );


    /* ================================================= */
    /* WISH BUTTON */
    /* ================================================= */

    wishBtn.addEventListener(
        "click",
        function () {

            wishesSection.style.display =
                "none";

            letterSection.style.display =
                "flex";

        }
    );


    /* ================================================= */
    /* FINAL BUTTON */
    /* ================================================= */

    finalBtn.addEventListener(
        "click",
        function () {

            letterSection.style.display =
                "none";

            finalSection.style.display =
                "flex";

            createConfetti();

        }
    );


    /* ================================================= */
    /* OPEN MY SURPRISE */
    /* ================================================= */

    openSurpriseBtn.addEventListener(
        "click",
        function () {

            finalCard.style.display =
                "none";

            loveAnimation.style.display =
                "flex";


            createLoveParticles();


            setTimeout(function () {

                loveAnimation.style.display =
                    "none";

                photosSection.style.display =
                    "block";

            }, 3000);

        }
    );


    /* ================================================= */
    /* PHOTO FLIP */
    /* ================================================= */

    const memoryCards =
        document.querySelectorAll(
            ".memory-card"
        );

    let openedPhotos = 0;


    memoryCards.forEach(function (card) {

        card.addEventListener(
            "click",
            function () {

                if (
                    !card.classList.contains(
                        "flipped"
                    )
                ) {

                    card.classList.add(
                        "flipped"
                    );

                    openedPhotos++;

                    photoCounter.textContent =
                        openedPhotos +
                        " / 4 memories opened ❤️";


                    if (openedPhotos === 4) {

                        loveLetterBtn.classList.add(
                            "unlocked"
                        );

                        photoCounter.textContent =
                            "All 4 memories opened! ❤️ Now open the final letter 💌";

                    }

                }

            }
        );

    });


    /* ================================================= */
    /* LOVE LETTER */
    /* ================================================= */

    loveLetterBtn.addEventListener(
        "click",
        function () {

            if (openedPhotos < 4) {
                return;
            }

            photosSection.style.display =
                "none";

            lastLetter.style.display =
                "flex";

        }
    );


    /* ================================================= */
    /* CONFETTI */
    /* ================================================= */

    function createConfetti() {

        const colors = [
            "#ff3030",
            "#ffd84d",
            "#ffffff",
            "#ff66aa"
        ];


        for (
            let i = 0;
            i < 100;
            i++
        ) {

            const confetti =
                document.createElement("div");

            confetti.style.position =
                "fixed";

            confetti.style.width =
                Math.random() * 8 + 5 + "px";

            confetti.style.height =
                Math.random() * 12 + 8 + "px";

            confetti.style.left =
                "50%";

            confetti.style.top =
                "50%";

            confetti.style.backgroundColor =
                colors[
                    Math.floor(
                        Math.random() *
                        colors.length
                    )
                ];

            confetti.style.zIndex =
                "99999";

            confetti.style.pointerEvents =
                "none";

            document.body.appendChild(
                confetti
            );


            const x =
                Math.random() * 1000 - 500;

            const y =
                Math.random() * 800 - 400;

            const rotation =
                Math.random() * 720;


            confetti.animate(
                [
                    {
                        transform:
                            "translate(0,0) rotate(0deg)",
                        opacity: 1
                    },

                    {
                        transform:
                            `translate(${x}px, ${y}px) rotate(${rotation}deg)`,
                        opacity: 0
                    }
                ],
                {
                    duration: 1600,
                    easing: "ease-out"
                }
            );


            setTimeout(
                function () {
                    confetti.remove();
                },
                1700
            );

        }

    }


    /* ================================================= */
    /* LOVE PARTICLES */
    /* ================================================= */

    function createLoveParticles() {

        const emojis = [
            "❤️",
            "💗",
            "💖",
            "💕",
            "💛"
        ];


        for (
            let i = 0;
            i < 35;
            i++
        ) {

            const heart =
                document.createElement("div");

            heart.textContent =
                emojis[
                    Math.floor(
                        Math.random() *
                        emojis.length
                    )
                ];

            heart.style.position =
                "fixed";

            heart.style.left =
                Math.random() * 100 + "%";

            heart.style.top =
                "60%";

            heart.style.fontSize =
                Math.random() * 25 + 20 + "px";

            heart.style.zIndex =
                "100";

            heart.style.pointerEvents =
                "none";

            document.body.appendChild(
                heart
            );


            const randomX =
                Math.random() * 300 - 150;

            const randomY =
                Math.random() * 500 + 250;


            heart.animate(
                [
                    {
                        transform:
                            "translate(0,0) scale(0.5)",
                        opacity: 1
                    },

                    {
                        transform:
                            `translate(${randomX}px, -${randomY}px) scale(1.4)`,
                        opacity: 0
                    }
                ],
                {
                    duration:
                        2200 +
                        Math.random() * 1000,

                    easing: "ease-out"
                }
            );


            setTimeout(
                function () {
                    heart.remove();
                },
                3500
            );

        }

    }

});