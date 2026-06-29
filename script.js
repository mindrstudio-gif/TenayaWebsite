/* ===========================================================
   FOR MY FAVORITE GIRL — SCRIPT.JS
   Beginner-friendly, commented section by section.
=========================================================== */

/* -----------------------------------------------------------
   1. GRAB ALL THE ELEMENTS WE'LL NEED
----------------------------------------------------------- */
const openLoveNotesBtn = document.getElementById("openLoveNotes");
const reasonsSection = document.getElementById("reasons");

const reasonBtn = document.getElementById("reasonBtn");
const reasonCard = document.getElementById("reasonCard");
const reasonText = document.getElementById("reasonText");
const reasonCounter = document.getElementById("reasonCounter");

const loveMeterFill = document.getElementById("loveMeterFill");
const loveMeterTrack = document.getElementById("loveMeterTrack");
const loveMeterLabel = document.getElementById("loveMeterLabel");

const secretBox = document.getElementById("secretBox");

const kissBtn = document.getElementById("kissBtn");
const replayBtn = document.getElementById("replayBtn");

const sendLoveBtn = document.getElementById("sendLoveBtn");
const loveSentMsg = document.getElementById("loveSentMsg");

const bgDecor = document.getElementById("bgDecor");
const cursorSparkleLayer = document.getElementById("cursorSparkleLayer");
const burstLayer = document.getElementById("burstLayer");

/* -----------------------------------------------------------
   2. THE LOVE REASONS ARRAY (30+ reasons)
   Feel free to edit/add your own personal ones any time —
   this is just one big list of strings.
----------------------------------------------------------- */
const loveReasons = [
  "I love the way you make my life feel softer.",
  "I love your heart and how much you care.",
  "I love how being around you feels like peace.",
  "I love your smile because it can change my whole mood.",
  "I love that you believe in me.",
  "I love the way we can dream about our future together.",
  "I love how you make ordinary moments feel special.",
  "I love your laugh.",
  "I love that you feel like home.",
  "I love you because life feels better with you in it.",
  "I love how you remember the little things I tell you.",
  "I love the way your eyes light up when you talk about things you love.",
  "I love how patient you are with me, even when I don't deserve it.",
  "I love that you make me want to be a better person.",
  "I love the way you say my name.",
  "I love how safe I feel when I'm next to you.",
  "I love that you celebrate my wins like they're your own.",
  "I love how you turn bad days into something we laugh about later.",
  "I love the way you hum when you think no one's listening.",
  "I love that you're my favorite person to do absolutely nothing with.",
  "I love how you fight for the people you love.",
  "I love the way you make a house feel like a home.",
  "I love that you never let me feel alone in hard moments.",
  "I love how excited you get over the smallest things.",
  "I love the way you understand me without needing an explanation.",
  "I love that being your person is the easiest decision I've ever made.",
  "I love how your hugs feel like they were made just for me.",
  "I love the way you encourage my craziest dreams.",
  "I love that you're soft-hearted in a world that asks people not to be.",
  "I love how our future feels like the best part of my life I haven't lived yet.",
  "I love that loving you feels less like falling and more like coming home.",
  "I love how you make me laugh until my stomach hurts.",
  "I love that you're the last person I want to talk to before I fall asleep.",
  "I love how steady you make me feel, even on chaotic days.",
];

/* Keep track of which reason we last showed so we never repeat back-to-back */
let lastReasonIndex = -1;
let reasonClickCount = 0;
let secretRevealed = false;
const CLICKS_TO_FULL_METER = 15; // meter reaches "Overflowing" after this many clicks
const CLICKS_TO_SECRET = 10;     // secret message unlocks after this many clicks

