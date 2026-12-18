// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_CFB;
export {
    __exp_CFB as CFB
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CFB":
            __exp_CFB = v;
            break;
    }
    return v;
}
var t, r;

function n(e, t, r, n) {
    var i, o = e,
        c = this._iv;
    c ? (i = c.slice(0), this._iv = void 0) : i = this._prevBlock, n.encryptBlock(i, 0);
    for (var a = 0; a < r; a += 1) o[t + a] ^= i[a]
}
var i = __export("CFB", function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r
}(__m1.BlockCipherMode));
i.Encryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        var r = this._cipher,
            i = r.blockSize;
        n.call(this, e, t, i, r), this._prevBlock = e.slice(t, t + i)
    }, r
}(i), i.Decryptor = function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    return __m0.inheritsLoose(r, e), r.prototype.processBlock = function(e, t) {
        var r = this._cipher,
            i = r.blockSize,
            o = e.slice(t, t + i);
        n.call(this, e, t, i, r), this._prevBlock = o
    }, r
}(i)
