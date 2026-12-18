// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
import * as __m2 from './x64-core_js';
let __exp_SHA512Algo, __exp_SHA512, __exp_HmacSHA512;
export {
    __exp_SHA512Algo as SHA512Algo, __exp_SHA512 as SHA512, __exp_HmacSHA512 as HmacSHA512
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SHA512Algo":
            __exp_SHA512Algo = v;
            break;
        case "SHA512":
            __exp_SHA512 = v;
            break;
        case "HmacSHA512":
            __exp_HmacSHA512 = v;
            break;
    }
    return v;
}
var t, r, n, i;
for (var o = [new __m2.X64Word(0x428a2f98, 0xd728ae22), new __m2.X64Word(0x71374491, 0x23ef65cd), new __m2.X64Word(0xb5c0fbcf, 0xec4d3b2f), new __m2.X64Word(0xe9b5dba5, 0x8189dbbc), new __m2.X64Word(0x3956c25b, 0xf348b538), new __m2.X64Word(0x59f111f1, 0xb605d019), new __m2.X64Word(0x923f82a4, 0xaf194f9b), new __m2.X64Word(0xab1c5ed5, 0xda6d8118), new __m2.X64Word(0xd807aa98, 0xa3030242), new __m2.X64Word(0x12835b01, 0x45706fbe), new __m2.X64Word(0x243185be, 0x4ee4b28c), new __m2.X64Word(0x550c7dc3, 0xd5ffb4e2), new __m2.X64Word(0x72be5d74, 0xf27b896f), new __m2.X64Word(0x80deb1fe, 0x3b1696b1), new __m2.X64Word(0x9bdc06a7, 0x25c71235), new __m2.X64Word(0xc19bf174, 0xcf692694), new __m2.X64Word(0xe49b69c1, 0x9ef14ad2), new __m2.X64Word(0xefbe4786, 0x384f25e3), new __m2.X64Word(0xfc19dc6, 0x8b8cd5b5), new __m2.X64Word(0x240ca1cc, 0x77ac9c65), new __m2.X64Word(0x2de92c6f, 0x592b0275), new __m2.X64Word(0x4a7484aa, 0x6ea6e483), new __m2.X64Word(0x5cb0a9dc, 0xbd41fbd4), new __m2.X64Word(0x76f988da, 0x831153b5), new __m2.X64Word(0x983e5152, 0xee66dfab), new __m2.X64Word(0xa831c66d, 0x2db43210), new __m2.X64Word(0xb00327c8, 0x98fb213f), new __m2.X64Word(0xbf597fc7, 0xbeef0ee4), new __m2.X64Word(0xc6e00bf3, 0x3da88fc2), new __m2.X64Word(0xd5a79147, 0x930aa725), new __m2.X64Word(0x6ca6351, 0xe003826f), new __m2.X64Word(0x14292967, 0xa0e6e70), new __m2.X64Word(0x27b70a85, 0x46d22ffc), new __m2.X64Word(0x2e1b2138, 0x5c26c926), new __m2.X64Word(0x4d2c6dfc, 0x5ac42aed), new __m2.X64Word(0x53380d13, 0x9d95b3df), new __m2.X64Word(0x650a7354, 0x8baf63de), new __m2.X64Word(0x766a0abb, 0x3c77b2a8), new __m2.X64Word(0x81c2c92e, 0x47edaee6), new __m2.X64Word(0x92722c85, 0x1482353b), new __m2.X64Word(0xa2bfe8a1, 0x4cf10364), new __m2.X64Word(0xa81a664b, 0xbc423001), new __m2.X64Word(0xc24b8b70, 0xd0f89791), new __m2.X64Word(0xc76c51a3, 0x654be30), new __m2.X64Word(0xd192e819, 0xd6ef5218), new __m2.X64Word(0xd6990624, 0x5565a910), new __m2.X64Word(0xf40e3585, 0x5771202a), new __m2.X64Word(0x106aa070, 0x32bbd1b8), new __m2.X64Word(0x19a4c116, 0xb8d2d0c8), new __m2.X64Word(0x1e376c08, 0x5141ab53), new __m2.X64Word(0x2748774c, 0xdf8eeb99), new __m2.X64Word(0x34b0bcb5, 0xe19b48a8), new __m2.X64Word(0x391c0cb3, 0xc5c95a63), new __m2.X64Word(0x4ed8aa4a, 0xe3418acb), new __m2.X64Word(0x5b9cca4f, 0x7763e373), new __m2.X64Word(0x682e6ff3, 0xd6b2b8a3), new __m2.X64Word(0x748f82ee, 0x5defb2fc), new __m2.X64Word(0x78a5636f, 0x43172f60), new __m2.X64Word(0x84c87814, 0xa1f0ab72), new __m2.X64Word(0x8cc70208, 0x1a6439ec), new __m2.X64Word(0x90befffa, 0x23631e28), new __m2.X64Word(0xa4506ceb, 0xde82bde9), new __m2.X64Word(0xbef9a3f7, 0xb2c67915), new __m2.X64Word(0xc67178f2, 0xe372532b), new __m2.X64Word(0xca273ece, 0xea26619c), new __m2.X64Word(0xd186b8c7, 0x21c0c207), new __m2.X64Word(0xeada7dd6, 0xcde0eb1e), new __m2.X64Word(0xf57d4f7f, 0xee6ed178), new __m2.X64Word(0x6f067aa, 0x72176fba), new __m2.X64Word(0xa637dc5, 0xa2c898a6), new __m2.X64Word(0x113f9804, 0xbef90dae), new __m2.X64Word(0x1b710b35, 0x131c471b), new __m2.X64Word(0x28db77f5, 0x23047d84), new __m2.X64Word(0x32caab7b, 0x40c72493), new __m2.X64Word(0x3c9ebe0a, 0x15c9bebc), new __m2.X64Word(0x431d67c4, 0x9c100d4c), new __m2.X64Word(0x4cc5d4be, 0xcb3e42b6), new __m2.X64Word(0x597f299c, 0xfc657e2a), new __m2.X64Word(0x5fcb6fab, 0x3ad6faec), new __m2.X64Word(0x6c44198c, 0x4a475817)], c = [], a = 0; a < 80; a += 1) c[a] = new __m2.X64Word;
var f = __export("SHA512Algo", function(e) {
    function r() {
        var t;
        return (t = Reflect.construct(e, [], this.constructor) || this).blockSize = 32, t
    }
    __m0.inheritsLoose(r, e);
    var a = r.prototype;
    return a._doReset = function() {
        this._hash = new __m2.X64WordArray([new __m2.X64Word(0x6a09e667, 0xf3bcc908), new __m2.X64Word(0xbb67ae85, 0x84caa73b), new __m2.X64Word(0x3c6ef372, 0xfe94f82b), new __m2.X64Word(0xa54ff53a, 0x5f1d36f1), new __m2.X64Word(0x510e527f, 0xade682d1), new __m2.X64Word(0x9b05688c, 0x2b3e6c1f), new __m2.X64Word(0x1f83d9ab, 0xfb41bd6b), new __m2.X64Word(0x5be0cd19, 0x137e2179)])
    }, a._doProcessBlock = function(e, t) {
        for (var r = this._hash.words, n = r[0], i = r[1], a = r[2], f = r[3], s = r[4], x = r[5], u = r[6], l = r[7], h = n.high, d = n.low, b = i.high, p = i.low, v = a.high, y = a.low, _ = f.high, g = f.low, m = s.high, w = s.low, j = x.high, B = x.low, S = u.high, k = u.low, A = l.high, H = l.low, M = h, L = d, E = b, R = p, C = v, z = y, D = _, P = g, U = m, O = w, F = j, I = B, W = S, N = k, T = A, K = H, X = 0; X < 80; X += 1) {
            var q = void 0,
                Z = void 0,
                G = c[X];
            if (X < 16) G.high = 0 | e[t + 2 * X], Z = G.high, G.low = 0 | e[t + 2 * X + 1], q = G.low;
            else {
                var J = c[X - 15],
                    V = J.high,
                    $ = J.low,
                    Q = (V >>> 1 | $ << 31) ^ (V >>> 8 | $ << 24) ^ V >>> 7,
                    Y = ($ >>> 1 | V << 31) ^ ($ >>> 8 | V << 24) ^ ($ >>> 7 | V << 25),
                    ee = c[X - 2],
                    et = ee.high,
                    er = ee.low,
                    en = (et >>> 19 | er << 13) ^ (et << 3 | er >>> 29) ^ et >>> 6,
                    ei = (er >>> 19 | et << 13) ^ (er << 3 | et >>> 29) ^ (er >>> 6 | et << 26),
                    eo = c[X - 7],
                    ec = eo.high,
                    ea = eo.low,
                    ef = c[X - 16],
                    es = ef.high,
                    ex = ef.low;
                G.high = Z = (Z = (Z = Q + ec + +((q = Y + ea) >>> 0 < Y >>> 0)) + en + +((q += ei) >>> 0 < ei >>> 0)) + es + +((q += ex) >>> 0 < ex >>> 0), G.low = q
            }
            var eu = U & F ^ ~U & W,
                el = O & I ^ ~O & N,
                eh = M & E ^ M & C ^ E & C,
                ed = L & R ^ L & z ^ R & z,
                eb = (M >>> 28 | L << 4) ^ (M << 30 | L >>> 2) ^ (M << 25 | L >>> 7),
                ep = (L >>> 28 | M << 4) ^ (L << 30 | M >>> 2) ^ (L << 25 | M >>> 7),
                ev = (U >>> 14 | O << 18) ^ (U >>> 18 | O << 14) ^ (U << 23 | O >>> 9),
                ey = (O >>> 14 | U << 18) ^ (O >>> 18 | U << 14) ^ (O << 23 | U >>> 9),
                e_ = o[X],
                eg = e_.high,
                em = e_.low,
                ew = K + ey,
                ej = T + ev + +(ew >>> 0 < K >>> 0),
                eB = ep + ed;
            T = W, K = N, W = F, N = I, F = U, I = O, U = D + (ej = (ej = (ej = ej + eu + +((ew += el) >>> 0 < el >>> 0)) + eg + +((ew += em) >>> 0 < em >>> 0)) + Z + +((ew += q) >>> 0 < q >>> 0)) + +((O = P + ew | 0) >>> 0 < P >>> 0) | 0, D = C, P = z, C = E, z = R, E = M, R = L, M = ej + (eb + eh + +(eB >>> 0 < ep >>> 0)) + +((L = ew + eB | 0) >>> 0 < ew >>> 0) | 0
        }
        n.low = d + L, d = n.low, n.high = h + M + +(d >>> 0 < L >>> 0), i.low = p + R, p = i.low, i.high = b + E + +(p >>> 0 < R >>> 0), a.low = y + z, y = a.low, a.high = v + C + +(y >>> 0 < z >>> 0), f.low = g + P, g = f.low, f.high = _ + D + +(g >>> 0 < P >>> 0), s.low = w + O, w = s.low, s.high = m + U + +(w >>> 0 < O >>> 0), x.low = B + I, B = x.low, x.high = j + F + +(B >>> 0 < I >>> 0), u.low = k + N, k = u.low, u.high = S + W + +(k >>> 0 < N >>> 0), l.low = H + K, H = l.low, l.high = A + T + +(H >>> 0 < K >>> 0)
    }, a._doFinalize = function() {
        var e = this._data,
            t = e.words,
            r = 8 * this._nDataBytes,
            n = 8 * e.sigBytes;
        return t[n >>> 5] |= 128 << 24 - n % 32, t[30 + (n + 128 >>> 10 << 5)] = Math.floor(r / 0x100000000), t[31 + (n + 128 >>> 10 << 5)] = r, e.sigBytes = 4 * t.length, this._process(), this._hash.toX32()
    }, a.clone = function() {
        var t = e.prototype.clone.call(this);
        return t._hash = this._hash.clone(), t
    }, r
}(__m1.Hasher));
__export("SHA512", __m1.Hasher._createHelper(f)), __export("HmacSHA512", __m1.Hasher._createHmacHelper(f))
