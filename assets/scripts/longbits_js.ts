// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './minimal2_js';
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

    function c(e, t) {
        this.lo = e >>> 0, this.hi = t >>> 0
    }
    var a = c.zero = new c(0, 0);
    a.toNumber = function() {
        return 0
    }, a.zzEncode = a.zzDecode = function() {
        return this
    }, a.length = function() {
        return 1
    };
    var f = c.zeroHash = "\0\0\0\0\0\0\0\0";
    c.fromNumber = function(e) {
        if (0 === e) return a;
        var t = e < 0;
        t && (e = -e);
        var r = e >>> 0,
            n = (e - r) / 0x100000000 >>> 0;
        return t && (n = ~n >>> 0, r = ~r >>> 0, ++r > 0xffffffff && (r = 0, ++n > 0xffffffff && (n = 0))), new c(r, n)
    }, c.from = function(e) {
        if ("number" == typeof e) return c.fromNumber(e);
        if (o.isString(e)) {
            if (!o.Long) return c.fromNumber(parseInt(e, 10));
            e = o.Long.fromString(e)
        }
        return e.low || e.high ? new c(e.low >>> 0, e.high >>> 0) : a
    }, c.prototype.toNumber = function(e) {
        if (!e && this.hi >>> 31) {
            var t = 1 + ~this.lo >>> 0,
                r = ~this.hi >>> 0;
            return t || (r = r + 1 >>> 0), -(t + 0x100000000 * r)
        }
        return this.lo + 0x100000000 * this.hi
    }, c.prototype.toLong = function(e) {
        return o.Long ? new o.Long(0 | this.lo, 0 | this.hi, !!e) : {
            low: 0 | this.lo,
            high: 0 | this.hi,
            unsigned: !!e
        }
    };
    var s = String.prototype.charCodeAt;
    c.fromHash = function(e) {
        return e === f ? a : new c((s.call(e, 0) | s.call(e, 1) << 8 | s.call(e, 2) << 16 | s.call(e, 3) << 24) >>> 0, (s.call(e, 4) | s.call(e, 5) << 8 | s.call(e, 6) << 16 | s.call(e, 7) << 24) >>> 0)
    }, c.prototype.toHash = function() {
        return String.fromCharCode(255 & this.lo, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, 255 & this.hi, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24)
    }, c.prototype.zzEncode = function() {
        var e = this.hi >> 31;
        return this.hi = ((this.hi << 1 | this.lo >>> 31) ^ e) >>> 0, this.lo = (this.lo << 1 ^ e) >>> 0, this
    }, c.prototype.zzDecode = function() {
        var e = -(1 & this.lo);
        return this.lo = ((this.lo >>> 1 | this.hi << 31) ^ e) >>> 0, this.hi = (this.hi >>> 1 ^ e) >>> 0, this
    }, c.prototype.length = function() {
        var e = this.lo,
            t = (this.lo >>> 28 | this.hi << 4) >>> 0,
            r = this.hi >>> 24;
        return 0 === r ? 0 === t ? e < 16384 ? e < 128 ? 1 : 2 : e < 2097152 ? 3 : 4 : t < 16384 ? t < 128 ? 5 : 6 : t < 2097152 ? 7 : 8 : r < 128 ? 9 : 10
    }, r.exports
}, function() {
    return {
        "../util/minimal": __m1.__cjsMetaURL
    }
})
