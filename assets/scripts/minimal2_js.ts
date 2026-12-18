// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './index2_js';
import * as __m2 from './index3_js';
import * as __m3 from './index4_js';
import * as __m4 from './index5_js';
import * as __m5 from './index6_js';
import * as __m6 from './index7_js';
import * as __m7 from './index8_js';
import * as __m8 from './longbits_js';
import {
    _instanceof as _instanceof
} from './_swc_runtime';
import {
    _type_of as _type_of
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
var r, n, i, o, c, a, f, s, x;
var u = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(u, function(e, t, r, n, i) {
    var o = e;

    function c(e, t, r) {
        for (var n = Object.keys(t), i = 0; i < n.length; ++i) void 0 !== e[n[i]] && r || (e[n[i]] = t[n[i]]);
        return e
    }

    function a(e) {
        function t(e, r) {
            if (!_instanceof._(this, t)) return new t(e, r);
            Object.defineProperty(this, "message", {
                get: function() {
                    return e
                }
            }), Error.captureStackTrace ? Error.captureStackTrace(this, t) : Object.defineProperty(this, "stack", {
                value: Error().stack || ""
            }), r && c(this, r)
        }
        return t.prototype = Object.create(Error.prototype, {
            constructor: {
                value: t,
                writable: !0,
                enumerable: !1,
                configurable: !0
            },
            name: {
                get: function() {
                    return e
                },
                set: void 0,
                enumerable: !1,
                configurable: !0
            },
            toString: {
                value: function() {
                    return this.name + ": " + this.message
                },
                writable: !0,
                enumerable: !1,
                configurable: !0
            }
        }), t
    }
    o.asPromise = t("@protobufjs/aspromise"), o.base64 = t("@protobufjs/base64"), o.EventEmitter = t("@protobufjs/eventemitter"), o.float = t("@protobufjs/float"), o.inquire = t("@protobufjs/inquire"), o.utf8 = t("@protobufjs/utf8"), o.pool = t("@protobufjs/pool"), o.LongBits = t("./longbits"), o.isNode = !!("u" > typeof global && global && global.process && global.process.versions && global.process.versions.node), o.global = o.isNode && global || "u" > typeof window && window || "u" > typeof self && self || this, o.emptyArray = Object.freeze ? Object.freeze([]) : [], o.emptyObject = Object.freeze ? Object.freeze({}) : {}, o.isInteger = Number.isInteger || function(e) {
        return "number" == typeof e && isFinite(e) && Math.floor(e) === e
    }, o.isString = function(e) {
        return "string" == typeof e || _instanceof._(e, String)
    }, o.isObject = function(e) {
        return e && "object" == (void 0 === e ? "undefined" : _type_of._(e))
    }, o.isset = o.isSet = function(e, t) {
        var r = e[t];
        return !(null == r || !e.hasOwnProperty(t)) && ("object" != (void 0 === r ? "undefined" : _type_of._(r)) || (Array.isArray(r) ? r.length : Object.keys(r).length) > 0)
    }, o.Buffer = function() {
        try {
            var e = o.inquire("buffer").Buffer;
            return e.prototype.utf8Write ? e : null
        } catch (e) {
            return null
        }
    }(), o._Buffer_from = null, o._Buffer_allocUnsafe = null, o.newBuffer = function(e) {
        return "number" == typeof e ? o.Buffer ? o._Buffer_allocUnsafe(e) : new o.Array(e) : o.Buffer ? o._Buffer_from(e) : "u" < typeof Uint8Array ? e : new Uint8Array(e)
    }, o.Array = "u" > typeof Uint8Array ? Uint8Array : Array, o.Long = o.global.dcodeIO && o.global.dcodeIO.Long || o.global.Long || o.inquire("long"), o.key2Re = /^true|false|0|1$/, o.key32Re = /^-?(?:0|[1-9][0-9]*)$/, o.key64Re = /^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/, o.longToHash = function(e) {
        return e ? o.LongBits.from(e).toHash() : o.LongBits.zeroHash
    }, o.longFromHash = function(e, t) {
        var r = o.LongBits.fromHash(e);
        return o.Long ? o.Long.fromBits(r.lo, r.hi, t) : r.toNumber(!!t)
    }, o.merge = c, o.lcFirst = function(e) {
        return e.charAt(0).toLowerCase() + e.substring(1)
    }, o.newError = a, o.ProtocolError = a("ProtocolError"), o.oneOfGetter = function(e) {
        for (var t = {}, r = 0; r < e.length; ++r) t[e[r]] = 1;
        return function() {
            for (var e = Object.keys(this), r = e.length - 1; r > -1; --r)
                if (1 === t[e[r]] && void 0 !== this[e[r]] && null !== this[e[r]]) return e[r]
        }
    }, o.oneOfSetter = function(e) {
        return function(t) {
            for (var r = 0; r < e.length; ++r) e[r] !== t && delete this[e[r]]
        }
    }, o.toJSONOptions = {
        longs: String,
        enums: String,
        bytes: String,
        json: !0
    }, o._configure = function() {
        var e = o.Buffer;
        e ? (o._Buffer_from = e.from !== Uint8Array.from && e.from || function(t, r) {
            return new e(t, r)
        }, o._Buffer_allocUnsafe = e.allocUnsafe || function(t) {
            return new e(t)
        }) : o._Buffer_from = o._Buffer_allocUnsafe = null
    }, r.exports
}, function() {
    return {
        "@protobufjs/aspromise": __m1.__cjsMetaURL,
        "@protobufjs/base64": __m2.__cjsMetaURL,
        "@protobufjs/eventemitter": __m3.__cjsMetaURL,
        "@protobufjs/float": __m4.__cjsMetaURL,
        "@protobufjs/inquire": __m5.__cjsMetaURL,
        "@protobufjs/utf8": __m6.__cjsMetaURL,
        "@protobufjs/pool": __m7.__cjsMetaURL,
        "./longbits": __m8.__cjsMetaURL
    }
})
