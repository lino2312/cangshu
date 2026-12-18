// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import * as __m1 from './minimal_js';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_default, __exp___cjsMetaURL;
export {
    __exp_default as
    default, __exp___cjsMetaURL as __cjsMetaURL
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "default":
            __exp_default = v;
            break;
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
var i, r;
__export("default", void 0);
var a = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(a, function(x, i, r, a, o) {
    var c, u = {
            RKdaO: function(e, t) {
                return e < t
            }
        },
        f = i("protobufjs/minimal"),
        l = f.Reader,
        d = f.Writer,
        h = f.util,
        b = f.roots["default"] || (f.roots["default"] = {});
    b.message = ((c = {}).EncryptedRequest = function() {
        function n(e) {
            if (e)
                for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]])
        }
        return n.prototype.secret = "", n.prototype.content = h.newBuffer([]), n.prototype.platform = "", n.prototype.ver = "", n.prototype.game = "", n.prototype.uid = h.Long ? h.Long.fromBits(0, 0, !1) : 0, n.prototype.userId = "", n.create = function(e) {
            return new n(e)
        }, n.encode = function(e, t) {
            return t || (t = d.create()), null != e.secret && Object.hasOwnProperty.call(e, "secret") && t.uint32(10).string(e.secret), null != e.content && Object.hasOwnProperty.call(e, "content") && t.uint32(18).bytes(e.content), null != e.platform && Object.hasOwnProperty.call(e, "platform") && t.uint32(26).string(e.platform), null != e.ver && Object.hasOwnProperty.call(e, "ver") && t.uint32(34).string(e.ver), null != e.game && Object.hasOwnProperty.call(e, "game") && t.uint32(42).string(e.game), null != e.uid && Object.hasOwnProperty.call(e, "uid") && t.uint32(48).int64(e.uid), null != e.userId && Object.hasOwnProperty.call(e, "userId") && t.uint32(58).string(e.userId), t
        }, n.encodeDelimited = function(e, t) {
            return this.encode(e, t).ldelim()
        }, n.decode = function(t, n, x) {
            e._(t, l) || (t = l.create(t));
            for (var i = void 0 === n ? t.len : t.pos + n, r = new b.message.EncryptedRequest; u.RKdaO(t.pos, i);) {
                var a = t.uint32();
                if (a === x) break;
                switch (a >>> 3) {
                    case 1:
                        r.secret = t.string();
                        break;
                    case 2:
                        r.content = t.bytes();
                        break;
                    case 3:
                        r.platform = t.string();
                        break;
                    case 4:
                        r.ver = t.string();
                        break;
                    case 5:
                        r.game = t.string();
                        break;
                    case 6:
                        r.uid = t.int64();
                        break;
                    case 7:
                        r.userId = t.string();
                        break;
                    default:
                        t.skipType(7 & a)
                }
            }
            return r
        }, n.decodeDelimited = function(t) {
            return e._(t, l) || (t = new l(t)), this.decode(t, t.uint32())
        }, n.verify = function(e) {
            return "object" != (void 0 === e ? "undefined" : t._(e)) || null === e ? "object expected" : null != e.secret && e.hasOwnProperty("secret") && !h.isString(e.secret) ? "secret: string expected" : null != e.content && e.hasOwnProperty("content") && !(e.content && "number" == typeof e.content.length || h.isString(e.content)) ? "content: buffer expected" : null != e.platform && e.hasOwnProperty("platform") && !h.isString(e.platform) ? "platform: string expected" : null != e.ver && e.hasOwnProperty("ver") && !h.isString(e.ver) ? "ver: string expected" : null != e.game && e.hasOwnProperty("game") && !h.isString(e.game) ? "game: string expected" : null != e.uid && e.hasOwnProperty("uid") && !(h.isInteger(e.uid) || e.uid && h.isInteger(e.uid.low) && h.isInteger(e.uid.high)) ? "uid: integer|Long expected" : null != e.userId && e.hasOwnProperty("userId") && !h.isString(e.userId) ? "userId: string expected" : null
        }, n.fromObject = function(n) {
            if (e._(n, b.message.EncryptedRequest)) return n;
            var x = new b.message.EncryptedRequest;
            return null != n.secret && (x.secret = String(n.secret)), null != n.content && ("string" == t._(n.content) ? h.base64.decode(n.content, x.content = h.newBuffer(h.base64.length(n.content)), 0) : n.content.length >= 0 && (x.content = n.content)), null != n.platform && (x.platform = String(n.platform)), null != n.ver && (x.ver = String(n.ver)), null != n.game && (x.game = String(n.game)), null != n.uid && (h.Long ? (x.uid = h.Long.fromValue(n.uid)).unsigned = !1 : "string" == t._(n.uid) ? x.uid = parseInt(n.uid, 10) : "number" == t._(n.uid) ? x.uid = n.uid : "object" == t._(n.uid) && (x.uid = new h.LongBits(n.uid.low >>> 0, n.uid.high >>> 0).toNumber())), null != n.userId && (x.userId = String(n.userId)), x
        }, n.toObject = function(e, n) {
            n || (n = {});
            var x = {};
            if (n.defaults) {
                if (x.secret = "", n.bytes === String ? x.content = "" : (x.content = [], n.bytes !== Array && (x.content = h.newBuffer(x.content))), x.platform = "", x.ver = "", x.game = "", h.Long) {
                    var i = new h.Long(0, 0, !1);
                    x.uid = n.longs === String ? i.toString() : n.longs === Number ? i.toNumber() : i
                } else x.uid = n.longs === String ? "0" : 0;
                x.userId = ""
            }
            return null != e.secret && e.hasOwnProperty("secret") && (x.secret = e.secret), null != e.content && e.hasOwnProperty("content") && (x.content = n.bytes === String ? h.base64.encode(e.content, 0, e.content.length) : n.bytes === Array ? Array.prototype.slice.call(e.content) : e.content), null != e.platform && e.hasOwnProperty("platform") && (x.platform = e.platform), null != e.ver && e.hasOwnProperty("ver") && (x.ver = e.ver), null != e.game && e.hasOwnProperty("game") && (x.game = e.game), null != e.uid && e.hasOwnProperty("uid") && ("number" == t._(e.uid) ? x.uid = n.longs === String ? String(e.uid) : e.uid : x.uid = n.longs === String ? h.Long.prototype.toString.call(e.uid) : n.longs === Number ? new h.LongBits(e.uid.low >>> 0, e.uid.high >>> 0).toNumber() : e.uid), null != e.userId && e.hasOwnProperty("userId") && (x.userId = e.userId), x
        }, n.prototype.toJSON = function() {
            return this.constructor.toObject(this, f.util.toJSONOptions)
        }, n.getTypeUrl = function(e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/message.EncryptedRequest"
        }, n
    }(), c.EncryptedResponse = function() {
        function n(e) {
            if (e)
                for (var t = Object.keys(e), n = 0; n < t.length; ++n) null != e[t[n]] && (this[t[n]] = e[t[n]])
        }
        return n.prototype.secret = "", n.prototype.content = h.newBuffer([]), n.create = function(e) {
            return new n(e)
        }, n.encode = function(e, t) {
            return t || (t = d.create()), null != e.secret && Object.hasOwnProperty.call(e, "secret") && t.uint32(10).string(e.secret), null != e.content && Object.hasOwnProperty.call(e, "content") && t.uint32(18).bytes(e.content), t
        }, n.encodeDelimited = function(e, t) {
            return this.encode(e, t).ldelim()
        }, n.decode = function(t, n, x) {
            e._(t, l) || (t = l.create(t));
            for (var i = void 0 === n ? t.len : t.pos + n, r = new b.message.EncryptedResponse; t.pos < i;) {
                var a = t.uint32();
                if (a === x) break;
                switch (a >>> 3) {
                    case 1:
                        r.secret = t.string();
                        break;
                    case 2:
                        r.content = t.bytes();
                        break;
                    default:
                        t.skipType(7 & a)
                }
            }
            return r
        }, n.decodeDelimited = function(t) {
            return e._(t, l) || (t = new l(t)), this.decode(t, t.uint32())
        }, n.verify = function(e) {
            return "object" != (void 0 === e ? "undefined" : t._(e)) || null === e ? "object expected" : null != e.secret && e.hasOwnProperty("secret") && !h.isString(e.secret) ? "secret: string expected" : null != e.content && e.hasOwnProperty("content") && !(e.content && "number" == typeof e.content.length || h.isString(e.content)) ? "content: buffer expected" : null
        }, n.fromObject = function(n) {
            if (e._(n, b.message.EncryptedResponse)) return n;
            var x = new b.message.EncryptedResponse;
            return null != n.secret && (x.secret = String(n.secret)), null != n.content && ("string" == t._(n.content) ? h.base64.decode(n.content, x.content = h.newBuffer(h.base64.length(n.content)), 0) : n.content.length >= 0 && (x.content = n.content)), x
        }, n.toObject = function(e, t) {
            t || (t = {});
            var n = {};
            return t.defaults && (n.secret = "", t.bytes === String ? n.content = "" : (n.content = [], t.bytes !== Array && (n.content = h.newBuffer(n.content)))), null != e.secret && e.hasOwnProperty("secret") && (n.secret = e.secret), null != e.content && e.hasOwnProperty("content") && (n.content = t.bytes === String ? h.base64.encode(e.content, 0, e.content.length) : t.bytes === Array ? Array.prototype.slice.call(e.content) : e.content), n
        }, n.prototype.toJSON = function() {
            return this.constructor.toObject(this, f.util.toJSONOptions)
        }, n.getTypeUrl = function(e) {
            return void 0 === e && (e = "type.googleapis.com"), e + "/message.EncryptedResponse"
        }, n
    }(), c), r.exports = b, __export("default", r.exports)
}, function() {
    return {
        "protobufjs/minimal": __m1.__cjsMetaURL
    }
})
