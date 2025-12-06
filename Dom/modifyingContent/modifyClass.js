const card = document.getElementById("box");
card.className = "blue";

const value = card.classList.contains("blue");
console.log(value);

box.classList.add("active");
box.classList.remove("hidden");
box.classList.toggle("dark-mode");
box.classList.replace("blue", "green");