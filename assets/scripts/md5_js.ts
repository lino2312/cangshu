// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './core_js';
let __exp_MD5Algo, __exp_MD5, __exp_HmacMD5;
export {
    __exp_MD5Algo as MD5Algo, __exp_MD5 as MD5, __exp_HmacMD5 as HmacMD5
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "MD5Algo":
            __exp_MD5Algo = v;
            break;
        case "MD5":
            __exp_MD5 = v;
            break;
        case "HmacMD5":
            __exp_HmacMD5 = v;
            break;
    }
    return v;
}
var t, r, n;
for (var i = [], o = 0; o < 64; o += 1) i[o] = 0x100000000 * Math.abs(Math.sin(o + 1)) | 0;
var c = function(e, t, r, n, i, o, c) {
        var a = e + (t & r | ~t & n) + i + c;
        return (a << o | a >>> 32 - o) + t
    },
    a = function(e, t, r, n, i, o, c) {
        var a = e + (t & n | r & ~n) + i + c;
        return (a << o | a >>> 32 - o) + t
    },
    f = function(e, t, r, n, i, o, c) {
        var a = e + (t ^ r ^ n) + i + c;
        return (a << o | a >>> 32 - o) + t
    },
    s = function(e, t, r, n, i, o, c) {
        var a = e + (r ^ (t | ~n)) + i + c;
        return (a << o | a >>> 32 - o) + t
    },
    x = __export("MD5Algo", function(e) {
        function r() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        __m0.inheritsLoose(r, e);
        var o = r.prototype;
        return o._doReset = function() {
            this._hash = new __m1.WordArray([0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476])
        }, o._doProcessBlock = function(e, t) {
            for (var r = e, n = 0; n < 16; n += 1) {
                var o = t + n,
                    x = e[o];
                r[o] = 0xff00ff & (x << 8 | x >>> 24) | 0xff00ff00 & (x << 24 | x >>> 8)
            }
            var u = this._hash.words,
                l = r[t + 0],
                h = r[t + 1],
                d = r[t + 2],
                b = r[t + 3],
                p = r[t + 4],
                v = r[t + 5],
                y = r[t + 6],
                _ = r[t + 7],
                g = r[t + 8],
                m = r[t + 9],
                w = r[t + 10],
                j = r[t + 11],
                B = r[t + 12],
                S = r[t + 13],
                k = r[t + 14],
                A = r[t + 15],
                H = u[0],
                M = u[1],
                L = u[2],
                E = u[3];
            H = c(H, M, L, E, l, 7, i[0]), E = c(E, H, M, L, h, 12, i[1]), L = c(L, E, H, M, d, 17, i[2]), M = c(M, L, E, H, b, 22, i[3]), H = c(H, M, L, E, p, 7, i[4]), E = c(E, H, M, L, v, 12, i[5]), L = c(L, E, H, M, y, 17, i[6]), M = c(M, L, E, H, _, 22, i[7]), H = c(H, M, L, E, g, 7, i[8]), E = c(E, H, M, L, m, 12, i[9]), L = c(L, E, H, M, w, 17, i[10]), M = c(M, L, E, H, j, 22, i[11]), H = c(H, M, L, E, B, 7, i[12]), E = c(E, H, M, L, S, 12, i[13]), L = c(L, E, H, M, k, 17, i[14]), M = c(M, L, E, H, A, 22, i[15]), H = a(H, M, L, E, h, 5, i[16]), E = a(E, H, M, L, y, 9, i[17]), L = a(L, E, H, M, j, 14, i[18]), M = a(M, L, E, H, l, 20, i[19]), H = a(H, M, L, E, v, 5, i[20]), E = a(E, H, M, L, w, 9, i[21]), L = a(L, E, H, M, A, 14, i[22]), M = a(M, L, E, H, p, 20, i[23]), H = a(H, M, L, E, m, 5, i[24]), E = a(E, H, M, L, k, 9, i[25]), L = a(L, E, H, M, b, 14, i[26]), M = a(M, L, E, H, g, 20, i[27]), H = a(H, M, L, E, S, 5, i[28]), E = a(E, H, M, L, d, 9, i[29]), L = a(L, E, H, M, _, 14, i[30]), M = a(M, L, E, H, B, 20, i[31]), H = f(H, M, L, E, v, 4, i[32]), E = f(E, H, M, L, g, 11, i[33]), L = f(L, E, H, M, j, 16, i[34]), M = f(M, L, E, H, k, 23, i[35]), H = f(H, M, L, E, h, 4, i[36]), E = f(E, H, M, L, p, 11, i[37]), L = f(L, E, H, M, _, 16, i[38]), M = f(M, L, E, H, w, 23, i[39]), H = f(H, M, L, E, S, 4, i[40]), E = f(E, H, M, L, l, 11, i[41]), L = f(L, E, H, M, b, 16, i[42]), M = f(M, L, E, H, y, 23, i[43]), H = f(H, M, L, E, m, 4, i[44]), E = f(E, H, M, L, B, 11, i[45]), L = f(L, E, H, M, A, 16, i[46]), M = f(M, L, E, H, d, 23, i[47]), H = s(H, M, L, E, l, 6, i[48]), E = s(E, H, M, L, _, 10, i[49]), L = s(L, E, H, M, k, 15, i[50]), M = s(M, L, E, H, v, 21, i[51]), H = s(H, M, L, E, B, 6, i[52]), E = s(E, H, M, L, b, 10, i[53]), L = s(L, E, H, M, w, 15, i[54]), M = s(M, L, E, H, h, 21, i[55]), H = s(H, M, L, E, g, 6, i[56]), E = s(E, H, M, L, A, 10, i[57]), L = s(L, E, H, M, y, 15, i[58]), M = s(M, L, E, H, S, 21, i[59]), H = s(H, M, L, E, p, 6, i[60]), E = s(E, H, M, L, j, 10, i[61]), L = s(L, E, H, M, d, 15, i[62]), M = s(M, L, E, H, m, 21, i[63]), u[0] = u[0] + H | 0, u[1] = u[1] + M | 0, u[2] = u[2] + L | 0, u[3] = u[3] + E | 0
        }, o._doFinalize = function() {
            var e = this._data,
                t = e.words,
                r = 8 * this._nDataBytes,
                n = 8 * e.sigBytes;
            t[n >>> 5] |= 128 << 24 - n % 32;
            var i = Math.floor(r / 0x100000000),
                o = r;
            t[15 + (n + 64 >>> 9 << 4)] = 0xff00ff & (i << 8 | i >>> 24) | 0xff00ff00 & (i << 24 | i >>> 8), t[14 + (n + 64 >>> 9 << 4)] = 0xff00ff & (o << 8 | o >>> 24) | 0xff00ff00 & (o << 24 | o >>> 8), e.sigBytes = 4 * (t.length + 1), this._process();
            for (var c = this._hash, a = c.words, f = 0; f < 4; f += 1) {
                var s = a[f];
                a[f] = 0xff00ff & (s << 8 | s >>> 24) | 0xff00ff00 & (s << 24 | s >>> 8)
            }
            return c
        }, o.clone = function() {
            var t = e.prototype.clone.call(this);
            return t._hash = this._hash.clone(), t
        }, r
    }(__m1.Hasher));
__export("MD5", __m1.Hasher._createHelper(x)), __export("HmacMD5", __m1.Hasher._createHmacHelper(x))
