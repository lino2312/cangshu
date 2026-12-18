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
    r.exports = function(e, t) {
        for (var r = Array(arguments.length - 1), n = 0, i = 2, o = !0; i < arguments.length;) r[n++] = arguments[i++];
        return new Promise(function(i, c) {
            r[n] = function(e) {
                if (o)
                    if (o = !1, e) c(e);
                    else {
                        for (var t = Array(arguments.length - 1), r = 0; r < t.length;) t[r++] = arguments[r];
                        i.apply(null, t)
                    }
            };
            try {
                e.apply(t || null, r)
            } catch (e) {
                o && (o = !1, c(e))
            }
        })
    }, r.exports
}, {})
