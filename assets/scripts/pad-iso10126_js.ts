// @ts-nocheck
import * as __m0 from './core_js';
let __exp_Iso10126;
export {
    __exp_Iso10126 as Iso10126
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Iso10126":
            __exp_Iso10126 = v;
            break;
    }
    return v;
}
var t;
__export("Iso10126", {
    pad: function(e, r) {
        var n = 4 * r,
            i = n - e.sigBytes % n;
        e.concat(__m0.WordArray.random(i - 1)).concat(__m0.WordArray.create([i << 24], 1))
    },
    unpad: function(e) {
        var t = e,
            r = 255 & t.words[t.sigBytes - 1 >>> 2];
        t.sigBytes -= r
    }
})
