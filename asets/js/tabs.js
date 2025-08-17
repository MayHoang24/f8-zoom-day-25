const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

function activateTab(tabNumber) {
    tabs.forEach((tab) => tab.classList.remove("active"));
    contents.forEach((content) => content.classList.remove("active"));

    const targetTab = document.querySelector(`.tab[data-tab="${tabNumber}"]`);
    const targetContent = document.getElementById(`tab${tabNumber}`);

    if (targetTab && targetContent) {
        targetTab.classList.add("active");
        targetContent.classList.add("active");
    }
}

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        const tabNumber = tab.getAttribute("data-tab");
        activateTab(tabNumber);
    });
});

document.addEventListener("keydown", (e) => {
    const tabNumber = parseInt(e.key);
    if (tabNumber >= 1 && tabNumber <= tabs.length) {
        activateTab(tabNumber);
    }
});
