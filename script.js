// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {

  menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("hidden");

    // 🔥 FIX: prevent scroll lock bug
    if (mobileMenu.classList.contains("hidden")) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }

  });

}


// ================= ACTIVE NAVBAR =================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    navLinks.forEach(nav => {
      nav.classList.remove("text-cyan-400");
    });

    link.classList.add("text-cyan-400");

    // 🔥 FIX: mobile menu auto close + restore scroll
    if (mobileMenu) {
      mobileMenu.classList.add("hidden");
      document.body.style.overflow = "auto";
    }

  });

});


// ================= PROJECT CARD HOVER EFFECT =================

// 🔥 FIX: Tailwind doesn't detect hover JS well if no "group" class exists
const projectCards = document.querySelectorAll(".group");

projectCards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.classList.add(
      "shadow-2xl",
      "shadow-cyan-400/30",
      "scale-105"
    );

  });

  card.addEventListener("mouseleave", () => {

    card.classList.remove(
      "shadow-2xl",
      "shadow-cyan-400/30",
      "scale-105"
    );

  });

});