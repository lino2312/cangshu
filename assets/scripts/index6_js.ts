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
var loader;
var __cjsMetaURL = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(__cjsMetaURL, function(exports, require, module, __filename, __dirname) {
    function inquire(moduleName) {
        try {
            var mod = (0, eval)("quire".replace(/^/, "re"))(moduleName);
            if (mod && (mod.length || Object.keys(mod).length)) return mod
        } catch (e) {}
        return null
    }
    module.exports = inquire, module.exports
}, {})
