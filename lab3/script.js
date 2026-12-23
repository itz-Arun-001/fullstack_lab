// 1. Tabs: show one section at a time
const tabs = document.getElementById("tabs");
const sections = document.querySelectorAll("main section");
const labels = ["Journey", "Drive", "Beyond", "Inspiration", "Quote"];

function show(index) {
    sections.forEach((section, i) => {
        section.hidden = i !== index;
        section.classList.toggle("pop", i === index);
        tabs.children[i].setAttribute("aria-pressed", i === index);
    });
}

labels.forEach((label, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => show(i));
    tabs.appendChild(button);
});
show(0);

// 2. The ID card tilts towards the mouse
const card = document.getElementById("card");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

card.addEventListener("pointermove", (e) => {
    if (calm || e.pointerType !== "mouse") return;
    const box = card.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
});
card.addEventListener("pointerleave", () => card.style.transform = "");

// 3. Dark mode
const theme = document.getElementById("theme");
theme.addEventListener("click", () => {
    const dark = document.body.classList.toggle("dark");
    theme.textContent = dark ? "Light mode" : "Dark mode";
});

// 4. Next / Back buttons and arrow keys
let current = 0;
const last = sections.length - 1;
[...tabs.children].forEach((tab, i) => tab.addEventListener("click", () => current = i));

function move(step) {
    current = (current + step + sections.length) % sections.length;
    show(current);
}
document.getElementById("next").addEventListener("click", () => move(1));
document.getElementById("prev").addEventListener("click", () => move(-1));
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
});

// 5. Typing greeting
const greeting = document.querySelector(".card h2");
const words = greeting.textContent;
if (!calm) {
    greeting.style.minHeight = greeting.offsetHeight + "px";
    let n = 0;
    greeting.textContent = "";
    const timer = setInterval(() => {
        greeting.textContent = words.slice(0, ++n);
        if (n === words.length) clearInterval(timer);
    }, 80);
}
