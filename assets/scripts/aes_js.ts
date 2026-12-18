// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from './cipher-core_js';
let __exp_AESAlgo, __exp_AES;
export {
    __exp_AESAlgo as AESAlgo, __exp_AES as AES
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AESAlgo":
            __exp_AESAlgo = v;
            break;
        case "AES":
            __exp_AES = v;
            break;
    }
    return v;
}
var t, r;
for (var n = [], i = [], o = [], c = [], a = [], f = [], s = [], x = [], u = [], l = [], h = [], d = 0; d < 256; d += 1) h[d] = d < 128 ? d << 1 : d << 1 ^ 283;
for (var b = 0, p = 0, v = 0; v < 256; v += 1) {
    var y = p ^ p << 1 ^ p << 2 ^ p << 3 ^ p << 4;
    y = y >>> 8 ^ 255 & y ^ 99, n[b] = y, i[y] = b;
    var _ = h[b],
        g = h[_],
        m = h[g],
        w = 257 * h[y] ^ 0x1010100 * y;
    o[b] = w << 24 | w >>> 8, c[b] = w << 16 | w >>> 16, a[b] = w << 8 | w >>> 24, f[b] = w, w = 0x1010101 * m ^ 65537 * g ^ 257 * _ ^ 0x1010100 * b, s[y] = w << 24 | w >>> 8, x[y] = w << 16 | w >>> 16, u[y] = w << 8 | w >>> 24, l[y] = w, b ? (b = _ ^ h[h[h[m ^ _]]], p ^= h[h[p]]) : b = p = 1
}
var j = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54],
    B = __export("AESAlgo", function(e) {
        function r() {
            return Reflect.construct(e, arguments, this.constructor) || this
        }
        __m0.inheritsLoose(r, e);
        var h = r.prototype;
        return h._doReset = function() {
            var e;
            if (!this._nRounds || this._keyPriorReset !== this._key) {
                this._keyPriorReset = this._key;
                var t = this._keyPriorReset,
                    r = t.words,
                    i = t.sigBytes / 4;
                this._nRounds = i + 6;
                var o = 4 * (this._nRounds + 1);
                this._keySchedule = [];
                for (var c = this._keySchedule, a = 0; a < o; a += 1) a < i ? c[a] = r[a] : (e = c[a - 1], a % i ? i > 6 && a % i == 4 && (e = n[e >>> 24] << 24 | n[e >>> 16 & 255] << 16 | n[e >>> 8 & 255] << 8 | n[255 & e]) : e = (n[(e = e << 8 | e >>> 24) >>> 24] << 24 | n[e >>> 16 & 255] << 16 | n[e >>> 8 & 255] << 8 | n[255 & e]) ^ j[a / i | 0] << 24, c[a] = c[a - i] ^ e);
                this._invKeySchedule = [];
                for (var f = this._invKeySchedule, h = 0; h < o; h += 1) {
                    var d = o - h;
                    e = h % 4 ? c[d] : c[d - 4], f[h] = h < 4 || d <= 4 ? e : s[n[e >>> 24]] ^ x[n[e >>> 16 & 255]] ^ u[n[e >>> 8 & 255]] ^ l[n[255 & e]]
                }
            }
        }, h.encryptBlock = function(e, t) {
            this._doCryptBlock(e, t, this._keySchedule, o, c, a, f, n)
        }, h.decryptBlock = function(e, t) {
            var r = e,
                n = r[t + 1];
            r[t + 1] = r[t + 3], r[t + 3] = n, this._doCryptBlock(r, t, this._invKeySchedule, s, x, u, l, i), n = r[t + 1], r[t + 1] = r[t + 3], r[t + 3] = n
        }, h._doCryptBlock = function(e, t, r, n, i, o, c, a) {
            for (var f = e, s = this._nRounds, x = f[t] ^ r[0], u = f[t + 1] ^ r[1], l = f[t + 2] ^ r[2], h = f[t + 3] ^ r[3], d = 4, b = 1; b < s; b += 1) {
                var p = n[x >>> 24] ^ i[u >>> 16 & 255] ^ o[l >>> 8 & 255] ^ c[255 & h] ^ r[d];
                d += 1;
                var v = n[u >>> 24] ^ i[l >>> 16 & 255] ^ o[h >>> 8 & 255] ^ c[255 & x] ^ r[d];
                d += 1;
                var y = n[l >>> 24] ^ i[h >>> 16 & 255] ^ o[x >>> 8 & 255] ^ c[255 & u] ^ r[d];
                d += 1;
                var _ = n[h >>> 24] ^ i[x >>> 16 & 255] ^ o[u >>> 8 & 255] ^ c[255 & l] ^ r[d];
                d += 1, x = p, u = v, l = y, h = _
            }
            var g = (a[x >>> 24] << 24 | a[u >>> 16 & 255] << 16 | a[l >>> 8 & 255] << 8 | a[255 & h]) ^ r[d];
            d += 1;
            var m = (a[u >>> 24] << 24 | a[l >>> 16 & 255] << 16 | a[h >>> 8 & 255] << 8 | a[255 & x]) ^ r[d];
            d += 1;
            var w = (a[l >>> 24] << 24 | a[h >>> 16 & 255] << 16 | a[x >>> 8 & 255] << 8 | a[255 & u]) ^ r[d];
            d += 1;
            var j = (a[h >>> 24] << 24 | a[x >>> 16 & 255] << 16 | a[u >>> 8 & 255] << 8 | a[255 & l]) ^ r[d];
            d += 1, f[t] = g, f[t + 1] = m, f[t + 2] = w, f[t + 3] = j
        }, r
    }(__m1.BlockCipher));
B.keySize = 8, __export("AES", __m1.BlockCipher._createHelper(B))
