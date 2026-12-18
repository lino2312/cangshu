// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_OFB;
export {
    __exp_OFB as OFB
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "OFB":
            __exp_OFB = v;
            break;
    }
    return v;
}
var t, r;
var n = __export("OFB", function(e) {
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
            c = this._keystream;
        o && (this._keystream = o.slice(0), c = this._keystream, this._iv = void 0), n.encryptBlock(c, 0);
        for (var a = 0; a < i; a += 1) r[t + a] ^= c[a]
    }, r
}(n), n.Decryptor = n.Encryptor
