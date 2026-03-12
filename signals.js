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

function computed(fn) {
    const result = createSignal(fn());
    effect(() => result.set(fn()));
    return {get: result.get};
}

const count = createSignal(0);
const double = computed(() => 2 * count.get());

effect(() => {
    countEl.textContent = String(count.get());
});

effect(() => {
    doubleEl.textContent = String(double.get());
});

document.querySelector("#inc").addEventListener("click", () => {
    count.set(count.get() + 1);
});
document.querySelector("#dec").addEventListener("click", () => {
    count.set(count.get() - 1);
});

