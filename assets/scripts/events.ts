// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './typed-event';
let __exp_platformEvent, __exp_adEvent, __exp_userEvent;
export {
    __exp_platformEvent as platformEvent, __exp_adEvent as adEvent, __exp_userEvent as userEvent
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "platformEvent":
            __exp_platformEvent = v;
            break;
        case "adEvent":
            __exp_adEvent = v;
            break;
        case "userEvent":
            __exp_userEvent = v;
            break;
    }
    return v;
}
var t, n;
void 0, __export("platformEvent", new __m1.TypedEvent), __export("adEvent", new __m1.TypedEvent), __export("userEvent", new __m1.TypedEvent), void 0
