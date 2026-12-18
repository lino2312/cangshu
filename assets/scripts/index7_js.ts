// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
let __exp___cjsMetaURL;
export {
    __exp___cjsMetaURL as __cjsMetaURL
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "__cjsMetaURL":
            __exp___cjsMetaURL = v;
            break;
    }
    return v;
}
const __ctx = {
    meta: import.meta,
    import: (s) => import(s)
};
var r;
var n = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(n, function(e, t, r, n, i) {
    var o = e;
    o.length = function(e) {
        for (var t = 0, r = 0, n = 0; n < e.length; ++n)(r = e.charCodeAt(n)) < 128 ? t += 1 : r < 2048 ? t += 2 : 55296 == (64512 & r) && 56320 == (64512 & e.charCodeAt(n + 1)) ? (++n, t += 4) : t += 3;
        return t
    }, o.read = function(e, t, r) {
        if (r - t < 1) return "";
        for (var n, i = null, o = [], c = 0; t < r;)(n = e[t++]) < 128 ? o[c++] = n : n > 191 && n < 224 ? o[c++] = (31 & n) << 6 | 63 & e[t++] : n > 239 && n < 365 ? (n = ((7 & n) << 18 | (63 & e[t++]) << 12 | (63 & e[t++]) << 6 | 63 & e[t++]) - 65536, o[c++] = 55296 + (n >> 10), o[c++] = 56320 + (1023 & n)) : o[c++] = (15 & n) << 12 | (63 & e[t++]) << 6 | 63 & e[t++], c > 8191 && ((i || (i = [])).push(String.fromCharCode.apply(String, o)), c = 0);
        return i ? (c && i.push(String.fromCharCode.apply(String, o.slice(0, c))), i.join("")) : String.fromCharCode.apply(String, o.slice(0, c))
    }, o.write = function(e, t, r) {
        for (var n, i, o = r, c = 0; c < e.length; ++c)(n = e.charCodeAt(c)) < 128 ? t[r++] = n : (n < 2048 ? t[r++] = n >> 6 | 192 : (55296 == (64512 & n) && 56320 == (64512 & (i = e.charCodeAt(c + 1))) ? (n = 65536 + ((1023 & n) << 10) + (1023 & i), ++c, t[r++] = n >> 18 | 240, t[r++] = n >> 12 & 63 | 128) : t[r++] = n >> 12 | 224, t[r++] = n >> 6 & 63 | 128), t[r++] = 63 & n | 128);
        return r - o
    }, r.exports
}, {})
