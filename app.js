const colors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange",
    "pink",
    "black",
    "teal",
    "brown"
];

const btn = document.getElementById("btn");

btn.addEventListener("click", () => {

    const randomIndex = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[randomIndex];

    console.log("Current Color:", colors[randomIndex]);
});