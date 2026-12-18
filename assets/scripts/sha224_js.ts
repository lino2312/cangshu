// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
import * as __m2 from './sha256_js';
let __exp_SHA224Algo, __exp_SHA224, __exp_HmacSHA224;
export {
    __exp_SHA224Algo as SHA224Algo, __exp_SHA224 as SHA224, __exp_HmacSHA224 as HmacSHA224
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SHA224Algo":
            __exp_SHA224Algo = v;
            break;
        case "SHA224":
            __exp_SHA224 = v;
            break;
        case "HmacSHA224":
            __exp_HmacSHA224 = v;
            break;
    }
    return v;
}
var t, r, n;
var i = __export("SHA224Algo", function(e) {
    function n() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(n, e);
    var i = n.prototype;
    return i._doReset = function() {
        this._hash = new __m1.WordArray([0xc1059ed8, 0x367cd507, 0x3070dd17, 0xf70e5939, 0xffc00b31, 0x68581511, 0x64f98fa7, 0xbefa4fa4])
    }, i._doFinalize = function() {
        var t = e.prototype._doFinalize.call(this);
        return t.sigBytes -= 4, t
    }, n
}(__m2.SHA256Algo));
__export("SHA224", __m2.SHA256Algo._createHelper(i)), __export("HmacSHA224", __m2.SHA256Algo._createHmacHelper(i))
