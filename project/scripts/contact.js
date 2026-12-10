document.getElementById("currentyear").textContent = new Date().getFullYear();

document.getElementById("lastModified").textContent = document.lastModified;

// Rabbit Objects and Array

const rabbits = [
  {
    name: "New Zealand",
    weight: "4-5 kg",
    image: "images/new-zealand.webp",
  },
  {
    name: "Californian",
    weight: "3-4 kg",
    image: "images/californian.webp",
  },
  {
    name: "Flemish Giant",
    weight: "6-8 kg",
    image: "images/flemish-giant.webp",
  },
];

// Function 1

function displayRabbits() {
  const container = document.querySelector("#rabbitCards");

  rabbits.forEach((rabbit) => {
    const card = document.createElement("section");
    card.classList.add("rabbit-card");

    card.innerHTML = `
            <h3>${rabbit.name}</h3>
            <img src="${rabbit.image}"
                 alt="${rabbit.name}"
                 loading="lazy">
            <p>Weight: ${rabbit.weight}</p>
        `;

    container.appendChild(card);
  });
}

// Function 2

function updateVisits() {
  let visits = Number(localStorage.getItem("visits")) || 0;

  visits++;

  localStorage.setItem("visits", visits);

  const message = document.querySelector("#visitMessage");

  if (visits === 1) {
    message.textContent = "Welcome! This is your first visit.";
  } else {
    message.textContent = `You have visited this page ${visits} times.`;
  }
}

displayRabbits();
updateVisits();

const form = document.querySelector("#contactForm");
const message = document.querySelector("#visitMessage");
const formMessage = document.querySelector("#formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#name").value;
  formMessage.textContent = `Thank you ${name}! Your message has been submitted successfully.`;

  form.reset();
});
