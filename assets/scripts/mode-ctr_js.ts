// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_CTR;
export {
    __exp_CTR as CTR
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CTR":
            __exp_CTR = v;
            break;
    }
    return v;
}
var t, r;
var n = __export("CTR", function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r
}(__m1.BlockCipherMode));
n.Encryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        var r = e,
            n = this._cipher,
            i = n.blockSize,
            o = this._iv,
            c = this._counter;
        o && (this._counter = o.slice(0), c = this._counter, this._iv = void 0);
        var a = c.slice(0);
        n.encryptBlock(a, 0), c[i - 1] = c[i - 1] + 1 | 0;
        for (var f = 0; f < i; f += 1) r[t + f] ^= a[f]
    }, r
}(n), n.Decryptor = n.Encryptor
