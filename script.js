
// RAGA SOCIAL MEDIA LINKS
// Replace the empty URLs when your accounts are ready.

const socialLinks = {
  instagram1: "https://www.instagram.com/ragavidpro/",
  instagram2: "https://www.instagram.com/kirithishedits/",

  instagram3: "https://www.instagram.com/kirithish_07/",

  youtube1: "https://www.youtube.com/kirithish_07/",
};


// CONNECT SOCIAL MEDIA CARDS

document.querySelectorAll("[data-social]").forEach((card) => {

  const account = card.dataset.social;
  const url = socialLinks[account];

  if (url && url.trim() !== "") {

    card.href = url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

  } else {

    card.classList.add("disabled");
    card.setAttribute("aria-disabled", "true");

    card.addEventListener("click", (event) => {
      event.preventDefault();
    });

  }

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// 3D MOUSE HOVER EFFECT

const cards = document.querySelectorAll(".social-card");

const isTouchDevice =
  window.matchMedia("(hover: none)").matches;

if (!isTouchDevice) {

  cards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (centerY - y) / 35;
      const rotateY = (x - centerX) / 35;

      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

    });

    card.addEventListener("mouseleave", () => {

      card.style.transform =
        "perspective(800px) rotateX(0) rotateY(0)";

    });

  });

}
