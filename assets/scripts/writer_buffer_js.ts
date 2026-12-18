// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './writer_js';
import * as __m2 from './minimal2_js';
import {
    _instanceof as _instanceof
} from './_swc_runtime';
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
    var o = t("./writer");
    (a.prototype = Object.create(o.prototype)).constructor = a;
    var c = t("./util/minimal");

    function a() {
        o.call(this)
    }

    function f(e, t, r) {
        e.length < 40 ? c.utf8.write(e, t, r) : t.utf8Write ? t.utf8Write(e, r) : t.write(e, r)
    }
    a._configure = function() {
        a.alloc = c._Buffer_allocUnsafe, a.writeBytesBuffer = c.Buffer && _instanceof._(c.Buffer.prototype, Uint8Array) && "set" === c.Buffer.prototype.set.name ? function(e, t, r) {
            t.set(e, r)
        } : function(e, t, r) {
            if (e.copy) e.copy(t, r, 0, e.length);
            else
                for (var n = 0; n < e.length;) t[r++] = e[n++]
        }
    }, a.prototype.bytes = function(e) {
        c.isString(e) && (e = c._Buffer_from(e, "base64"));
        var t = e.length >>> 0;
        return this.uint32(t), t && this._push(a.writeBytesBuffer, t, e), this
    }, a.prototype.string = function(e) {
        var t = c.Buffer.byteLength(e);
        return this.uint32(t), t && this._push(f, t, e), this
    }, a._configure(), r.exports
}, function() {
    return {
        "./writer": __m1.__cjsMetaURL,
        "./util/minimal": __m2.__cjsMetaURL
    }
})
