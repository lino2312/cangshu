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
    function o() {
        this._listeners = {}
    }
    r.exports = o, o.prototype.on = function(e, t, r) {
        return (this._listeners[e] || (this._listeners[e] = [])).push({
            fn: t,
            ctx: r || this
        }), this
    }, o.prototype.off = function(e, t) {
        if (void 0 === e) this._listeners = {};
        else if (void 0 === t) this._listeners[e] = [];
        else
            for (var r = this._listeners[e], n = 0; n < r.length;) r[n].fn === t ? r.splice(n, 1) : ++n;
        return this
    }, o.prototype.emit = function(e) {
        var t = this._listeners[e];
        if (t) {
            for (var r = [], n = 1; n < arguments.length;) r.push(arguments[n++]);
            for (n = 0; n < t.length;) t[n].fn.apply(t[n++].ctx, r)
        }
        return this
    }, r.exports
}, {})
