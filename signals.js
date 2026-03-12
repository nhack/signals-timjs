const countEl = document.querySelector("#count");
const doubleEl = document.querySelector("#double");

function createSignal(initialValue) {
    let value = initialValue;
    const subscribers = new Set();

    function subscribe(fn) {
        subscribers.add(fn);
    }

    function get() {
        return value;
    }

    function set(newValue) {
        value = newValue;
        subscribers.forEach(fn => fn());
    }

    return {get, set, subscribe};
}

const count = createSignal(undefined);
let double = undefined;

count.subscribe(() => {
    double = 2 * count.get();
    countEl.textContent = String(count.get());
    doubleEl.textContent = String(double);
});

count.set(0);
document.querySelector("#inc").addEventListener("click", () => {
    count.set(count.get() + 1);
});
document.querySelector("#dec").addEventListener("click", () => {
    count.set(count.get() - 1);
});

