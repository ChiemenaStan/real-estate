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

  console.log(form);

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

const properties = [
  {
    id: 1,

    title: "Modern Luxury Villa",

    location: "Lagos, Nigeria",

    price: "$850,000,000",

    bedrooms: 4,

    bathrooms: 3,

    size: "3500 sqft",

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0t4L3hd-3uBdqZBH52J6I0_hQsvPrCbOIwshMoGaB-w&s=10",

    description:
      "A beautiful luxury villa with modern design, swimming pool and smart home technology.",
  },

  {
    id: 3,

    title: "Executive Apartment",

    location: "Abuja",

    price: "$450,000,000",

    bedrooms: 5,

    bathrooms: 4,

    size: "5000 sqft",

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4w4jbOQaiMOjiqHyvwv4vLDMs4otFtQ5egRB7uQsaxA&s=10",

    description: "A premium beachfront mansion with amazing ocean views.",
  },

  {
    id: 2,

    title: "Beachfront Mansion",

    location: "Victoria Island",

    price: "$600,000,000",

    bedrooms: 3,

    bathrooms: 2,

    size: "2500 sqft",

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4w4jbOQaiMOjiqHyvwv4vLDMs4otFtQ5egRB7uQsaxA&s=10",

    description: "Modern apartment located in the heart of the city.",
  },

  {
    id: 4,

    title: "Smart Home Residence",

    location: "Portharcourt",

    price: "$290,000,000",

    bedrooms: 3,

    bathrooms: 2,

    size: "2500 sqft",

    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGr8hajj-4BV6Mz2pMH39wxcG3ymEuknxuVr0nYb1mZw&s=10",

    description: "Modern apartment located in the heart of the city.",
  },
];

const urlParams = new URLSearchParams(window.location.search);

const propertyId = Number(urlParams.get("id"));

const selectedProperty = properties.find(
  (property) => property.id === propertyId,
);

const searchBtn = document.getElementById("search-btn");

const propertyCards = document.querySelectorAll(".property-card");

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    const locationValue = document
      .getElementById("location-filter")
      .value.toLowerCase();

    const typeValue = document
      .getElementById("type-filter")
      .value.toLowerCase();

    const bedroomValue = document.getElementById("bedroom-filter").value;

    propertyCards.forEach((card) => {
      const cardLocation = card.dataset.location;

      const cardType = card.dataset.type;

      const cardBedrooms = card.dataset.bedrooms;

      const matchesLocation =
        locationValue === "" || cardLocation.includes(locationValue);

      const matchesType = typeValue === "" || typeValue === cardType;

      const matchesBedrooms =
        bedroomValue === "" || bedroomValue === cardBedrooms;

      if (matchesLocation && matchesType && matchesBedrooms) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
}

const galleryImages = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSw2We7XUMHHnWDYCLn06OOr57Rf5Kab51MjxFQS50hSg&s=10",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIs1RHnrDtwUzvy5cPz60RRK2Pkwe8atYb73Rn7Wlcfg&s=10",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5JL4li-qpN7-W3uRtgkw2DcCMq72SDkEm607YA9IfSg&s=10",

  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz9WQUPI3dpu1WH5St-Di2JO7bILeDGQUjYGqzDtQcYw&s=10",
];

let currentImageIndex = 0;

const galleryImage = document.getElementById("gallery-image");

const nextBtn = document.getElementById("next-btn");

const prevBtn = document.getElementById("prev-btn");

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    currentImageIndex++;

    if (currentImageIndex >= galleryImages.length) {
      currentImageIndex = 0;
    }

    galleryImage.src = galleryImages[currentImageIndex];
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    currentImageIndex--;

    if (currentImageIndex < 0) {
      currentImageIndex = galleryImages.length - 1;
    }

    galleryImage.src = galleryImages[currentImageIndex];
  });
}
