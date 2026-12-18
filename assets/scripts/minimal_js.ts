// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './index-minimal_js';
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
var r, n;
var i = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(i, function(e, t, r, n, i) {
    r.exports = t("./src/index-minimal"), r.exports
}, function() {
    return {
        "./src/index-minimal": __m1.__cjsMetaURL
    }
})
