import { browser } from '$app/environment';

/**
 * Proxied object which updates a tag in the browser tag whenever it changes
 * 
 * @param {string} tag Tag to use in local cache
 * @param {function} callback Optional callback to execute when the value changes, receives the object after change
 */
export function CachedObject(
    tag, 
    callback=undefined
) {
    // create noop alias when there's no browser
    let localStorage = browser ? localStorage : {}
    // create proxy
    let proxy = new Proxy(
        JSON.parse(localStorage[`5eink:${tag}`] || "{}"),
        {
            set(target, property, value, receiver) {
                // do actual setting
                target[property] = value
                // store value in local browser cache
                localStorage.setItem(`5eink:${tag}`, JSON.stringify(target))
                // execute callback
                callback?.(target)
                // reflect success
                return Reflect.set(target, property, value, receiver);
            },
            deleteProperty(target, property) {
                // do actual deletion
                delete target[property]
                // store value in local browser cache
                localStorage.setItem(`5eink:${tag}`, JSON.stringify(target))
                // execute callback
                callback?.(target)
                // reflect success
                return Reflect.deleteProperty(target, property);
            }
        }
    )
    // run callback once on init
    callback?.(proxy)

    return proxy
}
