document.addEventListener("DOMContentLoaded", () => {
  console.log("JS loaded ✅");

  /* Letters */
  const letters = {
    letter1: `
My love,

I remember writing this letter and thinking about your smile.
Even now, it makes my heart feel warm.

Always yours,
J
    `,

    letter2: `
My heart,

Being with you feels like home.
Every day with you is something I never take for granted.

Love,
J
    `,

    letter3: `
My everything,

Some letters are written with ink,
others with love — this one is both.

Forever,
J
    `
  };

  const modal = document.getElementById("modal");
  const letterText = document.getElementById("letter-text");

  function openLetter(id) {
    letterText.textContent = letters[id];
    modal.style.display = "block";
  }

  function closeLetter() {
    modal.style.display = "none";
  }

  /* Attach click handlers */
  document.querySelectorAll(".event").forEach(event => {
    event.addEventListener("click", () => {
      const letterId = event.dataset.letter;
      console.log("Clicked:", letterId);
      openLetter(letterId);
    });
  });

  /* Close modal on X */
  document.querySelector(".close").addEventListener("click", closeLetter);

  /* Floating petals */
  const container = document.querySelector(".floating-container");

  function createPetal() {
    const petal = document.createElement("div");
    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = 8 + Math.random() * 6 + "s";
    petal.style.opacity = Math.random() * 0.5 + 0.5;

    container.appendChild(petal);

    setTimeout(() => petal.remove(), 14000);
  }

  setInterval(createPetal, 500);
});
