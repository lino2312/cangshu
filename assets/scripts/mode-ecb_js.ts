// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_ECB;
export {
    __exp_ECB as ECB
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ECB":
            __exp_ECB = v;
            break;
    }
    return v;
}
var t, r;
var n = __export("ECB", function(e) {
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
        this._cipher.encryptBlock(e, t)
    }, r
}(n), n.Decryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        this._cipher.decryptBlock(e, t)
    }, r
}(n)
