// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
let __exp_SHA1Algo, __exp_SHA1, __exp_HmacSHA1;
export {
    __exp_SHA1Algo as SHA1Algo, __exp_SHA1 as SHA1, __exp_HmacSHA1 as HmacSHA1
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SHA1Algo":
            __exp_SHA1Algo = v;
            break;
        case "SHA1":
            __exp_SHA1 = v;
            break;
        case "HmacSHA1":
            __exp_HmacSHA1 = v;
            break;
    }
    return v;
}
var t, r, n;
var i = [],
    o = __export("SHA1Algo", function(e) {
        function r() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        __m0.inheritsLoose(r, e);
        var o = r.prototype;
        return o._doReset = function() {
            this._hash = new __m1.WordArray([0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0])
        }, o._doProcessBlock = function(e, t) {
            for (var r = this._hash.words, n = r[0], o = r[1], c = r[2], a = r[3], f = r[4], s = 0; s < 80; s += 1) {
                if (s < 16) i[s] = 0 | e[t + s];
                else {
                    var x = i[s - 3] ^ i[s - 8] ^ i[s - 14] ^ i[s - 16];
                    i[s] = x << 1 | x >>> 31
                }
                var u = (n << 5 | n >>> 27) + f + i[s];
                u += s < 20 ? 0x5a827999 + (o & c | ~o & a) : s < 40 ? 0x6ed9eba1 + (o ^ c ^ a) : s < 60 ? (o & c | o & a | c & a) - 0x70e44324 : (o ^ c ^ a) - 0x359d3e2a, f = a, a = c, c = o << 30 | o >>> 2, o = n, n = u
            }
            r[0] = r[0] + n | 0, r[1] = r[1] + o | 0, r[2] = r[2] + c | 0, r[3] = r[3] + a | 0, r[4] = r[4] + f | 0
        }, o._doFinalize = function() {
            var e = this._data,
                t = e.words,
                r = 8 * this._nDataBytes,
                n = 8 * e.sigBytes;
            return t[n >>> 5] |= 128 << 24 - n % 32, t[14 + (n + 64 >>> 9 << 4)] = Math.floor(r / 0x100000000), t[15 + (n + 64 >>> 9 << 4)] = r, e.sigBytes = 4 * t.length, this._process(), this._hash
        }, o.clone = function() {
            var t = e.prototype.clone.call(this);
            return t._hash = this._hash.clone(), t
        }, r
    }(__m1.Hasher));
__export("SHA1", __m1.Hasher._createHelper(o)), __export("HmacSHA1", __m1.Hasher._createHmacHelper(o))
