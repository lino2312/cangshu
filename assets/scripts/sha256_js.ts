// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
let __exp_SHA256Algo, __exp_SHA256, __exp_HmacSHA256;
export {
    __exp_SHA256Algo as SHA256Algo, __exp_SHA256 as SHA256, __exp_HmacSHA256 as HmacSHA256
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SHA256Algo":
            __exp_SHA256Algo = v;
            break;
        case "SHA256":
            __exp_SHA256 = v;
            break;
        case "HmacSHA256":
            __exp_HmacSHA256 = v;
            break;
    }
    return v;
}
var t, r, n;
for (var i = [], o = [], c = function(e) {
        for (var t = Math.sqrt(e), r = 2; r <= t; r += 1)
            if (!(e % r)) return !1;
        return !0
    }, a = function(e) {
        return 0x100000000 * (e - (0 | e)) | 0
    }, f = 2, s = 0; s < 64;) c(f) && (s < 8 && (i[s] = a(Math.pow(f, .5))), o[s] = a(Math.pow(f, 1 / 3)), s += 1), f += 1;
var x = [],
    u = __export("SHA256Algo", function(e) {
        function r() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        __m0.inheritsLoose(r, e);
        var c = r.prototype;
        return c._doReset = function() {
            this._hash = new __m1.WordArray(i.slice(0))
        }, c._doProcessBlock = function(e, t) {
            for (var r = this._hash.words, n = r[0], i = r[1], c = r[2], a = r[3], f = r[4], s = r[5], u = r[6], l = r[7], h = 0; h < 64; h += 1) {
                if (h < 16) x[h] = 0 | e[t + h];
                else {
                    var d = x[h - 15],
                        b = (d << 25 | d >>> 7) ^ (d << 14 | d >>> 18) ^ d >>> 3,
                        p = x[h - 2],
                        v = (p << 15 | p >>> 17) ^ (p << 13 | p >>> 19) ^ p >>> 10;
                    x[h] = b + x[h - 7] + v + x[h - 16]
                }
                var y = n & i ^ n & c ^ i & c,
                    _ = (n << 30 | n >>> 2) ^ (n << 19 | n >>> 13) ^ (n << 10 | n >>> 22),
                    g = l + ((f << 26 | f >>> 6) ^ (f << 21 | f >>> 11) ^ (f << 7 | f >>> 25)) + (f & s ^ ~f & u) + o[h] + x[h];
                l = u, u = s, s = f, f = a + g | 0, a = c, c = i, i = n, n = g + (_ + y) | 0
            }
            r[0] = r[0] + n | 0, r[1] = r[1] + i | 0, r[2] = r[2] + c | 0, r[3] = r[3] + a | 0, r[4] = r[4] + f | 0, r[5] = r[5] + s | 0, r[6] = r[6] + u | 0, r[7] = r[7] + l | 0
        }, c._doFinalize = function() {
            var e = this._data,
                t = e.words,
                r = 8 * this._nDataBytes,
                n = 8 * e.sigBytes;
            return t[n >>> 5] |= 128 << 24 - n % 32, t[14 + (n + 64 >>> 9 << 4)] = Math.floor(r / 0x100000000), t[15 + (n + 64 >>> 9 << 4)] = r, e.sigBytes = 4 * t.length, this._process(), this._hash
        }, c.clone = function() {
            var t = e.prototype.clone.call(this);
            return t._hash = this._hash.clone(), t
        }, r
    }(__m1.Hasher));
__export("SHA256", __m1.Hasher._createHelper(u)), __export("HmacSHA256", __m1.Hasher._createHmacHelper(u))
