// @ts-nocheck
import * as __m0 from './cipher-core_js';
import * as __m1 from './core_js';
let __exp_HexFormatter;
export {
    __exp_HexFormatter as HexFormatter
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "HexFormatter":
            __exp_HexFormatter = v;
            break;
    }
    return v;
}
var t, r;
__export("HexFormatter", {
    stringify: function(e) {
        return e.ciphertext.toString(__m1.Hex)
    },
    parse: function(e) {
        var n = __m1.Hex.parse(e);
        return __m0.CipherParams.create({
            ciphertext: n
        })
    }
})
