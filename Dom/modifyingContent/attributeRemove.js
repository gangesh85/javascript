const element = document.createElement("image");
element.removeAttribute("alt");
const check = element.hasAttribute("alt");
console.log(check); // false

box.classList.add("active");
box.classList.remove("hidden");
box.classList.toggle("dark-mode");
