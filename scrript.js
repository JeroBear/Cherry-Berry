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
    letter3: `
    Babe I will try to make you have the best year ever.
    I will be on my best behaviour and improve on those little things
    that make you annoyed. This is why I have them written now on the notes app.
    
    Moreover they are separated on short term and long term. 
    All this is to make my New Year's resolution come true
    which is to make you feel that you should spend this life together
    with me.

    I am also really sorry for making you be quite annoyed on me recently.
    I will keep striving to be the ideal boyfriend to you and make
    sure you are always happy with me and feel that you can depend and
    lean on me as your boyfriend.
    
    I wish to become your source of happiness booboo and also want to
    tell you that you are my everything and love you lots
    MWAH!!!
    `,
    letter4: `
    Hi baby, I hope this special day Jan 10 is wonderful for you.
    I will do my best to make sure that is the case. This is in 
    addition to the fact thay I will try to give you a lifetime full of happiness.

    Also this is the first month of a new year we will spend together. 
    This is our first change of a year, yay!!! so happy.

    I want to tell you that it was really nice to spend new year's eve
    in Vancouver with your family and see the city you grew up in.
    Btw... when can I see your graduation dress??? and also you 
    didn't let me see you wear your HS uniform... so sad.

    However snowboarding with you was lots of fun and I could 
    repeat it every year.

    Babe... let's be happy and stay next to each other since I know as 
    a fact that you Cherry Berry are my soulmate.

    Love you lots
      -JeroBear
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
