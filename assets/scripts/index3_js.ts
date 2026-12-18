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
        var t = e.length;
        if (!t) return 0;
        for (var r = 0; --t % 4 > 1 && "=" === e.charAt(t);) ++r;
        return Math.ceil(3 * e.length) / 4 - r
    };
    for (var c = Array(64), a = Array(123), f = 0; f < 64;) a[c[f] = f < 26 ? f + 65 : f < 52 ? f + 71 : f < 62 ? f - 4 : f - 59 | 43] = f++;
    o.encode = function(e, t, r) {
        for (var n, i = null, o = [], a = 0, f = 0; t < r;) {
            var s = e[t++];
            switch (f) {
                case 0:
                    o[a++] = c[s >> 2], n = (3 & s) << 4, f = 1;
                    break;
                case 1:
                    o[a++] = c[n | s >> 4], n = (15 & s) << 2, f = 2;
                    break;
                case 2:
                    o[a++] = c[n | s >> 6], o[a++] = c[63 & s], f = 0
            }
            a > 8191 && ((i || (i = [])).push(String.fromCharCode.apply(String, o)), a = 0)
        }
        return f && (o[a++] = c[n], o[a++] = 61, 1 === f && (o[a++] = 61)), i ? (a && i.push(String.fromCharCode.apply(String, o.slice(0, a))), i.join("")) : String.fromCharCode.apply(String, o.slice(0, a))
    };
    var s = "invalid encoding";
    o.decode = function(e, t, r) {
        for (var n, i = r, o = 0, c = 0; c < e.length;) {
            var f = e.charCodeAt(c++);
            if (61 === f && o > 1) break;
            if (void 0 === (f = a[f])) throw Error(s);
            switch (o) {
                case 0:
                    n = f, o = 1;
                    break;
                case 1:
                    t[r++] = n << 2 | (48 & f) >> 4, n = f, o = 2;
                    break;
                case 2:
                    t[r++] = (15 & n) << 4 | (60 & f) >> 2, n = f, o = 3;
                    break;
                case 3:
                    t[r++] = (3 & n) << 6 | f, o = 0
            }
        }
        if (1 === o) throw Error(s);
        return r - i
    }, o.test = function(e) {
        return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(e)
    }, r.exports
}, {})
