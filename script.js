const linkColor = document.querySelector("#lightStyle");
const buttonColor = document.querySelector("#colorTheme");

const linkMode = document.querySelector("#defaultStyle");
const buttonMode = document.querySelector("#readingTheme");

buttonColor.addEventListener("click", () => {
  const isDark = linkColor.getAttribute("href") === "dark.css";

  if (isDark) {
    linkColor.setAttribute("href", "light.css");
    buttonColor.textContent = "Dark Mode";
  } else {
    linkColor.setAttribute("href", "dark.css");
    buttonColor.textContent = "Light Mode";
  }
});

buttonMode.addEventListener("click", () => {
  const isOn = linkMode.getAttribute("href") === "reading.css";

  if (isOn) {
    linkMode.setAttribute("href", "type.css");
    buttonMode.textContent = "Reading Mode";
  } else {
    linkMode.setAttribute("href", "reading.css");
    buttonMode.textContent = "Default Mode";
  }
});
