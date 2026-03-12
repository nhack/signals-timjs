let count = 0;
let double = 2 * count;

const countEl = document.querySelector("#count");
countEl.textContent = String(count);

const doubleEl = document.querySelector("#double");
doubleEl.textContent = String(double);

document.querySelector("#inc").addEventListener("click", () => {
    count++;
    countEl.textContent = String(count);
    double = 2 * count;
    doubleEl.textContent = String(double);
});
document.querySelector("#dec").addEventListener("click", () => {
    count--;
    countEl.textContent = String(count);
    double = 2 * count;
    doubleEl.textContent = String(double);
});


