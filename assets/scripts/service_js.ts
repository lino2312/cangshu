// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './minimal2_js';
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
var r, n;
var i = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(i, function(e, t, r, n, i) {
    r.exports = c;
    var o = t("../util/minimal");

    function c(e, t, r) {
        if ("function" != typeof e) throw TypeError("rpcImpl must be a function");
        o.EventEmitter.call(this), this.rpcImpl = e, this.requestDelimited = !!t, this.responseDelimited = !!r
    }(c.prototype = Object.create(o.EventEmitter.prototype)).constructor = c, c.prototype.rpcCall = function e(t, r, n, i, c) {
        if (!i) throw TypeError("request must be specified");
        var a = this;
        if (!c) return o.asPromise(e, a, t, r, n, i);
        if (a.rpcImpl) try {
            return a.rpcImpl(t, r[a.requestDelimited ? "encodeDelimited" : "encode"](i).finish(), function(e, r) {
                if (e) return a.emit("error", e, t), c(e);
                if (null !== r) {
                    if (!_instanceof._(r, n)) try {
                        r = n[a.responseDelimited ? "decodeDelimited" : "decode"](r)
                    } catch (e) {
                        return a.emit("error", e, t), c(e)
                    }
                    return a.emit("data", r, t), c(null, r)
                }
                a.end(!0)
            })
        } catch (e) {
            return a.emit("error", e, t), void setTimeout(function() {
                c(e)
            }, 0)
        }
        setTimeout(function() {
            c(Error("already ended"))
        }, 0)
    }, c.prototype.end = function(e) {
        return this.rpcImpl && (e || this.rpcImpl(null, null, null), this.rpcImpl = null, this.emit("end").off()), this
    }, r.exports
}, function() {
    return {
        "../util/minimal": __m1.__cjsMetaURL
    }
})
