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
    r.exports = function(e, t, r) {
        var n = r || 8192,
            i = n >>> 1,
            o = null,
            c = n;
        return function(r) {
            if (r < 1 || r > i) return e(r);
            c + r > n && (o = e(n), c = 0);
            var a = t.call(o, c, c += r);
            return 7 & c && (c = 1 + (7 | c)), a
        }
    }, r.exports
}, {})
