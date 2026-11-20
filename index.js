const greeting = document.querySelector("#greeting");
const button = document.querySelector("#greeting-button");

button.addEventListener("click", () => {
	greeting.textContent = "Hello again!";
});
