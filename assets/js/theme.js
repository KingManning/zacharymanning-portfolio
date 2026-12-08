const systemPreference = window.matchMedia("(prefers-color-scheme: dark)");

function readSavedTheme() {
    try {
        const savedTheme = localStorage.getItem("theme");
        return savedTheme === "light" || savedTheme === "dark" ? savedTheme : null;
    } catch {
        // Storage may be unavailable; the theme still works for this page visit.
        return null;
    }
}

let selectedTheme = readSavedTheme();

function getTheme() {
    return selectedTheme || (systemPreference.matches ? "dark" : "light");
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

function setTheme(theme) {
    selectedTheme = theme;
    applyTheme(theme);
    try {
        localStorage.setItem("theme", theme);
    } catch {
        // Keep the in-memory selection even when it cannot be persisted.
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.dataset.theme;

    setTheme(currentTheme === "dark" ? "light" : "dark");
}

systemPreference.addEventListener("change", () => {
    if (!selectedTheme) {
        applyTheme(getTheme());
    }
});

applyTheme(getTheme());
