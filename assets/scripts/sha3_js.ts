// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
import * as __m2 from './x64-core_js';
let __exp_SHA3Algo, __exp_SHA3, __exp_HmacSHA3;
export {
    __exp_SHA3Algo as SHA3Algo, __exp_SHA3 as SHA3, __exp_HmacSHA3 as HmacSHA3
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SHA3Algo":
            __exp_SHA3Algo = v;
            break;
        case "SHA3":
            __exp_SHA3 = v;
            break;
        case "HmacSHA3":
            __exp_HmacSHA3 = v;
            break;
    }
    return v;
}
var t, r, n, i;
for (var o = [], c = [], a = [], f = 1, s = 0, x = 0; x < 24; x += 1) {
    o[f + 5 * s] = (x + 1) * (x + 2) / 2 % 64;
    var u = (2 * f + 3 * s) % 5;
    f = s % 5, s = u
}
for (var l = 0; l < 5; l += 1)
    for (var h = 0; h < 5; h += 1) c[l + 5 * h] = h + (2 * l + 3 * h) % 5 * 5;
for (var d = 1, b = 0; b < 24; b += 1) {
    for (var p = 0, v = 0, y = 0; y < 7; y += 1) {
        if (1 & d) {
            var _ = (1 << y) - 1;
            _ < 32 ? v ^= 1 << _ : p ^= 1 << _ - 32
        }
        128 & d ? d = d << 1 ^ 113 : d <<= 1
    }
    a[b] = __m2.X64Word.create(p, v)
}
for (var g = [], m = 0; m < 25; m += 1) g[m] = __m2.X64Word.create();
var w = __export("SHA3Algo", function(e) {
    function r(t) {
        return e.call(this, Object.assign({
            outputLength: 512
        }, t)) || this
    }
    __m0.inheritsLoose(r, e);
    var f = r.prototype;
    return f._doReset = function() {
        this._state = [];
        for (var e = this._state, t = 0; t < 25; t += 1) e[t] = new __m2.X64Word;
        this.blockSize = (1600 - 2 * this.cfg.outputLength) / 32
    }, f._doProcessBlock = function(e, t) {
        for (var r = this._state, n = this.blockSize / 2, i = 0; i < n; i += 1) {
            var f = e[t + 2 * i],
                s = e[t + 2 * i + 1];
            f = 0xff00ff & (f << 8 | f >>> 24) | 0xff00ff00 & (f << 24 | f >>> 8), s = 0xff00ff & (s << 8 | s >>> 24) | 0xff00ff00 & (s << 24 | s >>> 8);
            var x = r[i];
            x.high ^= s, x.low ^= f
        }
        for (var u = 0; u < 24; u += 1) {
            for (var l = 0; l < 5; l += 1) {
                for (var h = 0, d = 0, b = 0; b < 5; b += 1) {
                    var p = r[l + 5 * b];
                    h ^= p.high, d ^= p.low
                }
                var v = g[l];
                v.high = h, v.low = d
            }
            for (var y = 0; y < 5; y += 1)
                for (var _ = g[(y + 4) % 5], m = g[(y + 1) % 5], w = m.high, j = m.low, B = _.high ^ (w << 1 | j >>> 31), S = _.low ^ (j << 1 | w >>> 31), k = 0; k < 5; k += 1) {
                    var A = r[y + 5 * k];
                    A.high ^= B, A.low ^= S
                }
            for (var H = 1; H < 25; H += 1) {
                var M = void 0,
                    L = void 0,
                    E = r[H],
                    R = E.high,
                    C = E.low,
                    z = o[H];
                z < 32 ? (M = R << z | C >>> 32 - z, L = C << z | R >>> 32 - z) : (M = C << z - 32 | R >>> 64 - z, L = R << z - 32 | C >>> 64 - z);
                var D = g[c[H]];
                D.high = M, D.low = L
            }
            var P = g[0],
                U = r[0];
            P.high = U.high, P.low = U.low;
            for (var O = 0; O < 5; O += 1)
                for (var F = 0; F < 5; F += 1) {
                    var I = O + 5 * F,
                        W = r[I],
                        N = g[I],
                        T = g[(O + 1) % 5 + 5 * F],
                        K = g[(O + 2) % 5 + 5 * F];
                    W.high = N.high ^ ~T.high & K.high, W.low = N.low ^ ~T.low & K.low
                }
            var X = r[0],
                q = a[u];
            X.high ^= q.high, X.low ^= q.low
        }
    }, f._doFinalize = function() {
        var e = this._data,
            t = e.words,
            r = 8 * e.sigBytes,
            i = 32 * this.blockSize;
        t[r >>> 5] |= 1 << 24 - r % 32, t[(Math.ceil((r + 1) / i) * i >>> 5) - 1] |= 128, e.sigBytes = 4 * t.length, this._process();
        for (var o = this._state, c = this.cfg.outputLength / 8, a = c / 8, f = [], s = 0; s < a; s += 1) {
            var x = o[s],
                u = x.high,
                l = x.low;
            u = 0xff00ff & (u << 8 | u >>> 24) | 0xff00ff00 & (u << 24 | u >>> 8), l = 0xff00ff & (l << 8 | l >>> 24) | 0xff00ff00 & (l << 24 | l >>> 8), f.push(l), f.push(u)
        }
        return new __m1.WordArray(f, c)
    }, f.clone = function() {
        var t = e.prototype.clone.call(this);
        t._state = this._state.slice(0);
        for (var r = t._state, n = 0; n < 25; n += 1) r[n] = r[n].clone();
        return t
    }, r
}(__m1.Hasher));
__export("SHA3", __m1.Hasher._createHelper(w)), __export("HmacSHA3", __m1.Hasher._createHmacHelper(w))
