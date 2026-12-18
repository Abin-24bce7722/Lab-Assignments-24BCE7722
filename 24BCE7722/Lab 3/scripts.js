const header = document.getElementById("header");
const title = document.getElementById("title");
const excerpt = document.getElementById("excerpt");
const profileImg = document.getElementById("profile-img");
const name = document.getElementById("name");
const date = document.getElementById("date");

setTimeout(() => {
  header.innerHTML =
    '<img src="Images/laptop.jpg" alt="Laptop on a desk">';

  title.textContent = "Learning Web Technologies";

  excerpt.textContent =
    "HTML, CSS, and JavaScript help create interactive web pages.";

  profileImg.innerHTML =
    '<img src="Images/profile.jpg" alt="Profile">';

  name.textContent = "My Name is Abin";
  date.textContent = "December 18, 2026";

  document.querySelectorAll(".animated-bg").forEach((element) => {
    element.classList.remove("animated-bg");
  });

  document.querySelectorAll(".animated-bg-text").forEach((element) => {
    element.classList.remove("animated-bg-text");
  });
}, 2500);
