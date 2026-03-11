function createSignal(initialValue) {
    let value = initialValue;
    const subscribers = new Set();

    function get() {
        return value;
    }

    function set(newValue) {
        value = newValue;
        subscribers.forEach(fn => fn());
    }

    function subscribe(fn) {
        subscribers.add(fn);
        return () => subscribers.delete(fn);
    }

    return { get, set, subscribe };
}

const count = createSignal(0);

count.subscribe(() => console.log(count.get()));

count.set(1);
count.set(2);
count.set(3);