/* -----------------------------------------------------------
   3. SMOOTH SCROLL: "Open Your Love Notes" button
----------------------------------------------------------- */
openLoveNotesBtn.addEventListener("click", () => {
  reasonsSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

/* -----------------------------------------------------------
   4. TYPEWRITER EFFECT FOR THE REASON TEXT
   Clears the current text, then types the new one out letter
   by letter for a soft, romantic reveal.
----------------------------------------------------------- */
let typingTimeout = null;

function typewriterEffect(targetEl, message, speed = 28) {
  // Stop any previous typewriter animation before starting a new one
  if (typingTimeout) {
    clearTimeout(typingTimeout);
  }

  targetEl.classList.add("typing");
  targetEl.textContent = "";

  let i = 0;

  function typeNextChar() {
    if (i < message.length) {
      targetEl.textContent += message.charAt(i);
      i++;
      typingTimeout = setTimeout(typeNextChar, speed);
    } else {
      typingTimeout = setTimeout(() => {
        targetEl.classList.remove("typing");
        typingTimeout = null;
      }, 600);
    }
  }

  typeNextChar();
}

/* -----------------------------------------------------------
   5. PICK A RANDOM REASON THAT ISN'T THE SAME AS LAST TIME
----------------------------------------------------------- */
function getRandomReason() {
  let index;
  do {
    index = Math.floor(Math.random() * loveReasons.length);
  } while (index === lastReasonIndex && loveReasons.length > 1);

  lastReasonIndex = index;
  return loveReasons[index];
}

/* -----------------------------------------------------------
   6. UPDATE THE LOVE METER
----------------------------------------------------------- */
function updateLoveMeter() {
  const percent = Math.min((reasonClickCount / CLICKS_TO_FULL_METER) * 100, 100);
  loveMeterFill.style.width = percent + "%";
  loveMeterTrack.setAttribute("aria-valuenow", Math.round(percent));

  if (percent >= 100) {
    loveMeterLabel.textContent = "Overflowing 💖";
    loveMeterFill.classList.add("full");
  } else {
    loveMeterLabel.textContent = "Love Meter";
    loveMeterFill.classList.remove("full");
  }
}

/* -----------------------------------------------------------
   7. REVEAL THE SECRET MESSAGE BOX (after 10 clicks)
----------------------------------------------------------- */
function maybeRevealSecret() {
  if (!secretRevealed && reasonClickCount >= CLICKS_TO_SECRET) {
    secretRevealed = true;
    secretBox.classList.add("visible");
    secretBox.setAttribute("aria-hidden", "false");
  }
}

/* -----------------------------------------------------------
   8. FLOATING HEART BURST (used on every "Give Me a Reason" click
   and on the final "Send Love" button)
----------------------------------------------------------- */
const heartEmojis = ["💖", "💗", "💕", "💓", "💞", "❤️"];

function spawnHeartBurst(count = 10) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

    // Random horizontal start position across the screen width
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight * (0.55 + Math.random() * 0.35);

    heart.style.left = startX + "px";
    heart.style.top = startY + "px";
    heart.style.setProperty("--bx", (Math.random() * 140 - 70) + "px");
    heart.style.setProperty("--br", (Math.random() * 50 - 25) + "deg");
    heart.style.fontSize = (1 + Math.random() * 1.2) + "rem";

    burstLayer.appendChild(heart);

    // Clean up after the animation finishes so the DOM doesn't pile up
    setTimeout(() => heart.remove(), 1500);
  }
}

/* -----------------------------------------------------------
   9. "GIVE ME A REASON" BUTTON — the main interaction
----------------------------------------------------------- */
reasonBtn.addEventListener("click", () => {
  reasonClickCount++;

  // Show a new reason with a typewriter effect
  const reason = getRandomReason();
  typewriterEffect(reasonText, reason);

  // Update the "Reason #X of forever" counter
  reasonCounter.textContent = `Reason #${reasonClickCount} of forever`;

  // Soft pulse animation on the card
  reasonCard.classList.remove("pulse");
  // Restart animation by forcing a reflow before re-adding the class
  void reasonCard.offsetWidth;
  reasonCard.classList.add("pulse");

  // Floating hearts rising up from near the button
  spawnHeartBurst(8);

  // Update love meter + check secret unlock
  updateLoveMeter();
  maybeRevealSecret();
});

