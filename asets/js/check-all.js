const checkAll = document.querySelector("#checkAll");
const checkboxes = document.querySelectorAll(".item-checkbox");
const countDisplay = document.querySelector("#count");

function updateCheckAll() {
    const total = checkboxes.length;
    const checkedCount = Array.from(checkboxes).filter(
        (cb) => cb.checked
    ).length;

    if (checkedCount === 0) {
        checkAll.checked = false;
        checkAll.indeterminate = false;
    } else if (checkedCount === total) {
        checkAll.checked = true;
        checkAll.indeterminate = false;
    } else {
        checkAll.checked = false;
        checkAll.indeterminate = true;
    }

    countDisplay.textContent = `Selected: ${checkedCount}`;
}

checkAll.addEventListener("change", () => {
    checkboxes.forEach((cb) => (cb.checked = checkAll.checked));
    checkAll.indeterminate = false;
    countDisplay.textContent = `Selected: ${
        checkAll.checked ? checkboxes.length : 0
    }`;
});

checkboxes.forEach((cb) => {
    cb.addEventListener("change", updateCheckAll);
});

updateCheckAll();
