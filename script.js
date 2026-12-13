
/* =================================
   1. CHARACTER ELEMENTS
================================= */

const character = document.getElementById("portfolioCharacter");
const characterContainer = document.querySelector(".character-container");


/* =================================
   2. 3D CHARACTER MOUSE MOVEMENT
================================= */

characterContainer.addEventListener("mousemove", function(event) {

    const rect = characterContainer.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Cursor direction
    const horizontal = (x - centerX) / centerX;
    const vertical = (y - centerY) / centerY;

    // Character movement
    const moveX = horizontal * 8;
    const moveY = vertical * 8;

    // Dynamic 3D depth
    const distance = Math.sqrt(
        horizontal * horizontal + vertical * vertical
    );

    const scale = 1.04 - (Math.min(distance, 1) * 0.03);

    // 3D rotation
    const rotateY = horizontal * 12;
    const rotateX = vertical * -10;

    character.style.transform =
        `translate(${moveX}px, ${moveY}px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(${scale})`;

});


// Return character to normal position

characterContainer.addEventListener("mouseleave", function() {

    character.style.transform =
        "translate(0, 0) rotateX(0deg) rotateY(0deg) scale(1)";

});


/* =================================
   3. WELCOME POPUP
================================= */

const welcomePopup = document.getElementById("welcomePopup");

if (welcomePopup) {

    setTimeout(function() {

        welcomePopup.style.transition = "opacity 0.8s ease";
        welcomePopup.style.opacity = "0";

        setTimeout(function() {
            welcomePopup.style.display = "none";
        }, 800);

    }, 4000);

}


/* =================================
   4. CHARACTER CLICK BOUNCE
   + FLOATING HEARTS
================================= */

character.addEventListener("click", function() {

    const currentTransform =
        character.style.transform || "scale(1)";

    character.animate(
        [
            { transform: currentTransform },
            { transform: "scale(1.08) translateY(-15px)" },
            { transform: currentTransform }
        ],
        {
            duration: 500,
            easing: "ease-in-out"
        }
    );

    const rect = character.getBoundingClientRect();

    for (let i = 0; i < 5; i++) {

        const heart = document.createElement("span");

        heart.innerHTML = "♡";
        heart.classList.add("floating-heart");

        heart.style.left =
            rect.left + rect.width / 2 +
            (Math.random() * 100 - 50) + "px";

        heart.style.top =
            rect.top + rect.height / 2 + "px";

        document.body.appendChild(heart);

        setTimeout(function() {
            heart.remove();
        }, 1500);

    }

});


/* =================================
   5. TYPING ANIMATION
================================= */

const heading = document.querySelector(".intro h1");

if (heading) {

    const message = "Hi, I'm Shravani!";

    heading.textContent = "";

    let letterIndex = 0;

    function typeName() {

        if (letterIndex < message.length) {

            heading.textContent += message.charAt(letterIndex);

            letterIndex++;

            setTimeout(typeName, 100);

        }

    }

    typeName();

}


/* =================================
   6. EXPLORE BUTTON
================================= */

const exploreButton = document.getElementById("exploreButton");

if (exploreButton) {

    exploreButton.addEventListener("click", function() {

        document.getElementById("about").scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* =================================
   7. FLOATING BACKGROUND HEARTS
================================= */

const heartContainer = document.getElementById("backgroundHearts");

function createBackgroundHeart() {

    if (!heartContainer) return;

    const heart = document.createElement("span");

    heart.classList.add("background-heart");
    heart.textContent = "♡";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 15) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 5) + "s";

    heartContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 11000);

}

if (heartContainer) {
    setInterval(createBackgroundHeart, 900);
}


/* =================================
   8. SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

        }

    });

}, {
    threshold: 0.1
});

revealElements.forEach(function(element) {
    observer.observe(element);
});


/* =================================
   9. BACK TO TOP BUTTON
================================= */

const backToTop = document.getElementById("backToTop");

if (backToTop) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 300) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =================================
   10. CUSTOM HEART CURSOR
================================= */

const heartCursor = document.getElementById("heartCursor");

if (heartCursor) {

    document.addEventListener("mousemove", function(event) {

        heartCursor.style.left = event.clientX + "px";
        heartCursor.style.top = event.clientY + "px";

        heartCursor.style.scale = "1.15";

    });


    /* =================================
       11. SPARKLING CURSOR TRAIL
    ================================= */

    let lastSparkleTime = 0;

    document.addEventListener("mousemove", function(event) {

        const currentTime = Date.now();

        if (currentTime - lastSparkleTime < 80) {
            return;
        }

        lastSparkleTime = currentTime;

        const sparkle = document.createElement("span");

        sparkle.classList.add("cursor-sparkle");

        const sparkleSymbols = ["✦", "✧", "♡", "⋆"];

        sparkle.innerHTML =
            sparkleSymbols[
                Math.floor(Math.random() * sparkleSymbols.length)
            ];

        const sparkleColors = [
            "#ff69b4",
            "#ffffff",
            "#ff1493",
            "#ffc0cb"
        ];

        sparkle.style.color =
            sparkleColors[
                Math.floor(Math.random() * sparkleColors.length)
            ];

        sparkle.style.left = event.clientX + "px";
        sparkle.style.top = event.clientY + "px";

        document.body.appendChild(sparkle);

        setTimeout(function() {
            sparkle.remove();
        }, 700);

    });


    /* =================================
       12. HEART CURSOR CLICK EFFECT
    ================================= */

    document.addEventListener("click", function() {

        heartCursor.style.scale = "1.8";

        setTimeout(function() {
            heartCursor.style.scale = "1.15";
        }, 250);

    });

}
// 3D Interactive Project Cards

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {

    card.addEventListener("mousemove", function(event) {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 10;
        const rotateX = ((centerY - y) / centerY) * 10;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

    });

    card.addEventListener("mouseleave", function() {

        card.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";

    });

});