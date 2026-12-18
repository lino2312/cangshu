// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './reader_js';
import * as __m2 from './minimal2_js';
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
var r, n, i;
var o = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(o, function(e, t, r, n, i) {
    r.exports = a;
    var o = t("./reader");
    (a.prototype = Object.create(o.prototype)).constructor = a;
    var c = t("./util/minimal");

    function a(e) {
        o.call(this, e)
    }
    a._configure = function() {
        c.Buffer && (a.prototype._slice = c.Buffer.prototype.slice)
    }, a.prototype.string = function() {
        var e = this.uint32();
        return this.buf.utf8Slice ? this.buf.utf8Slice(this.pos, this.pos = Math.min(this.pos + e, this.len)) : this.buf.toString("utf-8", this.pos, this.pos = Math.min(this.pos + e, this.len))
    }, a._configure(), r.exports
}, function() {
    return {
        "./reader": __m1.__cjsMetaURL,
        "./util/minimal": __m2.__cjsMetaURL
    }
})
