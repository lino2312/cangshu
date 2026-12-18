// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
let __exp_RIPEMD160Algo, __exp_RIPEMD160, __exp_HmacRIPEMD160;
export {
    __exp_RIPEMD160Algo as RIPEMD160Algo, __exp_RIPEMD160 as RIPEMD160, __exp_HmacRIPEMD160 as HmacRIPEMD160
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "RIPEMD160Algo":
            __exp_RIPEMD160Algo = v;
            break;
        case "RIPEMD160":
            __exp_RIPEMD160 = v;
            break;
        case "HmacRIPEMD160":
            __exp_HmacRIPEMD160 = v;
            break;
    }
    return v;
}
var t, r, n;
var i = __m1.WordArray.create([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13]),
    o = __m1.WordArray.create([5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11]),
    c = __m1.WordArray.create([11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6]),
    a = __m1.WordArray.create([8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11]),
    f = __m1.WordArray.create([0, 0x5a827999, 0x6ed9eba1, 0x8f1bbcdc, 0xa953fd4e]),
    s = __m1.WordArray.create([0x50a28be6, 0x5c4dd124, 0x6d703ef3, 0x7a6d76e9, 0]),
    x = function(e, t, r) {
        return e ^ t ^ r
    },
    u = function(e, t, r) {
        return e & t | ~e & r
    },
    l = function(e, t, r) {
        return (e | ~t) ^ r
    },
    h = function(e, t, r) {
        return e & r | t & ~r
    },
    d = function(e, t, r) {
        return e ^ (t | ~r)
    },
    b = function(e, t) {
        return e << t | e >>> 32 - t
    },
    p = __export("RIPEMD160Algo", function(e) {
        function n() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        __m0.inheritsLoose(n, e);
        var p = n.prototype;
        return p._doReset = function() {
            this._hash = __m1.WordArray.create([0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476, 0xc3d2e1f0])
        }, p._doProcessBlock = function(e, t) {
            for (var r = e, n = 0; n < 16; n += 1) {
                var p = t + n,
                    v = r[p];
                r[p] = 0xff00ff & (v << 8 | v >>> 24) | 0xff00ff00 & (v << 24 | v >>> 8)
            }
            for (var y, _ = this._hash.words, g = f.words, m = s.words, w = i.words, j = o.words, B = c.words, S = a.words, k = _[0], A = _[1], H = _[2], M = _[3], L = _[4], E = _[0], R = _[1], C = _[2], z = _[3], D = _[4], P = 0; P < 80; P += 1) y = (y = b(y = (k + r[t + w[P]] | 0) + (P < 16 ? x(A, H, M) + g[0] : P < 32 ? u(A, H, M) + g[1] : P < 48 ? l(A, H, M) + g[2] : P < 64 ? h(A, H, M) + g[3] : d(A, H, M) + g[4]) | 0, B[P])) + L | 0, k = L, L = M, M = b(H, 10), H = A, A = y, y = (y = b(y = (E + r[t + j[P]] | 0) + (P < 16 ? d(R, C, z) + m[0] : P < 32 ? h(R, C, z) + m[1] : P < 48 ? l(R, C, z) + m[2] : P < 64 ? u(R, C, z) + m[3] : x(R, C, z) + m[4]) | 0, S[P])) + D | 0, E = D, D = z, z = b(C, 10), C = R, R = y;
            y = _[1] + H + z | 0, _[1] = _[2] + M + D | 0, _[2] = _[3] + L + E | 0, _[3] = _[4] + k + R | 0, _[4] = _[0] + A + C | 0, _[0] = y
        }, p._doFinalize = function() {
            var e = this._data,
                t = e.words,
                r = 8 * this._nDataBytes,
                n = 8 * e.sigBytes;
            t[n >>> 5] |= 128 << 24 - n % 32, t[14 + (n + 64 >>> 9 << 4)] = 0xff00ff & (r << 8 | r >>> 24) | 0xff00ff00 & (r << 24 | r >>> 8), e.sigBytes = 4 * (t.length + 1), this._process();
            for (var i = this._hash, o = i.words, c = 0; c < 5; c += 1) {
                var a = o[c];
                o[c] = 0xff00ff & (a << 8 | a >>> 24) | 0xff00ff00 & (a << 24 | a >>> 8)
            }
            return i
        }, p.clone = function() {
            var t = e.prototype.clone.call(this);
            return t._hash = this._hash.clone(), t
        }, n
    }(__m1.Hasher));
__export("RIPEMD160", __m1.Hasher._createHelper(p)), __export("HmacRIPEMD160", __m1.Hasher._createHmacHelper(p))
