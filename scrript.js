document.addEventListener("DOMContentLoaded", () => {
  console.log("JS loaded ✅");

  /* Letters */
  const letters = {
    letter1: `
For Cherry Berry,

I was thinking of somwthing special that I could
give you and that's when I remembered how much
you like letters. Thus I came up with this idea
of creating an archive where you could access all
the future letters I write for you.

With all my love,
JeroBear
    `,
    letter2: `
  Para Mi Amor,

  Over these past few days I have missed you a lot,
  it feels like the most important part of my life is missing
  and that feeling stems from you no being here with me.
  This is why I cannot wait to go see you in Vancouver, I 
  am so excited to finnaly reunite woth you and continue our life
  together. 

  I wish to always be next to you, this sort of distance feels like
  a cruel game. I am also sorry for all this arguments we have had
  during the last couple of days, I hope they fade away and for only
  our passion for each other to be the one that remains.

  I am so excited to go skiing with you and have fun all over
  Vancouver as this is the city where you gre up in so it
  has a special amount of importance in my heart. Also please
  please please show me your pictures from when you were little,
  I want so badly to see little you and how cute you were, same goes
  to your graduation day. There is so many things I am waiting to do 
  once we finally meet there.

  Hoping to see you soon,
  Your Bf
    `,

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

  function openLetter(id) {
  letterText.innerHTML = letters[id];
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeLetter() {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}


  setInterval(createPetal, 500);
});
