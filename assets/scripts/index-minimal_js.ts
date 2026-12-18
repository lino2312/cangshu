// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './writer_js';
import * as __m2 from './writer_buffer_js';
import * as __m3 from './reader_js';
import * as __m4 from './reader_buffer_js';
import * as __m5 from './minimal2_js';
import * as __m6 from './rpc_js';
import * as __m7 from './roots_js';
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
var r, n, i, o, c, a, f, s;
var x = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(x, function(e, t, r, n, i) {
    var o = e;

    function c() {
        o.util._configure(), o.Writer._configure(o.BufferWriter), o.Reader._configure(o.BufferReader)
    }
    o.build = "minimal", o.Writer = t("./writer"), o.BufferWriter = t("./writer_buffer"), o.Reader = t("./reader"), o.BufferReader = t("./reader_buffer"), o.util = t("./util/minimal"), o.rpc = t("./rpc"), o.roots = t("./roots"), o.configure = c, c(), r.exports
}, function() {
    return {
        "./writer": __m1.__cjsMetaURL,
        "./writer_buffer": __m2.__cjsMetaURL,
        "./reader": __m3.__cjsMetaURL,
        "./reader_buffer": __m4.__cjsMetaURL,
        "./util/minimal": __m5.__cjsMetaURL,
        "./rpc": __m6.__cjsMetaURL,
        "./roots": __m7.__cjsMetaURL
    }
})
