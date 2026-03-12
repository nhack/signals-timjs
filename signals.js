const countEl = document.querySelector("#count");
const doubleEl = document.querySelector("#double");

let currentEffect = undefined;

function createSignal(initialValue) {
    let value = initialValue;
    const subscribers = new Set();

    function get() {
        currentEffect && subscribers.add(currentEffect);
        return value;
    }

    function set(newValue) {
        value = newValue;
        subscribers.forEach(fn => fn());
    }

    return {get, set};
}

function effect(fn) {
    currentEffect = fn;
    fn();
    currentEffect = undefined;
}

const count = createSignal(0);
let double = 0;

effect(() => {
    countEl.textContent = String(count.get());
});

effect(() => {
    double = 2 * count.get();
    doubleEl.textContent = String(double);
});

document.querySelector("#inc").addEventListener("click", () => {
    count.set(count.get() + 1);
});
document.querySelector("#dec").addEventListener("click", () => {
    count.set(count.get() - 1);
});

