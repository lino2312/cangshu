// @ts-nocheck
import * as __m0 from './core_js';
import * as __m1 from './pad-zeropadding_js';
let __exp_Iso97971;
export {
    __exp_Iso97971 as Iso97971
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Iso97971":
            __exp_Iso97971 = v;
            break;
    }
    return v;
}
var t, r;
__export("Iso97971", {
    pad: function(e, n) {
        e.concat(__m0.WordArray.create([0x80000000], 1)), __m1.ZeroPadding.pad(e, n)
    },
    unpad: function(e) {
        var t = e;
        __m1.ZeroPadding.unpad(t), t.sigBytes -= 1
    }
})
