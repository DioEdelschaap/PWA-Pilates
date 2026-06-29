const exercises = [
  {
    title: "The Hundred",
    subtitle: "Buikspieren en uithoudingsvermogen",
    image: "assets/exercises/hundred.png",
    imageAlt: "Foto van The Hundred Pilates oefening op een mat",
    steps: [
      "Ga op je rug liggen en til hoofd, nek en schouders licht op.",
      "Breng je benen naar tafelblad of strek ze schuin omhoog.",
      "Pomp je armen klein op en neer terwijl je rustig ademt.",
      "Adem 5 tellen in en 5 tellen uit. Herhaal 10 keer."
    ],
    tip: "Houd je onderrug licht tegen de mat."
  },
  {
    title: "Roll Up",
    subtitle: "Rompstabiliteit",
    image: "assets/exercises/roll-up.png",
    imageAlt: "Foto van de Roll Up Pilates oefening op een mat",
    steps: [
      "Ga op je rug liggen met je armen gestrekt boven je hoofd.",
      "Adem in en breng je armen omhoog.",
      "Adem uit en rol wervel voor wervel op tot zitpositie.",
      "Rol langzaam terug naar beneden. Herhaal 6-8 keer."
    ],
    tip: "Gebruik je buikspieren, niet je nek of momentum."
  },
  {
    title: "Single Leg Stretch",
    subtitle: "Core en coordinatie",
    image: "assets/exercises/single-leg-stretch.png",
    imageAlt: "Foto van Single Leg Stretch op een mat",
    steps: [
      "Trek een knie naar je borst en strek het andere been boven de mat.",
      "Wissel van been in een rustige, vloeiende beweging.",
      "Houd je onderrug stabiel tegen de mat.",
      "Herhaal 8-10 keer per been."
    ],
    tip: "Houd je buikspieren actief en je adem rustig."
  },
  {
    title: "Bird Dog",
    subtitle: "Rug, bilspieren en balans",
    image: "assets/exercises/bird-dog.png",
    imageAlt: "Foto van Bird Dog oefening op een mat",
    steps: [
      "Begin op handen en knien, handen onder schouders en knien onder heupen.",
      "Strek je rechterarm en linkerbeen uit.",
      "Houd je core aangespannen en je heupen stabiel.",
      "Houd 2-3 seconden vast en wissel van kant. Herhaal 8-10 keer."
    ],
    tip: "Kijk naar de mat en houd je nek in lijn met je rug."
  },
  {
    title: "Glute Bridge",
    subtitle: "Bilspieren en onderrug",
    image: "assets/exercises/glute-bridge.png",
    imageAlt: "Foto van Glute Bridge oefening op een mat",
    steps: [
      "Ga op je rug liggen met gebogen knien en voeten op heupbreedte.",
      "Til je heupen op tot je lichaam een rechte lijn vormt.",
      "Knijp je bilspieren aan en houd 2 seconden vast.",
      "Laat langzaam zakken. Herhaal 10-12 keer."
    ],
    tip: "Duw door je hielen en span je bilspieren goed aan."
  },
  {
    title: "Side Leg Raises",
    subtitle: "Heupen en bilspieren",
    image: "assets/exercises/side-leg-raises.png",
    imageAlt: "Foto van Side Leg Raises op een mat",
    steps: [
      "Ga op je zij liggen met je benen gestrekt op elkaar.",
      "Til je bovenste been langzaam omhoog.",
      "Houd 1-2 seconden vast en laat gecontroleerd zakken.",
      "Herhaal 10-15 keer en wissel van kant."
    ],
    tip: "Houd je heupen gestapeld en je core actief."
  },
  {
    title: "The Hundred Variatie",
    subtitle: "Beginnersoptie",
    image: "assets/exercises/hundred-variation.png",
    imageAlt: "Foto van beginnersvariatie van The Hundred op een mat",
    steps: [
      "Doe dezelfde armbeweging als bij The Hundred.",
      "Houd je knien in tafelblad voor extra steun.",
      "Pomp je armen en adem 5 tellen in, 5 tellen uit.",
      "Herhaal 10 keer."
    ],
    tip: "Deze versie is vriendelijker voor de onderrug."
  },
  {
    title: "Spine Twist",
    subtitle: "Romp-mobiliteit",
    image: "assets/exercises/spine-twist.png",
    imageAlt: "Foto van Spine Twist stretch op een mat",
    steps: [
      "Ga op je rug liggen met gebogen knien en voeten op de mat.",
      "Laat je knien langzaam naar een kant zakken terwijl je armen open blijven.",
      "Kijk naar de tegenovergestelde kant.",
      "Kom terug naar het midden en wissel van kant. Herhaal 8-10 keer."
    ],
    tip: "Beweeg rustig en gecontroleerd."
  },
  {
    title: "Boat Pose Basis",
    subtitle: "Buikspieren en balans",
    image: "assets/exercises/boat-pose.png",
    imageAlt: "Foto van Boat Pose basis op een mat",
    steps: [
      "Ga zitten met gebogen knien en voeten op de mat.",
      "Leun iets achterover en til je voeten van de mat.",
      "Strek eventueel je benen uit als dat goed voelt.",
      "Houd je rug recht en je core aangespannen. Houd 10-20 seconden vast."
    ],
    tip: "Blijf ademen en houd je borst open."
  },
  {
    title: "Child's Pose Stretch",
    subtitle: "Ontspanning en stretch",
    image: "assets/exercises/childs-pose.png",
    imageAlt: "Foto van Child's Pose stretch op een mat",
    steps: [
      "Ga op je knien zitten en breng je zitvlak naar je hielen.",
      "Strek je armen naar voren en laat je voorhoofd richting de mat zakken.",
      "Adem rustig in en uit en ontspan je rug.",
      "Houd 30-60 seconden vast."
    ],
    tip: "Fijn om de training mee af te sluiten."
  }
];

const title = document.querySelector("#exercise-title");
const number = document.querySelector("#exercise-number");
const subtitle = document.querySelector("#exercise-subtitle");
const steps = document.querySelector("#exercise-steps");
const tip = document.querySelector("#exercise-tip");
const image = document.querySelector("#exercise-image");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const dots = document.querySelector("#dots");
const view = document.querySelector("#exercise-view");

let current = 0;
let touchStartX = 0;

function renderDots() {
  dots.innerHTML = exercises
    .map((_, index) => `<span class="dot${index === current ? " active" : ""}"></span>`)
    .join("");
}

function render() {
  const exercise = exercises[current];
  title.textContent = exercise.title;
  number.textContent = String(current + 1);
  subtitle.textContent = exercise.subtitle;
  steps.innerHTML = exercise.steps.map((step) => `<li>${step}</li>`).join("");
  tip.textContent = `Tip: ${exercise.tip}`;
  image.innerHTML = `<img class="exercise-photo" src="${exercise.image}" alt="${exercise.imageAlt}" draggable="false">`;
  previous.disabled = current === 0;
  next.disabled = current === exercises.length - 1;
  renderDots();
}

function goTo(index) {
  current = Math.max(0, Math.min(exercises.length - 1, index));
  render();
}

previous.addEventListener("click", () => goTo(current - 1));
next.addEventListener("click", () => goTo(current + 1));

view.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

view.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) < 48) return;
  goTo(current + (distance < 0 ? 1 : -1));
}, { passive: true });

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") goTo(current - 1);
  if (event.key === "ArrowRight") goTo(current + 1);
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js");
  });
}

render();
