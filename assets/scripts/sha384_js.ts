// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './x64-core_js';
import * as __m2 from './sha512_js';
let __exp_SHA384Algo, __exp_SHA384, __exp_HmacSHA384;
export {
    __exp_SHA384Algo as SHA384Algo, __exp_SHA384 as SHA384, __exp_HmacSHA384 as HmacSHA384
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SHA384Algo":
            __exp_SHA384Algo = v;
            break;
        case "SHA384":
            __exp_SHA384 = v;
            break;
        case "HmacSHA384":
            __exp_HmacSHA384 = v;
            break;
    }
    return v;
}
var t, r, n, i;
var o = __export("SHA384Algo", function(e) {
    function i() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(i, e);
    var o = i.prototype;
    return o._doReset = function() {
        this._hash = new __m1.X64WordArray([new __m1.X64Word(0xcbbb9d5d, 0xc1059ed8), new __m1.X64Word(0x629a292a, 0x367cd507), new __m1.X64Word(0x9159015a, 0x3070dd17), new __m1.X64Word(0x152fecd8, 0xf70e5939), new __m1.X64Word(0x67332667, 0xffc00b31), new __m1.X64Word(0x8eb44a87, 0x68581511), new __m1.X64Word(0xdb0c2e0d, 0x64f98fa7), new __m1.X64Word(0x47b5481d, 0xbefa4fa4)])
    }, o._doFinalize = function() {
        var t = e.prototype._doFinalize.call(this);
        return t.sigBytes -= 16, t
    }, i
}(__m2.SHA512Algo));
__export("SHA384", __m2.SHA512Algo._createHelper(o)), __export("HmacSHA384", __m2.SHA512Algo._createHmacHelper(o))
