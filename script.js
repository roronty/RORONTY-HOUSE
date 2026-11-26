const characters = [
  {
    id: "mira",
    name: "シタワヒメ",
    images: [
      "images/001.png",
      "images/002.png",
      "images/003.png",
    ],
    description:
      "A quiet cartographer who maps forgotten coastlines.\nCalm, observant, and wryly humorous. Prefers lantern light and long walks after rain.",
    prompt:
      "girl, short pigtails, hair rings, braided hair rings, bangs, low eyebrows, light brown hair, pink eyes, pink blush, 1.5::single large donut top of head::, pink chocolate donut, sprinkles donut, soft pink hair ribbon",
    outfit: 
     "long brown shearling coat, white fur lining, white fur collar, white fur cuffs, oversized coat, brown turtleneck sweater, white corduroy wide-leg pants, beige ankle boots, black socks",
  },
  {
    id: "orin",
    name: "Orin Ash",
    images: [
      "https://picsum.photos/seed/orin-ash/480/640",
      "https://picsum.photos/seed/orin-ash-2/480/640",
    ],
    description:
      "An itinerant clockworker who repairs broken timepieces in roadside inns.\nPractical, warm, a little stubborn. Speaks in short sentences and always carries spare gears.",
    prompt:
      "portrait of Orin Ash, young man with short dark hair, soot-smudged apron, brass tools, warm workshop glow, earthy browns and amber highlights",
  },
];

const grid = document.getElementById("card-grid");
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modal-image");
const imagePrev = document.getElementById("image-prev");
const imageNext = document.getElementById("image-next");
let activeImages = [];
let activeImageIndex = 0;
const modalName = document.getElementById("modal-name");
const modalDescription = document.getElementById("modal-description");
const modalOutfit = document.getElementById("modal-outfit");
const outfitSection = document.getElementById("outfit-section");
const modalPrompt = document.getElementById("modal-prompt");
const copyPromptBtn = document.getElementById("copy-prompt");
const copyOutfitBtn = document.getElementById("copy-outfit");

function renderCards() {
  grid.innerHTML = characters
    .map(
      (character) => `
      <button class="card" type="button" data-id="${character.id}" aria-label="Open ${character.name}">
        <img class="card-image" src="${characterImages(character)[0] || ""}" alt="${character.name}" loading="lazy" />
        <p class="card-name">${character.name}</p>
      </button>
    `
    )
    .join("");
}

function characterImages(character) {
  return (character.images || []).slice(0, 3);
}

function showImage(index) {
  const count = activeImages.length;
  if (!count) return;

  activeImageIndex = (index + count) % count;
  modalImage.src = activeImages[activeImageIndex];
  modalImage.alt = `${modalName.textContent}, image ${activeImageIndex + 1} of ${count}`;
}

function openModal(character) {
  activeImages = characterImages(character);
  activeImageIndex = 0;
  const canNavigate = activeImages.length > 1;
  imagePrev.hidden = !canNavigate;
  imageNext.hidden = !canNavigate;
  modalName.textContent = character.name;
  showImage(0);
  modalDescription.textContent = character.description;
  const outfit = character.outfit || "";
  modalOutfit.textContent = outfit;
  outfitSection.hidden = !outfit;
  modalPrompt.textContent = character.prompt;
  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  modalImage.src = "";
  activeImages = [];
  activeImageIndex = 0;
}

async function copyText(element) {
  const text = element.textContent || "";
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(element);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.execCommand("copy");
    selection.removeAllRanges();
  }
}

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".card");
  if (!card) return;

  const character = characters.find((item) => item.id === card.dataset.id);
  if (character) openModal(character);
});

modal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close]")) closeModal();
});

copyPromptBtn.addEventListener("click", () => copyText(modalPrompt));
copyOutfitBtn.addEventListener("click", () => copyText(modalOutfit));
imagePrev.addEventListener("click", () => showImage(activeImageIndex - 1));
imageNext.addEventListener("click", () => showImage(activeImageIndex + 1));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeModal();
});

renderCards();
