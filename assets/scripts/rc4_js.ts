// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_RC4Algo, __exp_RC4, __exp_RC4DropAlgo, __exp_RC4Drop;
export {
    __exp_RC4Algo as RC4Algo, __exp_RC4 as RC4, __exp_RC4DropAlgo as RC4DropAlgo, __exp_RC4Drop as RC4Drop
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "RC4Algo":
            __exp_RC4Algo = v;
            break;
        case "RC4":
            __exp_RC4 = v;
            break;
        case "RC4DropAlgo":
            __exp_RC4DropAlgo = v;
            break;
        case "RC4Drop":
            __exp_RC4Drop = v;
            break;
    }
    return v;
}
var t, r;

function n() {
    for (var e = this._S, t = this._i, r = this._j, n = 0, i = 0; i < 4; i += 1) {
        r = (r + e[t = (t + 1) % 256]) % 256;
        var o = e[t];
        e[t] = e[r], e[r] = o, n |= e[(e[t] + e[r]) % 256] << 24 - 8 * i
    }
    return this._i = t, this._j = r, n
}
var i = __export("RC4Algo", function(e) {
    function r() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(r, e);
    var i = r.prototype;
    return i._doReset = function() {
        var e = this._key,
            t = e.words,
            r = e.sigBytes;
        this._S = [];
        for (var n = this._S, i = 0; i < 256; i += 1) n[i] = i;
        for (var o = 0, c = 0; o < 256; o += 1) {
            var a = o % r,
                f = t[a >>> 2] >>> 24 - a % 4 * 8 & 255;
            c = (c + n[o] + f) % 256;
            var s = n[o];
            n[o] = n[c], n[c] = s
        }
        this._j = 0, this._i = this._j
    }, i._doProcessBlock = function(e, t) {
        e[t] ^= n.call(this)
    }, r
}(__m1.StreamCipher));
i.keySize = 8, i.ivSize = 0, __export("RC4", __m1.StreamCipher._createHelper(i));
var o = __export("RC4DropAlgo", function(e) {
    function r() {
        for (var t, r = arguments.length, n = Array(r), i = 0; i < r; i++) n[i] = arguments[i];
        return Object.assign((t = Reflect.construct(e, n, this.constructor) || this).cfg, {
            drop: 192
        }), t
    }
    return __m0.inheritsLoose(r, e), r.prototype._doReset = function() {
        e.prototype._doReset.call(this);
        for (var t = this.cfg.drop; t > 0; t -= 1) n.call(this)
    }, r
}(i));
__export("RC4Drop", __m1.StreamCipher._createHelper(o))