/* -----------------------------------------------------------
   10. SEND A KISS BUTTON — floats a kiss emoji upward
----------------------------------------------------------- */
kissBtn.addEventListener("click", (e) => {
  const kiss = document.createElement("span");
  kiss.className = "kiss-emoji";
  kiss.textContent = "💋";

  const rect = kissBtn.getBoundingClientRect();
  kiss.style.left = (rect.left + rect.width / 2 - 12) + "px";
  kiss.style.top = (rect.top) + "px";

  burstLayer.appendChild(kiss);
  setTimeout(() => kiss.remove(), 1900);
});

/* -----------------------------------------------------------
   11. REPLAY INTRO BUTTON — scrolls back to hero + replays
   the hero entrance animation
----------------------------------------------------------- */
replayBtn.addEventListener("click", () => {
  document.getElementById("hero").scrollIntoView({ behavior: "smooth", block: "start" });

  const heroInner = document.querySelector(".hero-inner");
  heroInner.style.animation = "none";
  void heroInner.offsetWidth; // force reflow to restart animation
  heroInner.style.animation = "heroIn 1.1s ease-out";
});

/* -----------------------------------------------------------
   12. FINAL SECTION — "Send Love" button
----------------------------------------------------------- */
sendLoveBtn.addEventListener("click", () => {
  spawnHeartBurst(16);
  loveSentMsg.textContent = "Love sent. 💌";
  loveSentMsg.classList.add("show");
});

/* -----------------------------------------------------------
   13. BACKGROUND FLOATING HEARTS + SPARKLES
   Spawns a gentle heart or sparkle every couple of seconds,
   each one drifting up and fading out, then removing itself.
----------------------------------------------------------- */
const bgHeartEmojis = ["💗", "💕", "💖"];

function spawnBackgroundHeart() {
  const heart = document.createElement("span");
  heart.className = "bg-heart";
  heart.textContent = bgHeartEmojis[Math.floor(Math.random() * bgHeartEmojis.length)];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
  heart.style.animationDuration = (8 + Math.random() * 6) + "s";
  heart.style.fontSize = (1 + Math.random() * 1.4) + "rem";

  bgDecor.appendChild(heart);
  setTimeout(() => heart.remove(), 15000);
}

function spawnBackgroundSparkle() {
  const sparkle = document.createElement("span");
  sparkle.className = "bg-sparkle";
  sparkle.textContent = "✨";

  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.top = Math.random() * 100 + "%";
  sparkle.style.animationDuration = (5 + Math.random() * 4) + "s";

  bgDecor.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 9000);
}

// Spawn a new background heart roughly every 1.4s, sparkle every 2.2s
setInterval(spawnBackgroundHeart, 1400);
setInterval(spawnBackgroundSparkle, 2200);

// Seed a handful immediately so the page doesn't feel empty on load
for (let i = 0; i < 6; i++) {
  setTimeout(spawnBackgroundHeart, i * 250);
}

/* -----------------------------------------------------------
   14. SPARKLE CURSOR EFFECT (desktop only — pointer:fine)
   Leaves a tiny trail of soft gold sparkles as the mouse moves.
   Throttled so it doesn't spawn hundreds of elements per second.
----------------------------------------------------------- */
const supportsHoverCursor = window.matchMedia("(pointer: fine)").matches;
let lastSparkleTime = 0;

if (supportsHoverCursor) {
  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastSparkleTime < 60) return; // throttle to ~16 sparkles/sec max
    lastSparkleTime = now;

    const sparkle = document.createElement("span");
    sparkle.className = "cursor-sparkle";
    sparkle.style.left = e.clientX + "px";
    sparkle.style.top = e.clientY + "px";

    cursorSparkleLayer.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 700);
  });
}

/* -----------------------------------------------------------
   15. INITIAL STATE ON LOAD
----------------------------------------------------------- */
updateLoveMeter();
