export const cache = new Proxy(
    JSON.parse(localStorage["5eink:characters"] || "{}"),
    {
        set(target, property, value, receiver) {
            // do actual setting
            target[property] = value
            // store value in local browser cache
            localStorage.setItem("5eink:characters", JSON.stringify(target))
            // reflect success
            return Reflect.set(target, property, value, receiver);
        }
    }
)