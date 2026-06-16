const heartIcon = document.querySelectorAll(".heart-icon");

heartIcon.forEach((icon) => {
  icon.addEventListener("click", () => {
    icon.classList.toggle("active");

    if (icon.classList.contains("active")) {
      icon.classList.add("fa-solid");
      icon.classList.remove("fa-regular");
    } else {
      icon.classList.add("fa-regular");
      icon.classList.remove("fa-solid");
    }
  });
});

const form = document.getElementById("contact-form");

const formMessage = document.getElementById("form-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const phone = document.getElementById("phone").value.trim();

  const property = document.getElementById("property").value.trim();

  const message = document.getElementById("message").value.trim();

  if (
    name === "" ||
    email === "" ||
    phone === "" ||
    property === "" ||
    message === ""
  ) {
    formMessage.style.color = "red";

    formMessage.textContent = "Please fill in all fields.";

    return;
  }

  setInterval(() => {
    formMessage.style.color = "lightgreen";
    formMessage.textContent = "Inquiry sent successfully!";
  }, 2000);

  form.reset();
});

const newsletterForm = document.querySelector(".newsletter-form");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Thanks for subscribing!");

  newsletterForm.reset();
});

const menuToggle = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
