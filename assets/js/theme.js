const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");

function getTheme() {
    const savedTheme = localStorage.getItem("theme");

    return savedTheme || (systemPreference.matches ? "dark" : "light");
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

function setTheme(theme) {
    localStorage.setItem("theme", theme);
    applyTheme(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme;

    setTheme(currentTheme === "dark" ? "light" : "dark");
}

systemPreference.addEventListener("change", () => {
    if (!localStorage.getItem("theme")) {
        applyTheme(getTheme());
    }
});

applyTheme(getTheme());
