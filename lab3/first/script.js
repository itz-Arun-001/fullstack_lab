// 1. Dark mode button
const root = document.documentElement;
const themeButton = document.getElementById("theme");

function setDark(on) {
    root.classList.toggle("dark", on);
    themeButton.textContent = on ? "Light mode" : "Dark mode";
}
themeButton.hidden = false;
setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
themeButton.addEventListener("click", () => setDark(!root.classList.contains("dark")));

// 2. Click a heading to open or close its section (the quote stays visible)
document.querySelectorAll("section:not(.quote)").forEach((section, i) => {
    const heading = section.querySelector("h3");
    const text = section.querySelector("p");
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = heading.textContent;
    heading.replaceChildren(button);

    function setOpen(open) {
        text.hidden = !open;
        button.setAttribute("aria-expanded", open);
    }
    setOpen(i === 0); // first section starts open
    button.addEventListener("click", () => setOpen(text.hidden));
});
